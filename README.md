# Velocigraphtor — Portfolio Site

The public-facing portfolio for Velocigraphtor. Dark, fast, AI-native.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide

---

## What's inside

- **Hero** — full-screen with auto-playing brand intro video (`/public/video/intro.mp4`), animated headline, stats strip
- **Tech Marquee** — infinite scrolling tech stack chips
- **Projects** — 5 featured projects with 3D tilt cards (Medha, AISpire, Pestiary, IRCTC AskDisha, Operations Dashboard)
- **Services** — 6 cards across Engineering and Creative lanes
- **About** — five-person studio narrative + discipline list
- **Approach** — 4-phase engagement (Discover → Design → Build → Ship)
- **Testimonials** — anonymized by role/industry/region (see note below)
- **Contact** — discovery call CTA, email + Fiverr link

**Innovative touches:**
- Custom dual-layer cursor (dot + trailing ring)
- Magnetic buttons / links that pull toward cursor
- 3D tilt on project cards (mouse-position-tracked)
- Scroll-triggered reveals via framer-motion
- Animated cyan ping indicator showing availability
- Glass-morphism sticky nav
- Subtle grid background in hero + services
- Atmospheric blurred orbs in CTA section
- Cyan/gold accent system per project

---

## Local development

```bash
npm install
npm run dev
```

Visit http://localhost:3000

```bash
npm run build  # production build
npm run start  # serve production build
```

---

## Deploy to Vercel (one-click)

1. Push this directory to a new GitHub repo
2. Go to https://vercel.com/new
3. Import the repo — Vercel auto-detects Next.js
4. Click Deploy

That's it. Vercel builds and serves. Custom domain (e.g., `velocigraphtor.com`) configured under the project's Settings → Domains.

### Alternative deploy targets
- **Netlify** — works the same way; auto-detect Next.js
- **Cloudflare Pages** — set framework preset to Next.js
- **Self-hosted** — `npm run build && npm run start` behind a reverse proxy

---

## Editing content

| What to edit | File |
|---|---|
| Projects | `lib/projects.ts` |
| Testimonials | `lib/testimonials.ts` |
| Services | `components/Services.tsx` (SERVICES array) |
| Approach phases | `components/Approach.tsx` (PHASES array) |
| Tech marquee chips | `components/TechMarquee.tsx` (TECH array) |
| Hero copy | `components/Hero.tsx` |
| Brand colors / theme | `tailwind.config.ts` |
| Globals (fonts, scrollbar, etc.) | `app/globals.css` |
| Site metadata / OG tags | `app/layout.tsx` |

---

## Testimonials disclaimer (important)

The current testimonials are anonymized by role / industry / region. **None are fabricated with named individuals.** Fake named reviews are a regulatory risk (US FTC, UK CMA, EU consumer law).

Replace with real named testimonials as you collect them. To add:

```ts
// lib/testimonials.ts
{
  quote: "Their work...",
  role: "CEO",                          // change to real name once consented
  industry: "B2B SaaS",
  region: "San Francisco, USA",
  rating: 5,
  via: "Direct"
}
```

There's also a small footer note on the Testimonials section reading "Testimonials anonymized by role / industry / region pending named client consent. References available on request during discovery calls." Keep that line until you've upgraded to named attributions.

---

## Asset replacements

- **Intro video** — `/public/video/intro.mp4` (current: the cinematic v3 brand intro, 4.5MB). To swap, drop in a new MP4 at the same path.
- **Hero poster** (shown while video loads) — `/public/images/hero-poster.jpg`. Frame from the intro.
- **Project images** — `/public/images/{medha-thumb,aispire,pestiary,irctc,dashboard}.{jpg,png}`. Paths referenced in `lib/projects.ts`.
- **Logo** — `/public/icons/logo.png`. Not currently used in UI (the V monogram is rendered as a CSS-styled div) but available for export.

---

## Brand reference (Tailwind tokens)

| Token | Hex | Usage |
|---|---|---|
| `bg.DEFAULT` | `#0A0A0A` | Page background |
| `bg.char` | `#1A1A1A` | Card surfaces |
| `bg.graph` | `#2D2D2D` | Subtle surfaces, code chips |
| `ink.DEFAULT` | `#FFFFFF` | Primary text |
| `ink.mist` | `#A8A8A8` | Body text |
| `ink.smoke` | `#6E6E6E` | Quiet labels |
| `cyan.DEFAULT` | `#00D4FF` | Primary accent |
| `cyan.deep` | `#0091B3` | Cyan button hover |
| `gold.DEFAULT` | `#D4AF37` | Premium / featured accent |

Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (mono). All loaded from Google Fonts.

---

## Performance notes

- The intro video is 4.5MB, encoded with libx264 CRF 18. Modern Vercel edge serves it quickly.
- If you want to slim further: re-encode to H.265 (HEVC) or WebM with VP9 — knock to ~2MB but trade browser compatibility. Current MP4 plays on every modern browser.
- Images via `next/image` for AVIF/WebP automatic conversion.
- Custom cursor disabled on touch devices (no-op).

---

## Roadmap (light)

- [ ] Replace anonymized testimonials with named ones as references are gathered
- [ ] Add per-project case study pages at `/work/[slug]` (optional)
- [ ] Add a blog at `/blog` (optional, when there's content to publish)
- [ ] Add a contact form (currently mailto link — upgrade to Formspree / Resend when needed)
- [ ] Set up analytics (Plausible / Umami / GA4)
- [ ] Set up SEO sitemap + robots.txt (Next.js can generate via app/sitemap.ts)
