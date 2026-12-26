"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Utensils, Wine, X, ArrowUpRight } from "lucide-react";
import { DINING_CHAPTERS } from "@/data/resortData";
import { useResort } from "@/context/ResortContext";

export function DiningSection() {
  const { scrollToSection } = useResort();
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const chapter = DINING_CHAPTERS[activeChapterIdx];

  return (
    <section
      id="dining"
      className="bg-[#091B26] text-[#FAF7F0] py-24 sm:py-32 lg:py-40 border-t border-[#C6A870]/25"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.34em] uppercase text-[#C6A870] mb-4">
              04 · Culinary Philosophy
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-[-0.02em] uppercase">
              Salt, Ember
              <br />
              <span className="italic font-normal text-[#D6BC8B]">
                &amp; Coastal Craft.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#FAF7F0]/80 font-light leading-relaxed">
              Dining at Aurelis honors the immediate harvest of tide and terrace:
              wild reef shellfish, olive-wood hearth cooking, and biodynamic
              vintages poured steps from the surf.
            </p>
          </div>
        </div>

        {/* Asymmetric Restaurant + Plated Dish Editorial Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Hero Dining Image + Three Dining Venues */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E2B3B]">
              <Image
                src="/images/dining-mareia.webp"
                alt="Mareia signature coastal atelier restaurant overlooking ocean waves at blue hour"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091B26]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] tracking-[0.28em] uppercase text-[#D6BC8B]">
                    Signature Atelier
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#FAF7F0]">
                    MAREIA
                  </h3>
                </div>
                <span className="text-[10px] tracking-[0.22em] uppercase px-3 py-1.5 border border-[#C6A870]/50 bg-[#091B26]/70">
                  18 Covers Nightly · Chef&apos;s Counter
                </span>
              </div>
            </div>

            {/* Three Distinct Dining Realms */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 pt-8 border-t border-[#FAF7F0]/15">
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C6A870] mb-1.5">
                  Signature Restaurant
                </p>
                <p className="font-serif text-xl text-[#FAF7F0]">
                  Mareia Atelier
                </p>
                <p className="mt-2 text-xs text-[#FAF7F0]/70 font-light leading-relaxed">
                  Nine-course coastal tasting menu over live olive embers.
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C6A870] mb-1.5">
                  Oceanfront Dining
                </p>
                <p className="font-serif text-xl text-[#FAF7F0]">
                  Limestone Terrace
                </p>
                <p className="mt-2 text-xs text-[#FAF7F0]/70 font-light leading-relaxed">
                  All-day raw bar, wood-fired seafood, and coastal botanicals.
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C6A870] mb-1.5">
                  Private Dining
                </p>
                <p className="font-serif text-xl text-[#FAF7F0]">
                  Sundown Cove &amp; Cellar
                </p>
                <p className="mt-2 text-xs text-[#FAF7F0]/70 font-light leading-relaxed">
                  Bespoke lantern-lit alcove dining with Head Sommelier service.
                </p>
              </div>
            </div>
          </div>

          {/* Right Curated Tasting Preview Editorial Column */}
          <div className="lg:col-span-5 bg-[#FAF7F0] text-[#1C1F22] p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#CBBBA0]/70 pb-4 mb-6">
                <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-[#785B2D]">
                  <Utensils className="w-3.5 h-3.5" />
                  Curated Menu Preview
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#1C1F22]/75">
                  Seasonal Anthology
                </span>
              </div>

              {/* Chapter Switcher */}
              <div className="flex flex-wrap gap-2 mb-7">
                {DINING_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveChapterIdx(idx)}
                    className={`px-3.5 py-2 text-[10px] tracking-[0.2em] uppercase border transition-colors cursor-pointer ${
                      idx === activeChapterIdx
                        ? "bg-[#091B26] text-[#FAF7F0] border-[#091B26]"
                        : "border-[#CBBBA0] text-[#1C1F22]/75 hover:border-[#091B26]"
                    }`}
                  >
                    {ch.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#1E3A2F] font-medium">
                    {chapter.venue}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#091B26] mt-1 font-light">
                    {chapter.subtitle}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#1C1F22]/75 font-light leading-relaxed">
                    {chapter.description}
                  </p>

                  {/* Tasting Courses */}
                  <div className="mt-6 space-y-5 divide-y divide-[#CBBBA0]/60">
                    {chapter.courses.map((course) => (
                      <div key={course.name} className="pt-4 first:pt-0">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-serif text-lg sm:text-xl text-[#091B26]">
                            <span className="text-xs font-sans tracking-[0.2em] text-[#785B2D] mr-2.5">
                              {course.courseNumber}
                            </span>
                            {course.name}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#1C1F22]/70 font-light">
                          {course.ingredients}
                        </p>
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase text-[#1E3A2F]">
                          <Wine className="w-3 h-3 text-[#785B2D]" />
                          {course.pairing}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dish Thumbnail & Discover Dining CTA */}
            <div className="mt-8 pt-6 border-t border-[#CBBBA0]/70 flex items-center justify-between gap-4">
              <div className="relative w-16 h-20 shrink-0 overflow-hidden bg-[#091B26]">
                <Image
                  src="/images/dining-tasting.webp"
                  alt="Plated coastal fine dining course"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#091B26] text-[#FAF7F0] hover:bg-[#C6A870] hover:text-[#091B26] text-[10px] tracking-[0.24em] uppercase font-medium transition-colors cursor-pointer"
              >
                <span>Discover Dining</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Discover Dining Editorial Drawer Modal */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-[#091B26]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Chef Tasting and Private Dining Guide"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF7F0] text-[#1C1F22] grid grid-cols-1 md:grid-cols-12 border border-[#C6A870]/45"
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close dining guide"
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#091B26] text-[#FAF7F0] hover:bg-[#C6A870] hover:text-[#091B26] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="md:col-span-5 relative min-h-[260px] bg-[#091B26]">
                <Image
                  src="/images/dining-tasting.webp"
                  alt="Chef's tasting course at Mareia"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] tracking-[0.28em] uppercase text-[#785B2D] mb-2">
                    Aurelis Gastronomy
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#091B26] font-light">
                    Chef&apos;s Tasting &amp; Private Cellar
                  </h3>
                  <p className="mt-4 text-sm text-[#1C1F22]/80 font-light leading-relaxed">
                    Our culinary programme partners with single-boat day fishers
                    and regenerative coastal growers. Dietary preferences,
                    rare-vintage cellar requests, and private sandbar dinners
                    are tailored 48 hours prior to seating.
                  </p>

                  <div className="mt-6 space-y-4 border-t border-[#CBBBA0]/60 pt-5 text-xs">
                    <div className="flex justify-between gap-4">
                      <span className="uppercase tracking-[0.18em] text-[#785B2D]">
                        Mareia Seating
                      </span>
                      <span className="text-[#091B26] font-medium">
                        18:30 &amp; 20:45 · Jacket-free coastal elegance
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="uppercase tracking-[0.18em] text-[#785B2D]">
                        Cellar Archive
                      </span>
                      <span className="text-[#091B26] font-medium">
                        420 Old-World &amp; Coastal Biodynamic Labels
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="uppercase tracking-[0.18em] text-[#785B2D]">
                        Private Cove Table
                      </span>
                      <span className="text-[#091B26] font-medium">
                        1 seating nightly · Dedicated Chef &amp; Sommelier
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#CBBBA0]/60 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#1C1F22]/75">
                    Included in Presidential Villa &amp; Culinary Inquiries
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      scrollToSection("booking");
                    }}
                    className="px-6 py-3 bg-[#091B26] text-[#FAF7F0] hover:bg-[#C6A870] hover:text-[#091B26] text-[10px] tracking-[0.24em] uppercase font-medium transition-colors cursor-pointer"
                  >
                    Request Table With Stay
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
