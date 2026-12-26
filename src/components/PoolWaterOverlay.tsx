"use client";

import React, { useEffect, useRef } from "react";

/**
 * Renders subtle golden-hour caustic water ripples across the lower
 * infinity pool zone so the photorealistic hero pool feels alive.
 */
export function PoolWaterOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let t = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = Math.min(parent.clientWidth, 1440);
      canvas.height = Math.max(180, Math.round(parent.clientHeight * 0.42));
    };
    resize();
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      if (!isVisible) return;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      t += 0.016;

      // Subtle horizontal shimmering light ribbons across the pool water plane
      for (let i = 0; i < 18; i++) {
        const yNorm = (i + 0.5) / 18;
        const y = yNorm * h;
        const waveOffset = Math.sin(t * 1.1 + i * 0.7) * 42;
        const width = w * (0.14 + 0.18 * Math.sin(t * 0.7 + i * 1.3) ** 2);
        const x =
          ((i * 197 + waveOffset + t * (12 + (i % 4) * 5)) % (w + width)) -
          width * 0.5;

        const alpha = (0.045 + 0.035 * Math.sin(t * 1.4 + i)) * yNorm;
        const grad = ctx.createLinearGradient(x, y, x + width, y);
        grad.addColorStop(0, "rgba(214, 188, 139, 0)");
        grad.addColorStop(0.5, `rgba(214, 188, 139, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, "rgba(130, 210, 215, 0)");

        ctx.fillStyle = grad;
        ctx.fillRect(x, y, width, 1.8 + yNorm * 1.8);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[42%] mix-blend-screen opacity-75"
    />
  );
}
