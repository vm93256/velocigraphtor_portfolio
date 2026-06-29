"use client";

import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/testimonials";
import Reveal from "@/components/ui/Reveal";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <Reveal>
        <div className="mb-4 flex items-center gap-3">
          <div className="h-px w-12 bg-cyan" />
          <span className="font-mono text-xs tracking-[0.3em] text-cyan">CLIENT WORDS</span>
        </div>
        <h2 className="font-head text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight">
          <span className="text-chrome">The work speaks first.</span>
          <br />
          <span className="text-ink-mist">Clients sometimes do too.</span>
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <article className="relative h-full rounded-2xl bg-bg-char p-7 ring-1 ring-white/5 hover:ring-cyan/20 transition group">
              <Quote className="absolute -top-3 -right-1 h-12 w-12 text-cyan/10 group-hover:text-cyan/20 transition" />

              <div className="mb-3 flex items-center gap-1">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} size={14} className="fill-gold text-gold" />
                ))}
                {t.via && (
                  <span className="ml-3 rounded bg-bg-graph px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-smoke">
                    via {t.via}
                  </span>
                )}
              </div>

              <p className="text-sm leading-relaxed text-ink">{t.quote}</p>

              <div className="mt-6 border-t border-white/5 pt-4">
                <div className="font-head text-sm font-bold text-cyan">{t.role}</div>
                <div className="mt-0.5 text-xs text-ink-mist">{t.industry}</div>
                <div className="text-xs text-ink-smoke">{t.region}</div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-12 text-center font-mono text-xs text-ink-smoke">
          * Testimonials anonymized by role / industry / region pending named client consent.
          References available on request during discovery calls.
        </p>
      </Reveal>
    </section>
  );
}
