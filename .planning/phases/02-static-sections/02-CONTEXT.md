# Phase 2: Static Sections - Context

**Gathered:** 2026-05-27
**Status:** Ready for planning
**Source:** Approved spec + Phase 1 foundation (authored directly — decisions pre-locked)

<domain>
## Phase Boundary

Build the **6 non-interactive sections** as React Server Components that consume the CSS already ported into `app/globals.css` (Phase 1). Compose them in `app/page.tsx` (replacing the placeholder). After this phase a visitor can read the whole page top-to-bottom (minus the interactive gallery + contact form, which are Phase 3).

**Sections (this phase):** Nav (sticky) · Hero (Éditorial) · Strip (marquee) · Services (grid) · Stats · Footer. Plus a `LogoMark` component (the 4-square mosaic) used by Nav + Footer.

**Page composition order (full page, for reference):** Nav → Hero → Strip → Services → **[Gallery — Phase 3]** → Stats → **[Contact — Phase 3]** → Footer. In THIS phase, `page.tsx` renders Nav, Hero, Strip, Services, Stats, Footer; Phase 3 inserts Gallery (after Services) and Contact (before Footer).

**Covers reqs:** NAV-01..04, HERO-01..03, SERV-01..03, STAT-01, FOOT-01.

**Deferred (NOT this phase):** Gallery + its slider/tabs (Phase 3), Contact section + form (Phase 3), SEO/schema/legal/maps/sitemap/favicon (Phase 4). Do not build those here.
</domain>

<decisions>
## Implementation Decisions (LOCKED)

### Components — all Server Components (no `'use client'`)
- Create `components/LogoMark.tsx`, `components/Nav.tsx`, `components/Hero.tsx`, `components/Strip.tsx`, `components/Services.tsx`, `components/Stats.tsx`, `components/Footer.tsx`.
- Replace `app/page.tsx` placeholder with composition of: `<Nav/> <Hero/> <Strip/> <Services/> <Stats/> <Footer/>` (Gallery + Contact added in Phase 3).
- **No client JS this phase.** Smooth scroll = CSS (`scroll-behavior` already in globals.css). Marquee = CSS `@keyframes scroll` (already in globals.css). Nav links are plain `<a href="#services">` etc.

### Faithful markup — match the prototype exactly
- **`design/site-carrelage/project/components/sections.jsx` is the authoritative source** for markup structure, class names, SVG icons, and ALL French copy. Replicate it as JSX/TSX. Use the SAME class names already present in `globals.css` (`.nav`, `.nav-inner`, `.brand`, `.nav-links`, `.nav-cta`, `.hero`, `.hero-*`, `.strip`, `.strip-track`, `.services`, `.svc-*`, `.stats`, `.stat-*`, `.footer`, `.footer-*`, `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-arrow`, `.eyebrow`, `.serif`, `.container`).
- **Hero = Éditorial variant ONLY.** Ignore the `full-bleed` variant entirely (locked decision). Render the editorial layout: serif H1 with terracotta *italic* on "posé à la main", 3 meta figures, portrait photo (right), copy + 2 CTAs.
- Copy/content must be VERBATIM from sections.jsx: the H1, the 6 services (01 Salle de bain · 02 Cuisine & crédence · 03 Sols intérieurs · 04 Terrasse & extérieur · 05 Mosaïque & décor · 06 Rénovation complète), the 4 stats (180+ chantiers · 8 ans · 10 ans garantie · 48h devis), nav links (Services · Réalisations · L'atelier · Demander un devis), footer copyright. Keep the terracotta `✦` marquee separators and the line-drawn SVG service icons exactly.
- Anchor targets: nav links point to `#services`, `#realisations` (gallery, Phase 3), `#contact` (Phase 3). It's fine for `#realisations`/`#contact` to not resolve yet — Phase 3 adds those section ids.

### Images / placeholders (no real photos yet)
- The prototype's photo placeholders (`<image-slot>`, `.photo-tile`) were stripped in Phase 1. For the **hero portrait** (HERO-01) use a swappable placeholder: a committed lightweight SVG at `public/images/hero-portrait.svg` (4/5 portrait, warm Terre-tone gradient + subtle "Maxime" label) rendered via a plain `<img src="/images/hero-portrait.svg" width=… height=…>` inside the hero photo slot (explicit dims to avoid CLS). Plain `<img>` (not `next/image`) for SVG placeholders — `next/image` is reserved for real raster photos added later (v2). Keep the prototype's hero-photo container class so the swap is trivial.
- The mosaic LogoMark is inline SVG/divs (4 tilted squares `#B8553A`,`#6B5F52`,`#5A6450`,`#1F1A15`) — copy from sections.jsx, no image file.

### Build discipline
- After building sections, `npm run build` must still exit 0 and emit `out/index.html` (no regression of BUILD-01). Fix any TS/ESLint errors properly (no ignore flags, no `@ts-ignore`). React 19 / Next 16.
- ESLint note: escape apostrophes in French copy in JSX text (e.g. `L&apos;atelier`) or use curly-string expressions to satisfy `react/no-unescaped-entities`.
</decisions>

<canonical_refs>
## Canonical References — MUST read before planning/implementing
- `design/site-carrelage/project/components/sections.jsx` — **authoritative markup + copy + SVG icons** for Nav, Hero (editorial), Strip, Services, Stats, LogoMark, Footer.
- `app/globals.css` — the section CSS classes already available (do not add new styling unless a class is missing; if missing, port it from `design/site-carrelage/project/styles.css`).
- `design/site-carrelage/project/styles.css` — fallback for any class detail.
- `design/site-carrelage/project/design_handoff_carrelage_landing/README.md` — section spec (§Sections, §Typographie, §Responsive breakpoints).
- `app/layout.tsx` — fonts already wired (--font-display/sans/mono). `app/page.tsx` — current placeholder to replace.
- `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md` (NAV/HERO/SERV/STAT/FOOT reqs).
</canonical_refs>

<specifics>
## Specific Ideas
- Suggested plan split (coarse, ≤3 plans): **Plan 1** = LogoMark + Nav + Hero + Strip + hero-portrait placeholder asset; **Plan 2** = Services + Stats + Footer + compose all into `app/page.tsx`. (Planner may merge into fewer if clean.)
- Each component file: default-exported function, typed, no props needed (static content) except maybe LogoMark (size prop optional).
- Verify responsive by checking the `@media` rules already in globals.css are exercised by the markup's class names (no new breakpoints needed).
- Smoke: `npm run build` exits 0; `out/index.html` contains the H1 text and the 6 service names.
</specifics>

<deferred>
## Deferred Ideas
- Gallery (`#realisations`) + slider/tabs/pagination → Phase 3 (client component).
- Contact (`#contact`) + form + Maps + WhatsApp → Phases 3–4.
- SEO metadata, schema.org, favicon, legal, sitemap → Phase 4.
- Real photos (replace SVG placeholders, switch to next/image) → v2.
</deferred>

---

*Phase: 02-static-sections*
*Context authored: 2026-05-27 from approved spec + Phase 1 foundation*
