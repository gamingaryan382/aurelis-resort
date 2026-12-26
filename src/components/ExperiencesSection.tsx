"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronLeft, ChevronRight, Compass } from "lucide-react";
import { EXPERIENCES } from "@/data/resortData";
import { useResort } from "@/context/ResortContext";

gsap.registerPlugin(ScrollTrigger);

export function ExperiencesSection() {
  const { scrollToSection } = useResort();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const wrapper = wrapperRef.current;
      if (!track || !wrapper) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - wrapper.clientWidth + 64);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: 0.85,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              EXPERIENCES.length - 1,
              Math.floor(self.progress * EXPERIENCES.length)
            );
            setActiveIndex(idx);
          },
        },
      });
    });

    return () => mm.revert();
  }, []);

  const stepCard = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (scroller && window.innerWidth < 1024) {
      scroller.scrollBy({ left: direction * 380, behavior: "smooth" });
      return;
    }

    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;
    const st = ScrollTrigger.getAll().find((s) => s.trigger === wrapper);
    if (!st) return;

    const nextIdx = Math.min(
      EXPERIENCES.length - 1,
      Math.max(0, activeIndex + direction)
    );
    const targetProgress = nextIdx / (EXPERIENCES.length - 1);
    const targetY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      id="experiences"
      className="bg-[#F7F3EB] text-[#1C1F22] overflow-hidden border-t border-[#CBBBA0]/50"
    >
      <div
        ref={wrapperRef}
        className="lg:min-h-screen flex flex-col justify-center pt-24 sm:pt-28 lg:pt-28 pb-16 sm:pb-20"
      >
        {/* Header with Proper Top Clearance Below Fixed Navbar */}
        <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 mb-8 lg:mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] tracking-[0.34em] uppercase text-[#785B2D] mb-3">
              03 · Curated Experiences
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-[-0.02em] text-[#091B26] uppercase">
              Every Moment,
              <br />
              <span className="italic font-normal text-[#1E3A2F]">
                Exceptional.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <p className="max-w-sm text-sm text-[#1C1F22]/75 font-light leading-relaxed">
              From dawn reef expeditions to twilight sailings along uninhabited
              limestone cliffs, every day unfolds at your chosen cadence.
            </p>

            {/* Progress & Step Arrows */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 border border-[#CBBBA0] px-3.5 py-2.5 bg-[#FAF7F0]">
                <Compass className="w-4 h-4 text-[#785B2D]" />
                <span className="text-[10px] tracking-[0.22em] uppercase text-[#091B26]">
                  0{activeIndex + 1} / 0{EXPERIENCES.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => stepCard(-1)}
                aria-label="Previous experience"
                className="w-9 h-9 border border-[#CBBBA0] bg-[#FAF7F0] text-[#091B26] hover:bg-[#091B26] hover:text-[#FAF7F0] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => stepCard(1)}
                aria-label="Next experience"
                className="w-9 h-9 border border-[#CBBBA0] bg-[#FAF7F0] text-[#091B26] hover:bg-[#091B26] hover:text-[#FAF7F0] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Storytelling Track */}
        <div
          ref={scrollerRef}
          className="w-full overflow-x-auto lg:overflow-visible scroll-smooth"
        >
          <div
            ref={trackRef}
            className="flex flex-row gap-6 sm:gap-8 px-5 sm:px-8 lg:px-12 w-max lg:items-stretch"
          >
            {EXPERIENCES.map((exp, idx) => (
              <article
                key={exp.id}
                className={`group relative w-[82vw] sm:w-[390px] lg:w-[420px] shrink-0 flex flex-col justify-between bg-[#FAF7F0] border border-[#CBBBA0]/65 transition-colors duration-500 hover:border-[#C6A870] ${
                  idx % 2 === 1 ? "lg:mt-6" : ""
                }`}
              >
                <div>
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#091B26]">
                    <Image
                      src={exp.image}
                      alt={exp.title}
                      fill
                      sizes="(max-width: 640px) 82vw, 420px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091B26]/80 via-[#091B26]/10 to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[#FAF7F0]">
                      <span className="px-3 py-1 bg-[#091B26]/75 backdrop-blur-sm border border-[#C6A870]/40 text-[9px] tracking-[0.24em] uppercase text-[#D6BC8B]">
                        {exp.index} · {exp.accentNote}
                      </span>
                    </div>

                    <div className="absolute bottom-5 left-5 right-5 text-[#FAF7F0]">
                      <p className="text-[10px] tracking-[0.24em] uppercase text-[#D6BC8B] mb-1">
                        {exp.subtitle}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl font-light leading-tight">
                        {exp.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#785B2D] mb-2.5">
                      {exp.duration}
                    </p>
                    <p className="text-sm text-[#1C1F22]/80 font-light leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-4 border-t border-[#CBBBA0]/50 flex items-center justify-between gap-4">
                  <span className="text-[11px] text-[#1E3A2F] font-medium">
                    {exp.highlight}
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToSection("booking")}
                    aria-label={`Inquire about ${exp.title}`}
                    className="shrink-0 w-9 h-9 border border-[#091B26]/30 flex items-center justify-center text-[#091B26] group-hover:bg-[#091B26] group-hover:text-[#FAF7F0] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
