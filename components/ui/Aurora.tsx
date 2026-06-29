"use client";

import { useEffect, useRef } from "react";

/**
 * Pure-CSS aurora layer — slowly drifting color blobs.
 * Sits in the background, pointer-events disabled.
 */
export default function Aurora({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // Animate via requestAnimationFrame for smooth, GPU-accelerated drift
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const dt = (t - start) / 1000;
      const blob1X = 25 + Math.sin(dt * 0.18) * 8;
      const blob1Y = 30 + Math.cos(dt * 0.23) * 6;
      const blob2X = 75 + Math.sin(dt * 0.21) * 7;
      const blob2Y = 65 + Math.cos(dt * 0.17) * 9;
      const blob3X = 50 + Math.cos(dt * 0.15) * 12;
      const blob3Y = 50 + Math.sin(dt * 0.25) * 8;
      el.style.setProperty("--b1x", `${blob1X}%`);
      el.style.setProperty("--b1y", `${blob1Y}%`);
      el.style.setProperty("--b2x", `${blob2X}%`);
      el.style.setProperty("--b2y", `${blob2Y}%`);
      el.style.setProperty("--b3x", `${blob3X}%`);
      el.style.setProperty("--b3y", `${blob3Y}%`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `
          radial-gradient(700px circle at var(--b1x, 25%) var(--b1y, 30%), rgba(0, 212, 255, 0.18), transparent 50%),
          radial-gradient(600px circle at var(--b2x, 75%) var(--b2y, 65%), rgba(212, 175, 55, 0.08), transparent 50%),
          radial-gradient(800px circle at var(--b3x, 50%) var(--b3y, 50%), rgba(120, 80, 200, 0.10), transparent 50%)
        `,
        filter: "blur(40px)",
      }}
    />
  );
}
