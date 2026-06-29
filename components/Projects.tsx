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
          <span className="font-mono text-xs tracking-[0.3em] text-cyan">FEATURED WORK</span>
        </div>
        <h2 className="font-head text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-chrome">
          Things we built.<br />
          <span className="text-ink-mist">Things you can ship.</span>
        </h2>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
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
