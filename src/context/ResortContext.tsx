"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { CurrencyCode, Residence } from "@/data/resortData";
import { getLenis, setSmoothScrollPaused } from "@/components/SmoothScroll";

interface ResortContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  selectedResidenceId: string;
  setSelectedResidenceId: (id: string) => void;
  activeModalResidence: Residence | null;
  openResidenceModal: (residence: Residence) => void;
  closeResidenceModal: () => void;
  reserveResidence: (residenceId: string) => void;
  scrollToSection: (sectionId: string) => void;
}

const ResortContext = createContext<ResortContextValue | null>(null);

export function ResortProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [selectedResidenceId, setSelectedResidenceId] = useState<string>(
    "oceanfront-grand-villa"
  );
  const [activeModalResidence, setActiveModalResidence] = useState<Residence | null>(
    null
  );

  const openResidenceModal = useCallback((residence: Residence) => {
    setActiveModalResidence(residence);
  }, []);

  const closeResidenceModal = useCallback(() => {
    setActiveModalResidence(null);
  }, []);

  useEffect(() => {
    setSmoothScrollPaused(activeModalResidence !== null);
  }, [activeModalResidence]);

  const scrollToSection = useCallback((sectionId: string) => {
    const cleanId = sectionId.replace(/^#/, "");
    const lenis = getLenis();
    if (cleanId === "hero" || cleanId === "top") {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.15 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const el = document.getElementById(cleanId);
    if (el) {
      if (lenis) {
        lenis.scrollTo(el, { duration: 1.15 });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, []);

  const reserveResidence = useCallback(
    (residenceId: string) => {
      setSelectedResidenceId(residenceId);
      setActiveModalResidence(null);
      setTimeout(() => {
        scrollToSection("booking");
      }, 120);
    },
    [scrollToSection]
  );

  return (
    <ResortContext.Provider
      value={{
        currency,
        setCurrency,
        selectedResidenceId,
        setSelectedResidenceId,
        activeModalResidence,
        openResidenceModal,
        closeResidenceModal,
        reserveResidence,
        scrollToSection,
      }}
    >
      {children}
    </ResortContext.Provider>
  );
}

export function useResort() {
  const ctx = useContext(ResortContext);
  if (!ctx) {
    throw new Error("useResort must be used within a ResortProvider");
  }
  return ctx;
}
