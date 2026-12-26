"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { useResort } from "@/context/ResortContext";
import { getImageBlur } from "@/data/imageBlurs";

export function PhilosophyAndClosing() {
  const { scrollToSection } = useResort();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <>
      {/* Final Cinematic CTA */}
      <section className="relative min-h-[75vh] w-full bg-[#091B26] text-[#FAF7F0] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/closing-sunset.webp"
          alt="Aurelis Resort oceanfront villa illuminated at golden sunset"
          fill
          decoding="async"
          quality={75}
          placeholder="blur"
          blurDataURL={getImageBlur("/images/closing-sunset.webp")}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#091B26]/90 via-[#091B26]/45 to-[#091B26]/65"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center py-24">
          <p className="text-[11px] tracking-[0.36em] uppercase text-[#D6BC8B] mb-5">
            Aurelis Resort &amp; Spa
          </p>
          <h2 className="font-serif font-light text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-[-0.02em] uppercase text-[#FAF7F0]">
            Your Extraordinary
            <br />
            <span className="italic font-normal text-[#D6BC8B]">
              Escape Awaits.
            </span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-[#FAF7F0]/85 font-light max-w-xl mx-auto">
            Some places stay with you long after you leave.
          </p>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => scrollToSection("booking")}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[#C6A870] text-[#091B26] hover:bg-[#FAF7F0] text-xs tracking-[0.26em] uppercase font-semibold transition-colors cursor-pointer"
            >
              <span>Begin Your Journey</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="bg-[#091B26] text-[#FAF7F0] border-t border-[#C6A870]/25 pt-16 sm:pt-20 pb-10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#FAF7F0]/15">
            <div className="md:col-span-4 space-y-4">
              <div>
                <p className="font-serif text-3xl tracking-[0.26em] text-[#FAF7F0]">
                  AURELIS
                </p>
                <p className="text-[10px] tracking-[0.36em] uppercase text-[#C6A870] mt-1">
                  Beyond the Horizon. Within Your World.
                </p>
              </div>
              <p className="text-xs text-[#FAF7F0]/75 font-light leading-relaxed max-w-sm">
                A fictional ultra-luxury coastal sanctuary concept crafted to
                demonstrate architectural web storytelling, interactive 3D
                environments, and refined digital hospitality.
              </p>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#D6BC8B]">
                8°42&apos;N · 97°46&apos;E — Private Sanctuary Peninsula
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C6A870]">
                Sanctuary
              </p>
              <ul className="space-y-2 text-xs text-[#FAF7F0]/75">
                <li>
                  <a
                    href="#hero"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("hero");
                    }}
                    className="hover:text-[#D6BC8B] transition-colors"
                  >
                    3D Villa Journey
                  </a>
                </li>
                <li>
                  <a
                    href="#destination"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("destination");
                    }}
                    className="hover:text-[#D6BC8B] transition-colors"
                  >
                    The Destination
                  </a>
                </li>
                <li>
                  <a
                    href="#residences"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("residences");
                    }}
                    className="hover:text-[#D6BC8B] transition-colors"
                  >
                    Villas &amp; Residences
                  </a>
                </li>
                <li>
                  <a
                    href="#gallery"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("gallery");
                    }}
                    className="hover:text-[#D6BC8B] transition-colors"
                  >
                    Visual Gallery
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C6A870]">
                Reservations
              </p>
              <ul className="space-y-2 text-xs text-[#FAF7F0]/75">
                <li>
                  <a
                    href="#booking"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("booking");
                    }}
                    className="hover:text-[#D6BC8B] transition-colors"
                  >
                    Reserve Your Stay
                  </a>
                </li>
                <li>
                  <a
                    href="#residences"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("residences");
                    }}
                    className="hover:text-[#D6BC8B] transition-colors"
                  >
                    Private Suites
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C6A870]">
                Private Seasonal Dispatches
              </p>
              <p className="text-xs text-[#FAF7F0]/70 font-light">
                Receive seasonal monographs and curated sanctuary announcements
                (demonstration form).
              </p>

              {newsletterSubscribed ? (
                <div className="flex items-center gap-2 p-3 border border-[#C6A870]/50 bg-[#0E2B3B] text-xs text-[#D6BC8B]">
                  <Check className="w-4 h-4" />
                  <span>Added to illustrative dispatch preview.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <label htmlFor="footer-email" className="sr-only">
                    Email address for seasonal dispatches
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 bg-[#0E2B3B] border border-[#C6A870]/35 px-3.5 py-2.5 text-xs text-[#FAF7F0] placeholder:text-[#FAF7F0]/40 focus:border-[#C6A870] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#C6A870] text-[#091B26] hover:bg-[#FAF7F0] text-[10px] tracking-[0.2em] uppercase font-semibold transition-colors cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-[0.2em] uppercase text-[#FAF7F0]/75">
            <span>
              © {new Date().getFullYear()} AURELIS RESORT &amp; SPA · Concept
              Portfolio Project
            </span>
            <span>Fictional Brand · Illustrative Concept Pricing</span>
          </div>
        </div>
      </footer>
    </>
  );
}
