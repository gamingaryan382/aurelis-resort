"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Waves } from "lucide-react";
import { RESIDENCES, formatConceptPrice } from "@/data/resortData";
import { getImageBlur } from "@/data/imageBlurs";
import { useResort } from "@/context/ResortContext";

gsap.registerPlugin(ScrollTrigger);

export function ResidencesSection() {
  const { currency, openResidenceModal } = useResort();
  const sectionRef = useRef<HTMLElement>(null);
  const poolWaveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (poolWaveRef.current) {
        gsap.fromTo(
          poolWaveRef.current,
          { scaleX: 0.94, opacity: 0.6 },
          {
            scaleX: 1.04,
            opacity: 1,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "top 25%",
              scrub: true,
            },
          }
        );
      }

      const poolCards = gsap.utils.toArray<HTMLElement>(".pool-emerging-card");
      poolCards.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            y: 64 + index * 12,
            opacity: 0.18,
          },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `top ${88 - index * 4}%`,
              end: `top ${32 - index * 3}%`,
              scrub: true,
              fastScrollEnd: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="residences"
      ref={sectionRef}
      className="relative bg-gradient-to-b from-[#091B26] via-[#0D2E3D] to-[#091B26] text-[#FAF7F0] pt-16 sm:pt-24 pb-24 sm:pb-32 overflow-hidden"
    >
      {/* Flowing Pool Water Glow */}
      <div
        ref={poolWaveRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-56 bg-[radial-gradient(ellipse_85%_60%_at_50%_0%,rgba(45,134,148,0.45),rgba(198,168,112,0.14)_55%,transparent_100%)]"
      />

      {/* Liquid Wave Crest */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 overflow-hidden opacity-50"
      >
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="w-full h-14 sm:h-20"
        >
          <path
            d="M0,28 C260,64 520,4 780,38 C1040,72 1260,16 1440,34 L1440,0 L0,0 Z"
            fill="#091B26"
          />
          <path
            d="M0,34 C300,72 580,10 860,44 C1120,76 1300,22 1440,42"
            fill="none"
            stroke="#58B0BC"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
          <path
            d="M0,52 C340,18 660,78 980,36 C1200,8 1340,56 1440,48"
            fill="none"
            stroke="#C6A870"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] tracking-[0.34em] uppercase text-[#78C7D2] mb-4">
              <Waves className="w-3.5 h-3.5 text-[#C6A870]" />
              <span>02 · Villas &amp; Residences · Emerging From the Tide</span>
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-[-0.02em] text-[#FAF7F0] uppercase">
              Architectural
              <br />
              <span className="italic font-normal text-[#D6BC8B]">
                Sanctuaries.
              </span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm sm:text-base text-[#FAF7F0]/80 font-light leading-relaxed">
              Each residence rises from cliff ridge, turquoise reef, or shaded
              botanical grove—crafted in honed travertine, weathered teak, and
              natural linen. Select any villa to explore its full dossier.
            </p>
            <p className="mt-3 text-[10px] tracking-[0.22em] uppercase text-[#D6BC8B]">
              Illustrative nightly concept rates shown in {currency}
            </p>
          </div>
        </div>

        {/* 4 Properties Rising Out From the Flowing Pool */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-end">
          {RESIDENCES.map((res, idx) => (
            <article
              key={res.id}
              className={`pool-emerging-card group relative bg-[#091B26]/90 border border-[#C6A870]/35 hover:border-[#C6A870] transition-colors duration-300 shadow-[0_28px_60px_rgba(4,14,20,0.65)] ${
                idx % 2 === 1 ? "lg:mb-8" : ""
              }`}
            >
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#5FB7C4] to-[#C6A870] opacity-85"
              />

              <button
                type="button"
                onClick={() => openResidenceModal(res)}
                className="relative block w-full text-left aspect-[4/5] overflow-hidden bg-[#0E2B3B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A870]"
              >
                <Image
                  src={res.primaryImage}
                  alt={res.name}
                  fill
                  loading="eager"
                  decoding="async"
                  quality={75}
                  placeholder="blur"
                  blurDataURL={getImageBlur(res.primaryImage)}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091B26] via-[#091B26]/20 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-[#091B26]/92 border border-[#C6A870]/40 text-[9px] tracking-[0.22em] uppercase text-[#D6BC8B]">
                    0{idx + 1} · {res.areaSqm} m²
                  </span>
                  <span className="w-8 h-8 border border-[#FAF7F0]/35 bg-[#091B26]/65 flex items-center justify-center text-[#FAF7F0] group-hover:bg-[#C6A870] group-hover:text-[#091B26] group-hover:border-[#C6A870] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[9px] tracking-[0.24em] uppercase text-[#78C7D2] mb-1">
                    {res.category}
                  </p>
                  <h3 className="font-serif text-2xl font-light text-[#FAF7F0] leading-tight">
                    {res.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#FAF7F0]/75 font-light line-clamp-2">
                    {res.tagline}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#FAF7F0]/15 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase">
                    <span className="text-[#D6BC8B]">
                      From {formatConceptPrice(res.startingPriceUsd, currency)}
                    </span>
                    <span className="text-[#FAF7F0]/85 group-hover:text-[#D6BC8B] transition-colors">
                      Discover →
                    </span>
                  </div>
                </div>
              </button>

              <div
                aria-hidden="true"
                className="h-3 w-full bg-gradient-to-b from-[#2A7E8C]/35 to-transparent"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
