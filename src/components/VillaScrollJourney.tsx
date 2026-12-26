"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PoolWaterOverlay } from "./PoolWaterOverlay";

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

export function VillaScrollJourney() {
  const outerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  // 5 Crisp Architectural Photography Views (Zero 3D skew or heavy zoom distortion):
  // 1. Pool View -> 2. Full Property View -> 3. Floor View -> 4. Bedroom View -> 5. Balcony View
  const poolRef = useRef<HTMLDivElement>(null);
  const propertyRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const bedroomRef = useRef<HTMLDivElement>(null);
  const balconyRef = useRef<HTMLDivElement>(null);

  const [showOpeningTitle, setShowOpeningTitle] = useState(true);
  const [progressPct, setProgressPct] = useState(0);

  // GSAP ScrollTrigger 5-Shot Sequence:
  // Pool View -> Full Property View -> Floor View -> Bedroom View -> Balcony View
  useEffect(() => {
    const outer = outerRef.current;
    const pin = pinRef.current;
    if (!outer || !pin) return;

    const applyProgress = (p: number) => {
      // 1. Pool View (0.00 -> 0.24): Crisp golden-hour infinity pool & terrace
      if (poolRef.current) {
        const op1 = p < 0.16 ? 1 : 1 - clamp01((p - 0.16) / 0.09);
        const t1 = clamp01(p / 0.24);
        const s1 = 1.0 + t1 * 0.05;
        poolRef.current.style.opacity = op1.toFixed(3);
        poolRef.current.style.transform = `scale(${s1.toFixed(4)})`;
      }

      // 2. Full Property View (0.16 -> 0.44): Complete coastal resort property
      if (propertyRef.current) {
        const op2 = smoothWindow(p, 0.16, 0.23, 0.36, 0.44);
        const t2 = clamp01((p - 0.16) / 0.28);
        const s2 = 1.04 - t2 * 0.04;
        propertyRef.current.style.opacity = op2.toFixed(3);
        propertyRef.current.style.transform = `scale(${s2.toFixed(4)})`;
      }

      // 3. Floor View (0.36 -> 0.64): Expansive Roman travertine floor & living pavilion
      if (floorRef.current) {
        const op3 = smoothWindow(p, 0.36, 0.43, 0.56, 0.64);
        const t3 = clamp01((p - 0.36) / 0.28);
        const s3 = 1.0 + t3 * 0.05;
        floorRef.current.style.opacity = op3.toFixed(3);
        floorRef.current.style.transform = `scale(${s3.toFixed(4)})`;
      }

      // 4. Bedroom View (0.56 -> 0.84): Master suite platform bed, linen curtains & cedar ceiling
      if (bedroomRef.current) {
        const op4 = smoothWindow(p, 0.56, 0.63, 0.76, 0.84);
        const t4 = clamp01((p - 0.56) / 0.28);
        const s4 = 1.0 + t4 * 0.05;
        bedroomRef.current.style.opacity = op4.toFixed(3);
        bedroomRef.current.style.transform = `scale(${s4.toFixed(4)})`;
      }

      // 5. Balcony View (0.76 -> 1.00): Private oceanfront timber deck & balcony
      if (balconyRef.current) {
        const op5 = p >= 0.76 ? clamp01((p - 0.76) / 0.08) : 0;
        const t5 = clamp01((p - 0.76) / 0.24);
        const s5 = 1.05 - t5 * 0.05;
        balconyRef.current.style.opacity = op5.toFixed(3);
        balconyRef.current.style.transform = `scale(${s5.toFixed(4)})`;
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
        onUpdate: (self) => {
          const p = self.progress;
          applyProgress(p);
          setProgressPct(Math.round(p * 100));
          setShowOpeningTitle(p < 0.08);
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
      className="relative w-full h-[320vh] md:h-[460vh] bg-[#091B26] text-[#FAF7F0]"
    >
      <div
        ref={pinRef}
        className="relative w-full h-[100svh] overflow-hidden bg-[#091B26]"
      >
        <div className="absolute inset-0 w-full h-full">
          {/* 1. Pool View */}
          <div
            ref={poolRef}
            className="absolute inset-0 will-change-transform"
            style={{ opacity: 1 }}
          >
            <Image
              src="/images/hero-resort.webp"
              alt="Aurelis infinity pool view at golden hour"
              fill
              priority
              sizes="100vw"
              className="object-cover object-bottom"
            />
            <PoolWaterOverlay />
          </div>

          {/* 2. Full Property View */}
          <div
            ref={propertyRef}
            className="absolute inset-0 will-change-transform"
            style={{ opacity: 0 }}
          >
            <Image
              src="/images/destination-sanctuary.webp"
              alt="Full Aurelis cliffside resort property view"
              fill
              loading="eager"
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* 3. Floor View */}
          <div
            ref={floorRef}
            className="absolute inset-0 will-change-transform"
            style={{ opacity: 0 }}
          >
            <Image
              src="/images/villa-oceanfront.webp"
              alt="Open-plan Roman travertine floor and living pavilion view"
              fill
              loading="eager"
              sizes="100vw"
              className="object-cover object-bottom"
            />
          </div>

          {/* 4. Bedroom View */}
          <div
            ref={bedroomRef}
            className="absolute inset-0 will-change-transform"
            style={{ opacity: 0 }}
          >
            <Image
              src="/images/villa-garden.webp"
              alt="Master bedroom suite with Burmese oak ceiling and sheer linen curtains"
              fill
              loading="eager"
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* 5. Balcony View */}
          <div
            ref={balconyRef}
            className="absolute inset-0 will-change-transform"
            style={{ opacity: 0 }}
          >
            <Image
              src="/images/villa-overwater.webp"
              alt="Private oceanfront balcony deck overlooking turquoise water"
              fill
              loading="eager"
              sizes="100vw"
              className="object-cover object-center"
            />
            <PoolWaterOverlay />
          </div>
        </div>

        {/* Subtle Edge Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091B26]/70 via-transparent to-[#091B26]/35"
        />

        {/* Opening Typography Only */}
        <AnimatePresence>
          {showOpeningTitle && (
            <motion.div
              key="opening-title"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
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
                  An extraordinary escape shaped by nature, architecture and the
                  art of living.
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#FAF7F0]/20 flex items-center justify-between text-[10px] tracking-[0.28em] uppercase text-[#D6BC8B]">
                <span className="inline-flex items-center gap-2.5">
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                  <span>Scroll to Enter</span>
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimal Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:flex flex-col items-center gap-2 absolute right-6 top-1/2 -translate-y-1/2 z-20"
        >
          <span className="text-[9px] tracking-[0.22em] text-[#D6BC8B] font-mono">
            {String(progressPct).padStart(2, "0")}%
          </span>
          <div className="w-[1px] h-28 bg-[#FAF7F0]/25 relative overflow-hidden">
            <div
              className="w-full bg-[#C6A870] transition-all duration-150"
              style={{ height: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
