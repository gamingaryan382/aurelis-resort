"use client";

import React from "react";

/**
 * Ultra-lightweight GPU-composited golden-hour pool water shimmer.
 * Uses pure CSS transform/opacity without any JS requestAnimationFrame loop.
 */
export function PoolWaterOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 inset-x-0 h-[40%] overflow-hidden opacity-45 mix-blend-screen"
    >
      <div className="pool-shimmer-layer absolute inset-y-0 -left-1/2 w-[200%] bg-[repeating-linear-gradient(180deg,transparent_0px,rgba(214,188,139,0.16)_2px,transparent_6px,rgba(120,205,214,0.12)_10px,transparent_18px)]" />
    </div>
  );
}
