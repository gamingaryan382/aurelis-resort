"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useResort } from "@/context/ResortContext";
import { PoolWaterOverlay } from "./PoolWaterOverlay";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { scrollToSection } = useResort();
  const sectionRef = useRef<HTMLElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const textWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (photoWrapRef.current) {
        gsap.fromTo(
          photoWrapRef.current,
          { scale: 1.01, yPercent: 0 },
          {
            scale: 1.14,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      if (textWrapRef.current) {
        gsap.to(textWrapRef.current, {
          y: -55,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "75% top",
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#091B26] text-[#FAF7F0] flex flex-col justify-end"
    >
      {/* Photorealistic Architectural Resort Hero + Scroll Glide Toward Infinity Pool */}
      <div
        ref={photoWrapRef}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero-resort.webp"
          alt="Aurelis Resort and Spa oceanfront limestone architecture and infinity pool at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <PoolWaterOverlay />
      </div>

      {/* Subtle Editorial Vignette & Seamless Pool Water Blend at Bottom Edge */}
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#091B26] via-[#091B26]/20 to-[#091B26]/40"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#091B26]/70 via-[#091B26]/15 to-transparent"
        aria-hidden="true"
      />

      {/* Foreground Hero Content — Clean Placement Framing Architecture & Pool */}
      <div
        ref={textWrapRef}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 lg:pb-20 pt-32 will-change-transform"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="text-[11px] sm:text-xs tracking-[0.34em] uppercase text-[#D6BC8B] mb-5"
          >
            Beyond the Horizon · Within Your World
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-light text-5xl sm:text-7xl lg:text-[6.25rem] leading-[0.94] tracking-[-0.02em] text-[#FAF7F0] uppercase"
          >
            Beyond the
            <br />
            <span className="italic font-normal text-[#F7F3EB]">Ordinary.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: "easeOut" }}
            className="mt-6 max-w-xl text-sm sm:text-base lg:text-lg text-[#FAF7F0]/90 font-light leading-relaxed tracking-wide"
          >
            Discover a world where extraordinary architecture meets the untouched
            beauty of nature.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: "easeOut" }}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection("destination")}
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#FAF7F0] text-[#091B26] text-[11px] tracking-[0.24em] uppercase font-medium hover:bg-[#D6BC8B] transition-colors duration-300 cursor-pointer"
            >
              <span>Explore the Resort</span>
              <ArrowDownRight className="w-4 h-4 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("booking")}
              className="inline-flex items-center justify-center px-7 py-4 border border-[#C6A870] text-[#FAF7F0] bg-[#091B26]/40 hover:bg-[#C6A870] hover:text-[#091B26] text-[11px] tracking-[0.24em] uppercase font-medium transition-colors duration-300 cursor-pointer"
            >
              Reserve Your Stay
            </button>
          </motion.div>
        </div>

        {/* Scroll Cue Leading Directly Into Pool-to-Properties Transition */}
        <div className="mt-10 pt-6 border-t border-[#FAF7F0]/15 flex items-center justify-between text-[10px] tracking-[0.26em] uppercase text-[#FAF7F0]/75">
          <span>8°42&apos;N · 97°46&apos;E — Private Peninsula Sanctuary</span>
          <span className="hidden sm:inline-flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#C6A870]" />
            Scroll to Begin the Journey
          </span>
        </div>
      </div>
    </section>
  );
}
