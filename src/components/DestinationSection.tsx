"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getImageBlur } from "@/data/imageBlurs";

gsap.registerPlugin(ScrollTrigger);

export function DestinationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.from(".dest-reveal", {
        y: 22,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="destination"
      ref={sectionRef}
      className="relative bg-[#F7F3EB] text-[#1C1F22] pt-24 sm:pt-32 lg:pt-36 pb-0 overflow-hidden"
    >
      {/* Editorial Intro Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7 dest-reveal">
            <p className="text-[11px] tracking-[0.34em] uppercase text-[#785B2D] mb-4">
              01 · The Destination
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-[-0.02em] text-[#091B26] uppercase">
              Where the World
              <br />
              <span className="italic font-normal text-[#1E3A2F]">
                Slows Down.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 dest-reveal">
            <p className="text-sm sm:text-base text-[#1C1F22]/80 leading-relaxed font-light">
              Carved quietly into a private limestone peninsula between dense
              coastal jungle and translucent coral shallows, Aurelis occupies
              forty-eight untouched hectares reachable only by sea or private
              helicopter. Here, time follows tide and golden light rather than
              clocks.
            </p>
          </div>
        </div>
      </div>

      {/* Full-Width Parallax Panoramic Image with Layered Architectural Caption */}
      <div className="relative w-full h-[58vh] sm:h-[72vh] lg:h-[80vh] overflow-hidden bg-[#091B26]">
        <div
          ref={imageWrapRef}
          className="absolute inset-0 w-full h-[116%] -top-[8%]"
        >
          <Image
            src="/images/destination-sanctuary.webp"
            alt="Aerial perspective of Aurelis limestone cliffs, private white sand beach, and tropical pavilions"
            fill
            loading="eager"
            decoding="async"
            quality={75}
            placeholder="blur"
            blurDataURL={getImageBlur("/images/destination-sanctuary.webp")}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#091B26] via-[#091B26]/15 to-transparent"
          aria-hidden="true"
        />

        {/* Floating Editorial Strip */}
        <div className="absolute bottom-0 inset-x-0 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6 text-[#FAF7F0]">
          <div className="max-w-md">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#D6BC8B] mb-2">
              Private Peninsula &amp; Coral Atoll
            </p>
            <p className="font-serif text-xl sm:text-2xl lg:text-3xl font-light leading-snug">
              Three crescent beaches, ancient coastal cliffs, and uninterrupted
              western sunset horizons.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10 border-t sm:border-t-0 sm:border-l border-[#FAF7F0]/25 pt-4 sm:pt-0 sm:pl-8">
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-[#FAF7F0]">48</p>
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#D6BC8B]">
                Protected Hectares
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-[#FAF7F0]">24</p>
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#D6BC8B]">
                Private Villas
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-[#FAF7F0]">
                1.4 km
              </p>
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#D6BC8B]">
                Secluded Coastline
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
