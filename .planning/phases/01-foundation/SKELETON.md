# Walking Skeleton — Site Maxime Maret Carrelage

**Phase:** 1
**Generated:** 2026-05-27

## Capability Proven End-to-End

`npm run build` exits 0 and emits `out/index.html`; the exported page renders with background `#F2EDE5` (Terre token) and Instrument Serif, Geist, and Geist Mono fonts applied — confirming the full static-export pipeline and design system are wired.

## Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Next.js (latest stable) App Router, TypeScript | User-locked decision; enables static export and file-based routing for future phases |
| Build mode | `output: 'export'` (static HTML/CSS/JS to `out/`) | No server runtime; contact form POSTs client-side to Web3Forms |
| Styling | Plain global CSS ported from prototype `styles.css` | Avoids re-deriving tokens; preserves pixel-perfect fidelity; no Tailwind |
| Fonts | `next/font/google` self-hosted (Instrument Serif, Geist, Geist Mono) | No CDN dependency; Next.js handles subsetting, caching, and GDPR compliance |
| Images | `next/image` with `unoptimized: true` | Required by static export; explicit `width`/`height` to prevent CLS |
| Package manager | npm (`package-lock.json`) | User-locked; consistent with deployment expectations |
| Directory layout | App Router conventions at repo root (`app/`, `public/`) | Scaffold placed at repo root — `.planning/`, `docs/`, `design/` folders preserved |
| Deployment target | Static export (`out/`) — deployable to Vercel, Netlify, or any static host | Fits no-backend constraint |

## Stack Touched in Phase 1

- [x] Project scaffold (Next.js, TypeScript, ESLint, next.config.mjs)
- [x] Routing — single `app/page.tsx` placeholder route
- [ ] Database — N/A (static site, no DB)
- [x] UI — minimal `<main>` with design tokens and fonts applied (proof of pipeline)
- [x] Deployment — `npm run build` produces `out/index.html` (local static export verified)

## Out of Scope (Deferred to Later Slices)

- All section components: Nav, Hero, Services marquee, Gallery, Stats, Contact, Footer → Phase 2–3
- Interactivity: before/after slider, category tabs, contact form → Phase 3
- SEO metadata, JSON-LD, sitemap.xml, robots.txt, favicon → Phase 4
- Google Maps embed, WhatsApp link, Web3Forms delivery → Phase 3–4
- Legal/mentions légales page → Phase 4
- Real project photos (WebP/AVIF) → v2
- Mobile hamburger menu → v2

## Subsequent Slice Plan

Each later phase adds one vertical slice on top of this skeleton without altering its architectural decisions:

- Phase 2: All static above-the-fold sections (Nav, Hero, Strip, Services, Stats, Footer) rendered and pixel-correct at all breakpoints
- Phase 3: Interactive gallery (draggable before/after slider, category tabs, pagination) and working contact form (Web3Forms delivery)
- Phase 4: SEO/schema, legal page, maps embed, sitemap/robots, Lighthouse sanity pass
