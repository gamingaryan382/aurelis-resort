"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { PoolWaterOverlay } from "./PoolWaterOverlay";
import { getImageBlur } from "@/data/imageBlurs";

gsap.registerPlugin(ScrollTrigger);

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function smoothWindow(
  p: number,
  fadeInStart: number,
  fadeInEnd: number,
  fadeOutStart: number,
  fadeOutEnd: number
): number {
  if (p <= fadeInStart || p >= fadeOutEnd) return 0;
  if (p < fadeInEnd) {
    const t = clamp01((p - fadeInStart) / (fadeInEnd - fadeInStart));
    return t * t * (3 - 2 * t);
  }
  if (p > fadeOutStart) {
    const t = 1 - clamp01((p - fadeOutStart) / (fadeOutEnd - fadeOutStart));
    return t * t * (3 - 2 * t);
  }
  return 1;
}

function applyLayerStyle(
  el: HTMLDivElement | null,
  opacity: number,
  scale: number
) {
  if (!el) return;
  if (opacity <= 0.002) {
    // Keep GPU layer resident with opacity: 0 (avoid visibility: hidden which evicts VRAM)
    el.style.opacity = "0";
    return;
  }
  el.style.opacity = opacity.toFixed(3);
  el.style.transform = `translate3d(0,0,0) scale(${scale.toFixed(4)})`;
}

