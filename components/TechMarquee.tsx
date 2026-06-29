"use client";

const TECH = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "FastAPI",
  "Claude", "OpenAI", "Gemini", "DeepSeek", "LangChain",
  "Postgres", "MongoDB", "Redis", "GraphQL",
  "AWS", "Vercel", "Docker", "Kubernetes",
  "Framer Motion", "Three.js", "Recharts", "Tailwind",
  "Microsoft Graph", "Azure Speech", "Daily.co",
];

export default function TechMarquee() {
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-bg-char/50 py-10">
      <div className="flex">
        <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12 whitespace-nowrap">
          {[...TECH, ...TECH].map((t, i) => (
            <span key={i} className="font-mono text-sm uppercase tracking-widest text-ink-mist hover:text-cyan transition cursor-default">
              {t}
              <span className="ml-12 text-ink-smoke">·</span>
            </span>
          ))}
        </div>
      </div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bg to-transparent" />
    </section>
  );
}
