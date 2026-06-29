import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-8 w-8 place-items-center rounded-md bg-bg-char ring-1 ring-white/10">
            <Image
              src="/icons/logo-trim.png"
              alt="Velocigraphtor"
              width={26}
              height={26}
              className="object-contain"
            />
          </div>
          <div>
            <div className="font-head text-sm font-bold tracking-[0.18em]">VELOCIGRAPHTOR</div>
            <div className="text-xs text-ink-smoke">Engineered at velocity. © {year}.</div>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-sm text-ink-mist">
          <Link href="#work" className="hover:text-cyan transition">Work</Link>
          <Link href="#services" className="hover:text-cyan transition">Services</Link>
          <Link href="#approach" className="hover:text-cyan transition">Approach</Link>
          <Link href="#contact" className="hover:text-cyan transition">Contact</Link>
          <a href="https://www.fiverr.com/velocigraphtor" target="_blank" rel="noopener noreferrer" className="hover:text-cyan transition">Fiverr</a>
        </nav>

        <div className="text-xs text-ink-smoke">
          Kolkata, India · Worldwide remote
        </div>
      </div>
    </footer>
  );
}
