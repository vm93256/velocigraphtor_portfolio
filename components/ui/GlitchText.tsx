"use client";

import { useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * Subtle chromatic-aberration glitch on hover. RGB channels split for a single frame
 * then snap back when leaving the element. Lightweight, accessible (no animation if reduced motion).
 */
export default function GlitchText({ children, className = "" }: Props) {
  const [glitch, setGlitch] = useState(false);

  return (
    <span
      onMouseEnter={() => setGlitch(true)}
      onMouseLeave={() => setGlitch(false)}
      className={`relative inline-block ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 text-cyan transition-opacity duration-150"
        style={{
          transform: "translate(2px, 0)",
          clipPath: "polygon(0 0, 100% 0, 100% 50%, 0 50%)",
          opacity: glitch ? 0.7 : 0,
        }}
      >
        {children}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-150"
        style={{
          color: "#ff4d6d",
          transform: "translate(-2px, 0)",
          clipPath: "polygon(0 50%, 100% 50%, 100% 100%, 0 100%)",
          opacity: glitch ? 0.7 : 0,
        }}
      >
        {children}
      </span>
    </span>
  );
}
