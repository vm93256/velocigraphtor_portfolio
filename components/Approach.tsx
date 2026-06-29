"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";

const PHASES = [
  { num: "01", title: "Discover", body: "Stakeholder calls, problem mapping, technical scoping. Output: signed brief." },
  { num: "02", title: "Design", body: "Wireframes, system architecture, technical plan. Output: working prototype of the critical feature." },
  { num: "03", title: "Build", body: "Daily commits, weekly demos, evidence-anchored progress. Output: working product." },
  { num: "04", title: "Ship", body: "Production deploy, monitoring, handoff documentation. Output: live system." },
];

export default function Approach() {
  return (
    <section id="approach" className="section">
      <Reveal>
        <div className="mb-4 flex items-center gap-3">
          <div className="h-px w-12 bg-cyan" />
          <span className="font-mono text-xs tracking-[0.3em] text-cyan">OUR APPROACH</span>
        </div>
        <h2 className="font-head text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-chrome">
          How we work.
        </h2>
        <p className="mt-4 max-w-2xl text-ink-mist">
          Four phases. Each ends with a deliverable, not a status meeting. Discovery before commitment,
          working proof before scale.
        </p>
      </Reveal>

      <div className="relative mt-16">
        {/* Connector line */}
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan/30 to-transparent md:block" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PHASES.map((p, i) => (
            <Reveal key={p.num} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group relative h-full rounded-2xl bg-bg-char p-7 ring-1 ring-white/5 hover:ring-cyan/30 transition-all"
              >
                <div className="font-head text-6xl font-bold text-cyan opacity-90">{p.num}</div>
                <h3 className="mt-3 font-head text-xl font-bold tracking-wide text-ink">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-mist">{p.body}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
