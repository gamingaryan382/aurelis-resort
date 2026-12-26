"use client";

import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_PHOTOS, GalleryPhoto } from "@/data/resortData";
import { getImageBlur } from "@/data/imageBlurs";
import { setSmoothScrollPaused } from "@/components/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: Array<"All" | GalleryPhoto["category"]> = [
  "All",
  "Architecture",
  "Villas",
  "Ocean",
  "Dining",
  "Wellness",
];

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRowRef = useRef<HTMLDivElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);
  const manualStripRef = useRef<HTMLDivElement>(null);

  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const filteredPhotos = useMemo(
    () =>
      selectedCategory === "All"
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  const photoCount = filteredPhotos.length;

  const topRowPhotos = filteredPhotos.filter((_, idx) => idx % 2 === 0);
  const bottomRowPhotos = filteredPhotos.filter((_, idx) => idx % 2 === 1);

  // Scroll-driven opposing horizontal photography strips when viewing "All"
  useEffect(() => {
    if (selectedCategory !== "All") return;

    const ctx = gsap.context(() => {
      if (topRowRef.current) {
        gsap.fromTo(
          topRowRef.current,
          { xPercent: 0 },
          {
            xPercent: -24,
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

      if (bottomRowRef.current) {
        gsap.fromTo(
          bottomRowRef.current,
          { xPercent: -22 },
          {
            xPercent: 4,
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
    }, sectionRef);

    return () => ctx.revert();
  }, [selectedCategory]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + photoCount) % photoCount
    );
  }, [photoCount]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % photoCount
    );
  }, [photoCount]);

  useEffect(() => {
    setSmoothScrollPaused(lightboxIndex !== null);
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      setSmoothScrollPaused(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX;
    const delta = endX - touchStartX;
    if (delta > 45) showPrev();
    if (delta < -45) showNext();
    setTouchStartX(null);
  };

  const scrollStrip = (dir: -1 | 1) => {
    manualStripRef.current?.scrollBy({ left: dir * 460, behavior: "smooth" });
  };

  const renderPhotoCard = (photo: GalleryPhoto, globalIndex: number) => {
    const isLandscape = photo.aspect === "landscape";
    const widthClass = isLandscape
      ? "w-[78vw] sm:w-[480px] lg:w-[540px] aspect-[16/10]"
      : "w-[66vw] sm:w-[320px] lg:w-[360px] aspect-[4/5]";

    return (
      <button
        key={photo.id}
        type="button"
        onClick={() => setLightboxIndex(globalIndex)}
        className={`group relative shrink-0 overflow-hidden bg-[#091B26] text-left cursor-pointer ${widthClass}`}
      >
        <span className="sr-only">View photograph: </span>
        <Image
          src={photo.src}
          alt={`${photo.title} — ${photo.locationNote}`}
          fill
          loading="eager"
          decoding="async"
          quality={75}
          placeholder="blur"
          blurDataURL={getImageBlur(photo.src)}
          sizes="(max-width: 640px) 78vw, 540px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#091B26]/80 via-[#091B26]/10 to-transparent opacity-60 group-hover:opacity-95 transition-opacity duration-300" />

        <div className="absolute top-4 right-4 w-9 h-9 border border-[#FAF7F0]/40 bg-[#091B26]/55 text-[#FAF7F0] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Expand className="w-4 h-4 stroke-[1.5]" />
        </div>

        <div className="absolute bottom-5 left-5 right-5 text-[#FAF7F0]">
          <span className="text-[9px] tracking-[0.24em] uppercase text-[#D6BC8B] block mb-1">
            {photo.category}
          </span>
          <p className="font-serif text-xl sm:text-2xl font-light leading-snug">
            {photo.title}
          </p>
        </div>
      </button>
    );
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="bg-[#FAF7F0] text-[#1C1F22] py-24 sm:py-32 lg:py-36 border-t border-[#CBBBA0]/55 overflow-hidden"
    >
      {/* Header + Filter Bar */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-12 sm:mb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-[11px] tracking-[0.34em] uppercase text-[#785B2D] mb-4">
              03 · Visual Monograph
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-[-0.02em] text-[#091B26] uppercase">
              Aurelis in
              <br />
              <span className="italic font-normal text-[#1E3A2F]">
                Light &amp; Horizon.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <div
              role="tablist"
              aria-label="Gallery category filter"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((cat) => {
                const active = cat === selectedCategory;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 text-[10px] tracking-[0.22em] uppercase border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#091B26] text-[#FAF7F0] border-[#091B26]"
                        : "border-[#CBBBA0] text-[#1C1F22]/75 hover:border-[#091B26]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#785B2D]">
              Scroll to Glide · Click Any Frame for Fullscreen
            </p>
          </div>
        </div>
      </div>

      {/* Scrolling Photography Tracks */}
      {selectedCategory === "All" ? (
        <div className="space-y-6 sm:space-y-8">
          {/* Top Scrolling Strip (scrolls left on page scroll) */}
          <div className="w-full overflow-x-auto lg:overflow-hidden">
            <div
              ref={topRowRef}
              className="flex flex-row items-center gap-5 sm:gap-7 px-5 sm:px-8 lg:px-12 w-max will-change-transform"
            >
              {topRowPhotos.map((photo) =>
                renderPhotoCard(
                  photo,
                  filteredPhotos.findIndex((p) => p.id === photo.id)
                )
              )}
            </div>
          </div>

          {/* Bottom Scrolling Strip (glides right on page scroll) */}
          <div className="w-full overflow-x-auto lg:overflow-hidden">
            <div
              ref={bottomRowRef}
              className="flex flex-row items-center gap-5 sm:gap-7 px-5 sm:px-8 lg:px-12 w-max will-change-transform"
            >
              {bottomRowPhotos.map((photo) =>
                renderPhotoCard(
                  photo,
                  filteredPhotos.findIndex((p) => p.id === photo.id)
                )
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex justify-end gap-2 mb-4">
            <button
              type="button"
              onClick={() => scrollStrip(-1)}
              aria-label="Scroll gallery left"
              className="w-9 h-9 border border-[#CBBBA0] text-[#091B26] hover:bg-[#091B26] hover:text-[#FAF7F0] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip(1)}
              aria-label="Scroll gallery right"
              className="w-9 h-9 border border-[#CBBBA0] text-[#091B26] hover:bg-[#091B26] hover:text-[#FAF7F0] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div
            ref={manualStripRef}
            className="flex flex-row items-center gap-6 overflow-x-auto pb-4 scroll-smooth"
          >
            {filteredPhotos.map((photo, idx) => renderPhotoCard(photo, idx))}
          </div>
        </div>
      )}

      {/* Fullscreen Keyboard & Touch Lightbox Viewer */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={closeLightbox}
            className="fixed inset-0 z-[95] bg-[#091B26]/96 backdrop-blur-md text-[#FAF7F0] flex flex-col justify-between p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen Resort Gallery Viewer"
          >
            <div
              className="flex items-center justify-between border-b border-[#FAF7F0]/15 pb-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <span className="text-[10px] tracking-[0.26em] uppercase text-[#C6A870]">
                  {filteredPhotos[lightboxIndex].category} ·{" "}
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredPhotos.length).padStart(2, "0")}
                </span>
                <p className="font-serif text-xl sm:text-2xl font-light mt-0.5">
                  {filteredPhotos[lightboxIndex].title}
                </p>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery viewer"
                className="w-10 h-10 border border-[#FAF7F0]/30 hover:bg-[#C6A870] hover:text-[#091B26] hover:border-[#C6A870] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 my-4 sm:my-6 w-full max-w-6xl mx-auto flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={filteredPhotos[lightboxIndex].id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="relative w-full h-full min-h-[50vh] max-h-[72vh]"
                >
                  <Image
                    src={filteredPhotos[lightboxIndex].src}
                    alt={filteredPhotos[lightboxIndex].title}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photograph"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#091B26]/80 border border-[#C6A870]/50 text-[#FAF7F0] hover:bg-[#C6A870] hover:text-[#091B26] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#091B26]/80 border border-[#C6A870]/50 text-[#FAF7F0] hover:bg-[#C6A870] hover:text-[#091B26] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#FAF7F0]/75 border-t border-[#FAF7F0]/15 pt-4"
              onClick={(e) => e.stopPropagation()}
            >
              <span>{filteredPhotos[lightboxIndex].locationNote}</span>
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#C6A870]">
                Arrow Keys or Swipe to Navigate · Esc to Close
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
