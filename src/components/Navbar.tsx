"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useResort } from "@/context/ResortContext";
import { CurrencyCode } from "@/data/resortData";
import { setSmoothScrollPaused } from "@/components/SmoothScroll";

const NAV_LINKS = [
  { label: "The Resort", href: "#destination" },
  { label: "Residences", href: "#residences" },
  { label: "Gallery", href: "#gallery" },
];

const CURRENCY_LIST: CurrencyCode[] = ["USD", "EUR", "GBP"];

export function Navbar() {
  const { currency, setCurrency, scrollToSection } = useResort();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setCurrencyOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setSmoothScrollPaused(mobileOpen);
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
      setSmoothScrollPaused(false);
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setCurrencyOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-[#091B26]/98 border-b border-[#C6A870]/25 py-3.5 shadow-[0_8px_30px_rgba(9,27,38,0.22)]"
            : "bg-gradient-to-b from-[#091B26]/65 via-[#091B26]/25 to-transparent py-5 lg:py-6"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("hero");
            }}
            className="group flex flex-col items-start focus-visible:outline-none"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-[0.26em] text-[#FAF7F0] font-normal leading-none transition-colors group-hover:text-[#D6BC8B]">
              AURELIS
            </span>
            <span className="text-[9px] tracking-[0.38em] uppercase text-[#C6A870] mt-1 font-sans">
              Resort &amp; Spa
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="relative text-[11px] uppercase tracking-[0.22em] text-[#FAF7F0]/90 hover:text-[#D6BC8B] transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#C6A870] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-5">
            {/* Language & Currency Visual Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setCurrencyOpen((prev) => !prev)}
                aria-expanded={currencyOpen}
                aria-label={`Language English, Currency ${currency}`}
                className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#FAF7F0]/85 hover:text-[#D6BC8B] transition-colors px-2 py-1.5 border border-transparent hover:border-[#C6A870]/30"
              >
                <span>EN</span>
                <span className="text-[#C6A870]/50">/</span>
                <span className="text-[#D6BC8B]">{currency}</span>
                <ChevronDown
                  className={`w-3 h-3 text-[#C6A870] transition-transform duration-200 ${
                    currencyOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {currencyOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 mt-2 w-36 bg-[#091B26] border border-[#C6A870]/35 shadow-2xl py-2 z-50"
                    role="menu"
                  >
                    <div className="px-3 py-1.5 text-[9px] tracking-[0.24em] uppercase text-[#C6A870] border-b border-[#C6A870]/15">
                      Display Currency
                    </div>
                    {CURRENCY_LIST.map((code) => (
                      <button
                        key={code}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setCurrency(code);
                          setCurrencyOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-[11px] tracking-[0.2em] uppercase flex items-center justify-between transition-colors ${
                          currency === code
                            ? "text-[#D6BC8B] bg-[#0E2B3B]"
                            : "text-[#FAF7F0]/80 hover:bg-[#0E2B3B]/60 hover:text-[#FAF7F0]"
                        }`}
                      >
                        <span>EN · {code}</span>
                        {currency === code && (
                          <span className="w-1.5 h-1.5 bg-[#C6A870]" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => handleNavClick("#booking")}
              className="px-5 py-2.5 text-[11px] tracking-[0.24em] uppercase border border-[#C6A870] text-[#FAF7F0] bg-[#C6A870]/10 hover:bg-[#C6A870] hover:text-[#091B26] transition-all duration-300 cursor-pointer"
            >
              Reserve Now
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavClick("#booking")}
              className="px-3.5 py-2 text-[10px] tracking-[0.22em] uppercase border border-[#C6A870]/80 text-[#FAF7F0] bg-[#091B26]/40"
            >
              Reserve
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="p-2 text-[#FAF7F0] hover:text-[#D6BC8B] transition-colors"
            >
              <Menu className="w-6 h-6 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] bg-[#091B26] text-[#FAF7F0] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between border-b border-[#C6A870]/25 pb-5">
              <div>
                <p className="font-serif text-2xl tracking-[0.26em] text-[#FAF7F0]">
                  AURELIS
                </p>
                <p className="text-[9px] tracking-[0.38em] uppercase text-[#C6A870] mt-1">
                  Resort &amp; Spa
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#FAF7F0] hover:text-[#D6BC8B] transition-colors"
              >
                <X className="w-7 h-7 stroke-[1.5]" />
              </button>
            </div>

            <nav aria-label="Mobile Links" className="my-auto py-8 flex flex-col gap-5">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="group flex items-baseline gap-4 py-1"
                >
                  <span className="text-xs tracking-[0.2em] text-[#C6A870]">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-3xl sm:text-4xl text-[#FAF7F0] group-hover:text-[#D6BC8B] transition-colors">
                    {item.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[#C6A870]/25 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-[10px] tracking-[0.24em] uppercase text-[#C6A870]">
                  EN / Currency:
                </span>
                <div className="flex items-center gap-2">
                  {CURRENCY_LIST.map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setCurrency(code)}
                      className={`px-2.5 py-1 text-[10px] tracking-[0.2em] uppercase border transition-colors ${
                        currency === code
                          ? "border-[#C6A870] bg-[#C6A870] text-[#091B26]"
                          : "border-[#C6A870]/35 text-[#FAF7F0]/80"
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleNavClick("#booking")}
                className="w-full sm:w-auto px-6 py-3.5 text-xs tracking-[0.25em] uppercase bg-[#C6A870] text-[#091B26] font-medium"
              >
                Reserve Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
