"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { PROJECTS, type Project } from "@/lib/projects";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export default function Projects() {
  return (
    <section id="work" className="section">
      <Reveal>
        <div className="mb-4 flex items-center gap-3">
          <div className="h-px w-12 bg-cyan" />
          <span className="font-mono text-xs tracking-[0.3em] text-cyan">SELECTED WORK · 5 OF 30+</span>
        </div>
        <h2 className="font-head text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-chrome">
          A taste of what we ship.
          <br />
          <span className="text-ink-mist">The full list is longer.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-ink-mist">
          These are the projects we can show publicly. Most client work runs under NDA. References,
          private case studies, and additional work samples available on request during discovery.
        </p>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
        <Reveal delay={PROJECTS.length * 0.08}>
          <AndMoreCard />
        </Reveal>
      </div>

      {/* Confidence strip */}
      <Reveal delay={0.4}>
        <div className="mt-12 grid grid-cols-2 gap-y-4 rounded-2xl bg-bg-char/60 px-8 py-6 ring-1 ring-white/5 backdrop-blur sm:grid-cols-4">
          <Stat n="30+" l="Projects shipped" />
          <Stat n="100M+" l="Users at scale" />
          <Stat n="8 yrs" l="Senior experience" />
          <Stat n="5" l="In-house engineers" />
        </div>
      </Reveal>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);

  // 3D tilt effect on hover
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-50, 50], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-50, 50], [-6, 6]), { stiffness: 200, damping: 20 });

  const handle = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
    setHover(false);
  };

  const accent = project.accent === "gold" ? "text-gold" : "text-cyan";
  const accentBorder = project.accent === "gold" ? "ring-gold/40" : "ring-cyan/40";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative h-full overflow-hidden rounded-2xl bg-bg-char ring-1 ring-white/5 hover:ring-white/15 transition-shadow duration-300"
    >
      {/* Image area */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-graph">
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Hover gradient + accent line */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-char via-bg-char/30 to-transparent" />
        <div
          className={cn(
            "absolute left-0 top-0 h-0.5 bg-cyan transition-all duration-700",
            project.accent === "gold" && "bg-gold",
            hover ? "w-full" : "w-0"
          )}
        />
      </div>

      {/* Content */}
      <div className="relative p-6 lg:p-8" style={{ transform: "translateZ(20px)" }}>
        <div className="mb-3 flex items-center justify-between">
          <span className={cn("font-mono text-[10px] uppercase tracking-[0.2em]", accent)}>
            {project.category}
          </span>
          <span className="font-mono text-[10px] text-ink-smoke">{project.year}</span>
        </div>

        <h3 className="font-head text-2xl font-bold tracking-tight">
          {project.name}
          {project.scale && (
            <span className="ml-3 inline-flex items-center rounded bg-bg-graph px-2 py-0.5 align-middle font-body text-xs font-medium text-ink-mist">
              {project.scale}
            </span>
          )}
        </h3>
        <p className={cn("mt-1 font-mono text-sm", accent)}>{project.tagline}</p>

        <p className="mt-4 text-sm leading-relaxed text-ink-mist">{project.description}</p>

        {/* Stack chips */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded bg-bg-graph px-2 py-1 font-mono text-[10px] text-ink-mist ring-1 ring-white/5"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Links */}
        {project.links && project.links.length > 0 && (
          <div className={cn("mt-6 flex items-center gap-4 ring-1", accentBorder, "rounded-full w-fit px-4 py-1.5")}>
            {project.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-1.5 font-head text-xs font-bold tracking-wide hover:opacity-80 transition",
                  accent
                )}
              >
                {l.label}
                <ExternalLink size={12} />
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div className="text-center">
      <div className="font-head text-3xl font-bold text-cyan">{n}</div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-smoke">{l}</div>
    </div>
  );
}

function AndMoreCard() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-50, 50], [4, -4]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-50, 50], [-4, 4]), { stiffness: 200, damping: 20 });

  const handle = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handle}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative flex h-full min-h-[480px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-bg-char via-bg to-bg-char p-10 ring-1 ring-cyan/20 hover:ring-cyan/50 transition"
    >
      {/* Background pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-30 transition group-hover:opacity-60">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-cyan/20 blur-3xl" />
        <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="relative" style={{ transform: "translateZ(20px)" }}>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">+ More Work</span>
        <h3 className="mt-6 font-head text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[0.95] text-chrome">
          30+ projects.<br />
          <span className="text-cyan-grad italic">Under NDA.</span>
        </h3>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-mist">
          Enterprise platforms, AI integrations, mobile apps, e-commerce migrations, internal
          tooling — most of what we ship is bound by client confidentiality. References available
          on request.
        </p>
      </div>

      <div className="relative mt-8 flex items-center gap-2 font-head text-sm font-bold text-cyan group-hover:translate-x-1 transition" style={{ transform: "translateZ(20px)" }}>
        Discuss your project →
      </div>

      {/* Hover accent line */}
      <div className="pointer-events-none absolute inset-x-10 bottom-10 h-px bg-gradient-to-r from-cyan/0 via-cyan to-cyan/0 opacity-0 group-hover:opacity-100 transition" />
    </motion.div>
  );
}
