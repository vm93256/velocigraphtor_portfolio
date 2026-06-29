"use client";

import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Reveal>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-12 bg-cyan" />
              <span className="font-mono text-xs tracking-[0.3em] text-cyan">ABOUT</span>
            </div>
            <h2 className="font-head text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-chrome">
              A five-person studio.
              <br />
              <span className="text-ink-mist">Senior. Sharp. Fast.</span>
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <Reveal>
            <p className="text-lg leading-relaxed text-ink">
              Velocigraphtor is an AI-native engineering studio that builds product software for
              companies that can't afford to wait. We've shipped at IRCTC scale (100M+ users), inside
              enterprise programmes, and across the global freelance long-tail.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="leading-relaxed text-ink-mist">
              We work in two lanes. <span className="text-ink">Engineering</span> — AI-integrated
              web applications, MVP builds, technical consulting. <span className="text-ink">Creative</span> —
              brand identity, video production, performance creatives, WhatsApp automation. Most clients use
              both. Some use one. We're flexible about the box. We're not flexible about quality.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="rounded-2xl bg-bg-char p-7 ring-1 ring-white/5">
              <p className="font-head text-lg font-bold text-cyan">Our discipline:</p>
              <ul className="mt-4 space-y-3">
                {[
                  "Phased commitment — discovery before build, build before scale.",
                  "Evidence-anchored AI — every model decision cites its source.",
                  "Senior engineers only — no juniors learning on your dime.",
                  "Daily progress, weekly demos, no surprises at handoff.",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3 text-ink-mist">
                    <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
