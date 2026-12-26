"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Check, Sparkles } from "lucide-react";
import { useResort } from "@/context/ResortContext";
import { formatConceptPrice } from "@/data/resortData";

export function ResidenceModal() {
  const {
    activeModalResidence,
    closeResidenceModal,
    reserveResidence,
    currency,
  } = useResort();
  const [imageState, setImageState] = useState<{ id: string; index: number }>({
    id: "",
    index: 0,
  });

  const imageIndex =
    activeModalResidence && imageState.id === activeModalResidence.id
      ? imageState.index
      : 0;

  const setImageIndex = (
    updater: number | ((prev: number) => number)
  ) => {
    if (!activeModalResidence) return;
    const current =
      imageState.id === activeModalResidence.id ? imageState.index : 0;
    const next =
      typeof updater === "function" ? updater(current) : updater;
    setImageState({ id: activeModalResidence.id, index: next });
  };

  useEffect(() => {
    if (!activeModalResidence) return;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeResidenceModal();
      if (e.key === "ArrowRight") {
        setImageState((prev) => {
          const cur = prev.id === activeModalResidence.id ? prev.index : 0;
          return {
            id: activeModalResidence.id,
            index: (cur + 1) % activeModalResidence.gallery.length,
          };
        });
      }
      if (e.key === "ArrowLeft") {
        setImageState((prev) => {
          const cur = prev.id === activeModalResidence.id ? prev.index : 0;
          return {
            id: activeModalResidence.id,
            index:
              (cur - 1 + activeModalResidence.gallery.length) %
              activeModalResidence.gallery.length,
          };
        });
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeModalResidence, closeResidenceModal]);

  return (
    <AnimatePresence>
      {activeModalResidence && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[90] bg-[#091B26]/88 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeModalResidence.name} Residence Details`}
          onClick={closeResidenceModal}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] bg-[#FAF7F0] text-[#1C1F22] overflow-y-auto grid grid-cols-1 lg:grid-cols-12 border border-[#C6A870]/40 shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeResidenceModal}
              aria-label="Close residence dossier"
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#091B26] text-[#FAF7F0] hover:bg-[#C6A870] hover:text-[#091B26] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Left Visual Gallery */}
            <div className="lg:col-span-7 bg-[#091B26] flex flex-col justify-between">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 min-h-[260px] sm:min-h-[380px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeModalResidence.gallery[imageIndex].src}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeModalResidence.gallery[imageIndex].src}
                      alt={activeModalResidence.gallery[imageIndex].caption}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#091B26]/90 to-transparent flex items-end justify-between gap-4">
                  <p className="text-xs text-[#FAF7F0]/90 font-light">
                    {activeModalResidence.gallery[imageIndex].caption}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setImageIndex(
                          (prev) =>
                            (prev - 1 + activeModalResidence.gallery.length) %
                            activeModalResidence.gallery.length
                        )
                      }
                      aria-label="Previous residence image"
                      className="w-9 h-9 border border-[#FAF7F0]/40 text-[#FAF7F0] hover:bg-[#C6A870] hover:text-[#091B26] hover:border-[#C6A870] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setImageIndex(
                          (prev) =>
                            (prev + 1) % activeModalResidence.gallery.length
                        )
                      }
                      aria-label="Next residence image"
                      className="w-9 h-9 border border-[#FAF7F0]/40 text-[#FAF7F0] hover:bg-[#C6A870] hover:text-[#091B26] hover:border-[#C6A870] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="p-3 bg-[#091B26] border-t border-[#FAF7F0]/15 grid grid-cols-3 gap-2">
                {activeModalResidence.gallery.map((item, idx) => (
                  <button
                    key={item.src + idx}
                    type="button"
                    onClick={() => setImageIndex(idx)}
                    className={`relative aspect-[16/9] overflow-hidden border transition-all cursor-pointer ${
                      idx === imageIndex
                        ? "border-[#C6A870] opacity-100"
                        : "border-transparent opacity-55 hover:opacity-90"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      sizes="200px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Architectural Dossier */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#785B2D] mb-2">
                  {activeModalResidence.category}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#091B26] font-light">
                  {activeModalResidence.name}
                </h3>
                <p className="mt-2 font-serif italic text-base text-[#1E3A2F]">
                  {activeModalResidence.tagline}
                </p>

                <p className="mt-5 text-sm text-[#1C1F22]/80 leading-relaxed font-light">
                  {activeModalResidence.description}
                </p>

                <div className="mt-6 p-4 bg-[#E4DAC8]/55 border-l-2 border-[#C6A870]">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#785B2D] mb-1">
                    Spatial Architecture
                  </p>
                  <p className="text-xs text-[#091B26]/85 leading-relaxed">
                    {activeModalResidence.floorPlanHighlight}.{" "}
                    {activeModalResidence.architecturalNote}
                  </p>
                </div>

                {/* Specs */}
                <div className="mt-6 grid grid-cols-2 gap-4 py-4 border-y border-[#CBBBA0]/60 text-xs">
                  <div>
                    <span className="text-[9px] tracking-[0.2em] uppercase text-[#1C1F22]/75 block">
                      Total Area
                    </span>
                    <span className="font-medium text-[#091B26]">
                      {activeModalResidence.areaSqm} m²
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] tracking-[0.2em] uppercase text-[#1C1F22]/75 block">
                      Guest Capacity
                    </span>
                    <span className="font-medium text-[#091B26]">
                      {activeModalResidence.guests}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[9px] tracking-[0.2em] uppercase text-[#1C1F22]/75 block">
                      Pool &amp; Outlook
                    </span>
                    <span className="font-medium text-[#091B26]">
                      {activeModalResidence.poolSpec} ·{" "}
                      {activeModalResidence.viewSpec}
                    </span>
                  </div>
                </div>

                {/* Amenities */}
                <div className="mt-6">
                  <p className="text-[10px] tracking-[0.24em] uppercase text-[#785B2D] mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Included Privileges
                  </p>
                  <ul className="grid grid-cols-1 gap-2">
                    {activeModalResidence.amenities.map((amenity) => (
                      <li
                        key={amenity}
                        className="flex items-start gap-2.5 text-xs text-[#1C1F22]/80"
                      >
                        <Check className="w-3.5 h-3.5 text-[#1E3A2F] shrink-0 mt-0.5" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#CBBBA0]/60 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-[9px] tracking-[0.2em] uppercase text-[#1C1F22]/75">
                    Concept Rate ({currency})
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl text-[#091B26]">
                    {formatConceptPrice(
                      activeModalResidence.startingPriceUsd,
                      currency
                    )}
                    <span className="text-xs font-sans text-[#1C1F22]/75">
                      {" "}
                      / night
                    </span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => reserveResidence(activeModalResidence.id)}
                  className="px-6 py-3.5 bg-[#091B26] text-[#FAF7F0] hover:bg-[#C6A870] hover:text-[#091B26] text-[10px] tracking-[0.24em] uppercase font-medium transition-colors cursor-pointer"
                >
                  Reserve This Residence
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
