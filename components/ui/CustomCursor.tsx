"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ringPos, setRingPos] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Disable on touch/coarse pointer devices
    const mq = window.matchMedia("(pointer: fine)");
    setEnabled(mq.matches);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const t = e.target as HTMLElement;
      const isInteractive =
        !!t.closest("a, button, [role='button'], [data-magnetic], input, textarea, select");
      setIsPointer(isInteractive);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Lag the ring slightly behind the dot for trailing effect
  useEffect(() => {
    let raf = 0;
    const lerp = () => {
      setRingPos((r) => ({
        x: r.x + (pos.x - r.x) * 0.18,
        y: r.y + (pos.y - r.y) * 0.18,
      }));
      raf = requestAnimationFrame(lerp);
    };
    raf = requestAnimationFrame(lerp);
    return () => cancelAnimationFrame(raf);
  }, [pos]);

  if (!enabled) return null;

  return (
    <>
      {/* Outline ring */}
      <div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] transition-[width,height,opacity] duration-200"
        style={{
          transform: `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`,
          width: isPointer ? 56 : 36,
          height: isPointer ? 56 : 36,
          border: "1.5px solid rgba(0, 212, 255, 0.85)",
          borderRadius: "9999px",
          mixBlendMode: "difference",
        }}
      />
      {/* Center dot */}
      <div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-cyan"
        style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)` }}
      />
    </>
  );
}
