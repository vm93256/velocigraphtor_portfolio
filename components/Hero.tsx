"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import Aurora from "@/components/ui/Aurora";
import GlitchText from "@/components/ui/GlitchText";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [needsClick, setNeedsClick] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Ensure muted for autoplay compliance, set inline playback
    v.muted = true;
    v.defaultMuted = true;
    v.loop = true;
    v.playsInline = true;

    const tryPlay = async () => {
      try {
        await v.play();
        setNeedsClick(false);
      } catch (err) {
        // Strict autoplay policy → wait for user gesture
        console.warn("Autoplay blocked, waiting for user interaction", err);
        setNeedsClick(true);
      }
    };

    tryPlay();

    // Retry on any global user gesture (click/touch/key)
    const onGesture = () => {
      v.play().then(() => setNeedsClick(false)).catch(() => {});
    };
    window.addEventListener("click", onGesture, { once: true });
    window.addEventListener("touchstart", onGesture, { once: true });
    window.addEventListener("keydown", onGesture, { once: true });

    return () => {
      window.removeEventListener("click", onGesture);
      window.removeEventListener("touchstart", onGesture);
      window.removeEventListener("keydown", onGesture);
    };
  }, []);

  return (
    <section id="top" className="relative isolate min-h-[100vh] overflow-hidden">
      {/* Background video — Velocigraphtor cinematic intro */}
      <div className="absolute inset-0 -z-10">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/hero-poster.jpg"
          className="h-full w-full object-cover opacity-60"
        >
          <source src="/video/intro.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Aurora drift layer */}
        <Aurora />
        {/* Gradient overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-bg/55 to-bg" />
        <div className="absolute inset-0 bg-grid opacity-40" />
        {/* Subtle vignette */}
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(10,10,10,0.6) 100%)" }} />
      </div>

      <div className="section flex min-h-[100vh] flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-bg-char/80 px-3 py-1.5 text-xs ring-1 ring-cyan/30 backdrop-blur"
        >
          <span className="font-mono text-cyan">SYS:</span>
          <span className="text-ink-mist">AI-native engineering · Kolkata · India · Worldwide</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-head text-[clamp(2.5rem,7vw,6rem)] font-bold leading-[0.95] tracking-tight"
        >
          <GlitchText className="block text-chrome cursor-default">Engineered</GlitchText>
          <span className="block text-cyan-grad italic">at velocity.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 max-w-2xl font-body text-lg text-ink-mist sm:text-xl"
        >
          We build, ship, and scale AI-native product software for companies that can't afford to
          wait. From AI products to brand creative — engineered end to end.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton as="a" href="#contact">
            <span className="group inline-flex items-center gap-2 rounded-full bg-cyan px-6 py-3 font-head font-bold text-bg ring-1 ring-cyan/40 hover:bg-cyan-deep transition">
              Start a project
              <ArrowRight className="transition group-hover:translate-x-1" size={18} />
            </span>
          </MagneticButton>

          <MagneticButton as="a" href="#work">
            <span className="group inline-flex items-center gap-2 rounded-full bg-bg-char px-6 py-3 font-head font-medium text-ink ring-1 ring-white/10 hover:ring-cyan/40 transition">
              <Play size={16} className="text-cyan" fill="currentColor" />
              See our work
            </span>
          </MagneticButton>
        </motion.div>

        {/* Bottom stats / trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute bottom-12 left-0 right-0 mx-auto max-w-[1440px] px-5 sm:px-8"
        >
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-white/5 pt-6 sm:grid-cols-4">
            <Stat label="USER SCALE" value="100M+" sub="IRCTC AskDisha reference" />
            <Stat label="SHIPPED PROJECTS" value="30+" sub="Across enterprise & SMB" />
            <Stat label="ENGAGEMENT MODEL" value="Phased" sub="Discovery, then build" />
            <Stat label="LLM-FIRST" value="AI-Native" sub="Default mode" />
          </div>
        </motion.div>
      </div>

      {/* "Click to play" overlay for browsers blocking muted autoplay (rare) */}
      {needsClick && (
        <button
          onClick={() => videoRef.current?.play()}
          className="absolute right-6 top-24 z-20 rounded-full bg-cyan/90 px-4 py-2 text-xs font-bold text-bg hover:bg-cyan transition"
        >
          ▶ Tap to start ambient video
        </button>
      )}

      {/* Subtle scroll cue */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] text-ink-smoke">
        SCROLL ↓
      </div>
    </section>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div>
      <div className="font-mono text-[10px] tracking-[0.2em] text-ink-smoke">{label}</div>
      <div className="mt-1 font-head text-2xl font-bold text-cyan">{value}</div>
      <div className="mt-0.5 text-xs text-ink-mist">{sub}</div>
    </div>
  );
}
