"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

/** Returns the active Lenis smooth-scroll instance, if initialized. */
export function getLenis(): Lenis | null {
  return activeLenis;
}

/** Pauses or resumes smooth scrolling while full-screen overlays are open. */
export function setSmoothScrollPaused(paused: boolean) {
  if (!activeLenis) return;
  if (paused) {
    activeLenis.stop();
  } else {
    activeLenis.start();
  }
}

export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      smoothKeyboard: true,
      respectReducedMotion: false,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.0,
      autoToggle: true,
      prevent: (node) => Boolean(node.closest('[role="dialog"]')),
    });

    activeLenis = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);

  return null;
}
