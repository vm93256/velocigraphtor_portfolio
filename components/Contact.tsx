"use client";

import { ArrowRight, Calendar, FileText, Rocket } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";

const STEPS = [
  { icon: Calendar, title: "Discovery Call", body: "30 minutes. Walk us through your business and the problem. We listen, ask, share initial thinking." },
  { icon: FileText, title: "Scoping Note", body: "Within 48 hours of the call, you get a one-page written summary: what we heard, what we'd build, how we'd phase it." },
  { icon: Rocket, title: "Phase 1 Proposal", body: "A small, time-boxed discovery with a tangible deliverable. You see what we do before any larger commitment." },
];

export default function Contact() {
  return (
    <section id="contact" className="relative section overflow-hidden">
      {/* Atmospheric background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-cyan/10 blur-[160px]" />
        <div className="absolute -right-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-gold/5 blur-[140px]" />
      </div>

      <Reveal>
        <div className="mb-4 flex items-center gap-3">
          <div className="h-px w-12 bg-cyan" />
          <span className="font-mono text-xs tracking-[0.3em] text-cyan">NEXT STEPS</span>
        </div>
        <h2 className="font-head text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[0.95] text-chrome">
          Let's understand your<br />
          <span className="text-cyan-grad italic">problem first.</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-ink-mist">
          Three short steps. No pricing pressure on the first call. We anchor on scope and outcomes
          before we anchor on numbers.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <div className="group relative h-full rounded-2xl bg-bg-char p-8 ring-1 ring-white/5 hover:ring-cyan/30 transition">
              <div className="absolute right-7 top-7 font-head text-5xl font-bold text-cyan/10 group-hover:text-cyan/20 transition">
                0{i + 1}
              </div>
              <s.icon size={28} className="text-cyan" />
              <h3 className="mt-5 font-head text-xl font-bold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-mist">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <div className="mt-14 rounded-3xl bg-bg-char p-8 ring-1 ring-cyan/20 lg:p-12">
          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-head text-3xl font-bold leading-tight">
                Ready when you are.
              </p>
              <p className="mt-3 text-ink-mist">
                Email · WhatsApp · Fiverr — whichever works for you.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton as="a" href="mailto:contact@velocigraphtor.com">
                <span className="group inline-flex items-center gap-2 rounded-full bg-cyan px-6 py-3.5 font-head font-bold text-bg hover:bg-cyan-deep transition">
                  contact@velocigraphtor.com
                  <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </span>
              </MagneticButton>
              <MagneticButton as="a" href="https://www.fiverr.com/velocigraphtor">
                <span className="inline-flex items-center gap-2 rounded-full bg-bg-graph px-6 py-3.5 font-head font-medium ring-1 ring-white/10 hover:ring-cyan/30 transition">
                  Hire on Fiverr →
                </span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
