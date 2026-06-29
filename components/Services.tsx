"use client";

import { Code2, Sparkles, Cpu, FileVideo, MessageSquare, ScanSearch } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const SERVICES = [
  {
    icon: Cpu,
    title: "AI Product Engineering",
    body: "End-to-end build of AI-native products. LLM integration, RAG, agents, evaluation systems, custom workflows.",
    pill: "Engineering",
  },
  {
    icon: Code2,
    title: "MVP Build & Ship",
    body: "Zero-to-launch for ambitious founders. Spec to live product in 6–10 weeks. Built to scale, built to evolve.",
    pill: "Engineering",
  },
  {
    icon: ScanSearch,
    title: "Technical Consulting",
    body: "Architecture review, AI integration strategy, technical due diligence. Senior engineering experience, applied to your problem.",
    pill: "Engineering",
  },
  {
    icon: Sparkles,
    title: "Brand Identity",
    body: "Logos, color systems, typography, brand guidelines. Visual identity that signals what you are.",
    pill: "Creative",
  },
  {
    icon: FileVideo,
    title: "Video Production",
    body: "Concept to camera to final cut. Brand films, social reels, performance ads. Production we run end to end.",
    pill: "Creative",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Automation",
    body: "Templated workflows, broadcast campaigns, AI-powered replies. Built for service businesses that live on WhatsApp.",
    pill: "Creative",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative section">
      {/* Subtle background grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

      <Reveal>
        <div className="mb-4 flex items-center gap-3">
          <div className="h-px w-12 bg-cyan" />
          <span className="font-mono text-xs tracking-[0.3em] text-cyan">WHAT WE DO</span>
        </div>
        <h2 className="font-head text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight">
          <span className="text-chrome">Two lanes.</span>{" "}
          <span className="text-ink-mist">One team.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-ink-mist">
          We build the software. We also produce the brand around it. Both lanes — or pick one. We don't
          sell services; we sell outcomes engineered to ship.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06}>
            <div className="group relative h-full rounded-2xl bg-bg-char p-7 ring-1 ring-white/5 hover:ring-cyan/30 transition-all">
              {/* Pill tag */}
              <span className="absolute right-4 top-4 rounded-full bg-bg-graph px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-smoke">
                {s.pill}
              </span>

              {/* Icon */}
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-bg-graph ring-1 ring-cyan/20 group-hover:bg-cyan/10 group-hover:ring-cyan/40 transition-all">
                <s.icon size={22} className="text-cyan" />
              </div>

              <h3 className="font-head text-xl font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-mist">{s.body}</p>

              {/* Accent corner */}
              <div className="pointer-events-none absolute -right-px -top-px h-12 w-12 overflow-hidden rounded-tr-2xl">
                <div className="absolute inset-y-0 right-0 w-0.5 bg-cyan opacity-0 group-hover:opacity-100 transition" />
                <div className="absolute inset-x-0 top-0 h-0.5 bg-cyan opacity-0 group-hover:opacity-100 transition" />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
