"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "About", href: "#about" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "glass border-b border-white/5 py-3" : "py-5"
        }`}
      >
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative grid h-9 w-9 place-items-center rounded-md bg-bg-char ring-1 ring-white/10 group-hover:ring-cyan/50 transition overflow-hidden">
              <Image
                src="/icons/logo-trim.png"
                alt="Velocigraphtor"
                width={28}
                height={28}
                className="object-contain transition group-hover:scale-110"
                priority
              />
              <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-cyan/0 via-cyan/0 to-cyan/10 opacity-0 group-hover:opacity-100 transition" />
            </div>
            <span className="hidden font-head text-sm font-bold tracking-[0.18em] text-ink sm:inline">
              VELOCIGRAPHTOR
            </span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-magnetic
                  className="relative text-sm font-medium text-ink-mist hover:text-ink transition group"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-cyan transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full bg-bg-char px-3 py-1.5 text-xs ring-1 ring-white/10 sm:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              <span className="text-ink-mist">Available for new work</span>
            </span>

            <MagneticButton as="a" href="#contact" className="hidden md:inline-block">
              <span className="inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-2.5 font-head text-sm font-bold text-bg ring-1 ring-cyan/40 hover:bg-cyan-deep transition">
                Discovery call →
              </span>
            </MagneticButton>

            <button
              aria-label="Menu"
              onClick={() => setMenuOpen((m) => !m)}
              className="rounded-md p-2 ring-1 ring-white/10 hover:bg-bg-char md:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 glass md:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <ul className="flex h-full flex-col items-center justify-center gap-8 text-2xl font-head font-bold">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setMenuOpen(false)} className="text-ink hover:text-cyan transition">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-cyan px-6 py-3 text-base text-bg"
                >
                  Discovery call →
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
