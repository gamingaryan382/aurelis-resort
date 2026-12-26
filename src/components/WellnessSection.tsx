"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { WELLNESS_PILLARS } from "@/data/resortData";
import { useResort } from "@/context/ResortContext";

export function WellnessSection() {
  const { scrollToSection } = useResort();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activePillar = WELLNESS_PILLARS[selectedIdx];

  return (
    <section
      id="wellness"
      className="bg-[#E4DAC8]/65 text-[#1C1F22] py-24 sm:py-32 lg:py-40 border-t border-[#CBBBA0]/60"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Serene Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.34em] uppercase text-[#1E3A2F] mb-4">
              05 · Wellness &amp; Spa Sanctuary
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-[-0.02em] text-[#091B26] uppercase">
              Restored by Water,
              <br />
              <span className="italic font-normal text-[#1E3A2F]">
                Stone &amp; Silence.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#1C1F22]/75 font-light leading-relaxed">
              Hidden beneath wild pandanus and coastal bamboo, our thermal grove
              unites mineral hydro-pools, open-air overwater yoga decks, and
              unhurried multi-day restorative residencies.
            </p>
          </div>
        </div>

        {/* Interactive Sanctuary Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Interactive Pillar Switcher & Details */}
          <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
            <div className="space-y-3">
              {WELLNESS_PILLARS.map((pillar, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left p-5 border transition-all duration-500 cursor-pointer ${
                      isSelected
                        ? "bg-[#FAF7F0] border-[#1E3A2F] shadow-sm"
                        : "bg-transparent border-[#CBBBA0]/75 hover:border-[#1E3A2F]/50"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-[#785B2D] mb-1.5">
                      <span>{pillar.duration}</span>
                      <span>0{idx + 1}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#091B26] font-light">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#1E3A2F] mt-1 font-medium">
                      {pillar.focus}
                    </p>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45 }}
                className="p-6 sm:p-7 bg-[#FAF7F0] border border-[#CBBBA0]/70"
              >
                <p className="text-sm text-[#1C1F22]/80 font-light leading-relaxed mb-5">
                  {activePillar.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {activePillar.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2.5 text-xs text-[#091B26]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#1E3A2F]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => scrollToSection("booking")}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#1E3A2F] text-[#FAF7F0] hover:bg-[#091B26] text-[10px] tracking-[0.24em] uppercase font-medium transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D6BC8B]" />
                  <span>Arrange Wellness Programme</span>
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Serene Dual Photography Composition */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-6 items-center order-1 lg:order-2">
            <div className="col-span-12 sm:col-span-8 relative aspect-[16/11] sm:aspect-[4/3] overflow-hidden bg-[#1E3A2F]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.image}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activePillar.image}
                    alt={activePillar.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="hidden sm:block col-span-4 relative aspect-[3/4] overflow-hidden bg-[#091B26] mt-16">
              <Image
                src="/images/wellness-yoga.webp"
                alt="Overwater cedar yoga pavilion in morning mist"
                fill
                sizes="22vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091B26]/70 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 text-[9px] tracking-[0.22em] uppercase text-[#FAF7F0]">
                Dawn Pavilion · 06:30 Breathwork
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