export function VillaScrollJourney() {
  const outerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  const poolRef = useRef<HTMLDivElement>(null);
  const propertyRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const bedroomRef = useRef<HTMLDivElement>(null);
  const balconyRef = useRef<HTMLDivElement>(null);

  // Direct DOM refs so scrolling causes ZERO React re-renders
  const openingTitleRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);

  // Mount Shots 2-5 as soon as Shot 1 loads, idle frame hits (~300ms), or user interacts
  // so every frame is fetched and GPU-decoded BEFORE scroll reaches Shot 2.
  const [mountRestShots, setMountRestShots] = useState(false);

  const triggerMountRestShots = () => {
    setMountRestShots(true);
  };

  useEffect(() => {
    let done = false;
    const mount = () => {
      if (done) return;
      done = true;
      setMountRestShots(true);
    };
    const timer = window.setTimeout(mount, 450);
    window.addEventListener("scroll", mount, { once: true, passive: true });
    window.addEventListener("wheel", mount, { once: true, passive: true });
    window.addEventListener("touchstart", mount, { once: true, passive: true });
    window.addEventListener("pointerdown", mount, { once: true, passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", mount);
      window.removeEventListener("wheel", mount);
      window.removeEventListener("touchstart", mount);
      window.removeEventListener("pointerdown", mount);
    };
  }, []);

  // GSAP ScrollTrigger 5-Shot Sequence:
  // Pool View -> Full Property View -> Floor View -> Bedroom View -> Balcony View
  useEffect(() => {
    const outer = outerRef.current;
    const pin = pinRef.current;
    if (!outer || !pin) return;

    const applyProgress = (p: number) => {
      // 1. Pool View (0.00 -> 0.24)
      const op1 = p < 0.16 ? 1 : 1 - clamp01((p - 0.16) / 0.09);
      const s1 = 1.0 + clamp01(p / 0.24) * 0.05;
      applyLayerStyle(poolRef.current, op1, s1);

      // 2. Full Property View (0.16 -> 0.44)
      const op2 = smoothWindow(p, 0.16, 0.23, 0.36, 0.44);
      const s2 = 1.04 - clamp01((p - 0.16) / 0.28) * 0.04;
      applyLayerStyle(propertyRef.current, op2, s2);

      // 3. Floor View (0.36 -> 0.64)
      const op3 = smoothWindow(p, 0.36, 0.43, 0.56, 0.64);
      const s3 = 1.0 + clamp01((p - 0.36) / 0.28) * 0.05;
      applyLayerStyle(floorRef.current, op3, s3);

      // 4. Bedroom View (0.56 -> 0.84)
      const op4 = smoothWindow(p, 0.56, 0.63, 0.76, 0.84);
      const s4 = 1.0 + clamp01((p - 0.56) / 0.28) * 0.05;
      applyLayerStyle(bedroomRef.current, op4, s4);

      // 5. Balcony View (0.76 -> 1.00)
      const op5 = p >= 0.76 ? clamp01((p - 0.76) / 0.08) : 0;
      const s5 = 1.05 - clamp01((p - 0.76) / 0.24) * 0.05;
      applyLayerStyle(balconyRef.current, op5, s5);

      // Direct DOM updates for title fade & progress indicator (no setState!)
      if (openingTitleRef.current) {
        const titleOp = p < 0.09 ? 1 - clamp01(p / 0.09) : 0;
        openingTitleRef.current.style.opacity = titleOp.toFixed(3);
        openingTitleRef.current.style.visibility =
          titleOp <= 0.01 ? "hidden" : "visible";
      }

      const pct = Math.round(p * 100);
      if (progressBarRef.current) {
        progressBarRef.current.style.height = `${pct}%`;
      }
      if (progressTextRef.current) {
        progressTextRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
      }
    };

    applyProgress(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: outer,
        start: "top top",
        end: "bottom bottom",
        pin: pin,
        pinSpacing: false,
        scrub: true,
        fastScrollEnd: true,
        onUpdate: (self) => {
          applyProgress(self.progress);
        },
      });
    }, outerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      aria-label="Aurelis Villa Scroll Journey"
      ref={outerRef}
      className="relative w-full h-[300vh] md:h-[420vh] bg-[#091B26] text-[#FAF7F0]"
    >
      <div
        ref={pinRef}
        className="relative w-full h-[100svh] overflow-hidden bg-[#091B26]"
      >
        <div className="absolute inset-0 w-full h-full">
          {/* 1. Pool View (Instant LCP priority) */}
          <div
            ref={poolRef}
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: 1, willChange: "opacity, transform" }}
          >
            <Image
              src="/images/hero-resort.webp"
              alt="Aurelis infinity pool view at golden hour"
              fill
              priority
              fetchPriority="high"
              quality={82}
              placeholder="blur"
              blurDataURL={getImageBlur("/images/hero-resort.webp")}
              onLoad={() => {
                window.setTimeout(triggerMountRestShots, 120);
              }}
              sizes="100vw"
              className="object-cover object-bottom"
            />
            <PoolWaterOverlay />
          </div>

          {/* 2–5. Follow-up Architectural Shots (compositor-resident so scroll reveals stay 60fps) */}
          <div
            ref={propertyRef}
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: 0, willChange: "opacity, transform" }}
          >
            {mountRestShots && (
              <Image
                src="/images/destination-sanctuary.webp"
                alt="Full Aurelis cliffside resort property view"
                fill
                loading="eager"
                decoding="async"
                quality={75}
                placeholder="blur"
                blurDataURL={getImageBlur("/images/destination-sanctuary.webp")}
                sizes="100vw"
                className="object-cover object-center"
              />
            )}
          </div>

          <div
            ref={floorRef}
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: 0, willChange: "opacity, transform" }}
          >
            {mountRestShots && (
              <Image
                src="/images/villa-oceanfront.webp"
                alt="Open-plan Roman travertine floor and living pavilion view"
                fill
                loading="eager"
                decoding="async"
                quality={75}
                placeholder="blur"
                blurDataURL={getImageBlur("/images/villa-oceanfront.webp")}
                sizes="100vw"
                className="object-cover object-bottom"
              />
            )}
          </div>

          <div
            ref={bedroomRef}
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: 0, willChange: "opacity, transform" }}
          >
            {mountRestShots && (
              <Image
                src="/images/villa-garden.webp"
                alt="Master bedroom suite with Burmese oak ceiling and sheer linen curtains"
                fill
                loading="eager"
                decoding="async"
                quality={75}
                placeholder="blur"
                blurDataURL={getImageBlur("/images/villa-garden.webp")}
                sizes="100vw"
                className="object-cover object-center"
              />
            )}
          </div>

          <div
            ref={balconyRef}
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: 0, willChange: "opacity, transform" }}
          >
            {mountRestShots && (
              <>
                <Image
                  src="/images/villa-overwater.webp"
                  alt="Private oceanfront balcony deck overlooking turquoise water"
                  fill
                  loading="eager"
                  decoding="async"
                  quality={75}
                  placeholder="blur"
                  blurDataURL={getImageBlur("/images/villa-overwater.webp")}
                  sizes="100vw"
                  className="object-cover object-center"
                />
                <PoolWaterOverlay />
              </>
            )}
          </div>
        </div>

        {/* Subtle Edge Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091B26]/70 via-transparent to-[#091B26]/35"
        />

        {/* Opening Typography Only (fades via direct DOM style with zero React re-renders) */}
        <div
          ref={openingTitleRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14 lg:pb-16"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] sm:text-xs tracking-[0.38em] uppercase text-[#D6BC8B] mb-4">
              Aurelis
            </p>
            <h1 className="font-serif font-light text-4xl sm:text-6xl lg:text-[5.5rem] leading-[0.95] tracking-[-0.02em] text-[#FAF7F0] uppercase">
              Your Private World,
              <br />
              <span className="italic font-normal text-[#F7F3EB]">
                Reimagined.
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-sm sm:text-base text-[#FAF7F0]/90 font-light leading-relaxed">
              An extraordinary escape shaped by nature, architecture and the art
              of living.
            </p>
          </div>

          <div className="mt-8 pt-5 border-t border-[#FAF7F0]/20 flex items-center justify-between text-[10px] tracking-[0.28em] uppercase text-[#D6BC8B]">
            <span className="inline-flex items-center gap-2.5">
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              <span>Scroll to Enter</span>
            </span>
          </div>
        </div>

        {/* Minimal Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:flex flex-col items-center gap-2 absolute right-6 top-1/2 -translate-y-1/2 z-20"
        >
          <span
            ref={progressTextRef}
            className="text-[9px] tracking-[0.22em] text-[#D6BC8B] font-mono"
          >
            00%
          </span>
          <div className="w-[1px] h-28 bg-[#FAF7F0]/25 relative overflow-hidden">
            <div ref={progressBarRef} className="w-full bg-[#C6A870] h-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
