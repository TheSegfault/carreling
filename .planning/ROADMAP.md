# Roadmap: Site Maxime Maret Carrelage

## Overview

Four coarse phases build a pixel-perfect static landing page from scaffold through polish. Phase 1 lays the Next.js foundation and design system. Phase 2 renders the above-the-fold sections (Nav, Hero, Strip, Services, Stats, Footer). Phase 3 adds the two interactive sections (Gallery + Contact). Phase 4 wires production concerns (SEO, schema, legal, maps/WhatsApp, sitemap, build verify).

A full UI-SPEC is already embedded in `docs/superpowers/specs/2026-05-26-site-maxime-carrelage-design.md` and `design/site-carrelage/project/styles.css` — phases skip fresh UI research and reference those directly.

## Phases

- [x] **Phase 1: Foundation** - Next.js scaffold, design tokens, fonts, shared primitives (completed 2026-05-27)
- [x] **Phase 2: Static Sections** - Nav, Hero, Services marquee + grid, Stats, Footer (completed 2026-05-27)
- [x] **Phase 3: Interactive Sections** - Gallery (slider + tabs + pagination) and Contact form (completed 2026-05-28)
- [x] **Phase 4: Production Wiring** - SEO/schema, legal page, maps/WhatsApp, sitemap/robots, build verification (completed 2026-05-28)

## Phase Details

### Phase 1: Foundation

**Goal**: The Next.js project exists, compiles, and renders a blank page with the full Terre design system (tokens, fonts, base CSS) applied correctly
**Mode:** mvp
**Depends on**: Nothing (first phase)
**Requirements**: BUILD-01
**Success Criteria** (what must be TRUE):

  1. `next build` produces `out/` with zero errors and `output: 'export'` active
  2. Page background is `#F2EDE5`, Instrument Serif renders for headings, Geist for body, Geist Mono for labels (visible in browser)
  3. CSS custom properties (`--accent`, `--ink`, `--bg`, etc.) resolve correctly in DevTools
  4. `next/image` with `unoptimized: true` accepts a placeholder image without error

**Plans**: 2 plans
Plans:
**Wave 1**

- [x] 01-01-PLAN.md — Scaffold Next.js at repo root, configure static export, wire fonts via next/font

**Wave 2** *(blocked on Wave 1 completion)*

- [x] 01-02-PLAN.md — Port styles.css to globals.css (Terre only), write page.tsx placeholder, verify build

**UI hint**: yes

### Phase 2: Static Sections

**Goal**: All non-interactive sections are visible and pixel-correct at desktop and responsive breakpoints — visitor can read every section of the page
**Mode:** mvp
**Depends on**: Phase 1
**Requirements**: NAV-01, NAV-02, NAV-03, NAV-04, HERO-01, HERO-02, HERO-03, SERV-01, SERV-02, SERV-03, STAT-01, FOOT-01
**Success Criteria** (what must be TRUE):

  1. Sticky nav shows mosaic logo, brand name, anchor links, and "Demander un devis" CTA at any scroll position; below 800px nav links are hidden, CTA remains
  2. Hero renders serif H1 with terracotta italic on "posé à la main", three meta figures, portrait photo, and two CTAs; collapses to single column at ≤900px
  3. Marquee scrolls the 6 services seamlessly in a 40 s loop with terracotta ✦ separators — no visible jump
  4. Services grid shows 6 numbered cards with SVG icons and hover background; reflows 3×2 → 2×3 → 1×6 at 900/600px
  5. Stats band shows four giant serif figures with terracotta suffixes; reflows to 2×2 at ≤800px; Footer renders with copyright and back-to-top link

**Plans**: 2 plans
Plans:
**Wave 1**

- [x] 02-01-PLAN.md — LogoMark + Nav + Hero (editorial) + Strip + hero-portrait.svg placeholder

**Wave 2** *(blocked on Wave 1 completion)*

- [x] 02-02-PLAN.md — Services + Stats + Footer + compose all into app/page.tsx

**UI hint**: yes

### Phase 3: Interactive Sections

**Goal**: Visitor can explore before/after project photos with the draggable slider and send a contact request — the two core interactive features work end-to-end
**Mode:** mvp
**Depends on**: Phase 2
**Requirements**: GAL-01, GAL-02, GAL-03, GAL-04, GAL-05, GAL-06, CONT-01, CONT-02, CONT-03, CONT-04, CONT-05, CONT-06, CONT-08
**Success Criteria** (what must be TRUE):

  1. Category tabs filter the gallery and reset to project 0; active tab is styled black/white
  2. Slider handle drags on mouse and touch, clip-path on the after-image tracks the handle (clamped 0–100%), 60 ms transition
  3. Project card shows number, serif title, location with pin, description, meta grid (Surface/Durée/Matière/Finition); prev/next arrows and pagination dots navigate between projects
  4. Submitting the form with empty required fields shows inline validation errors; a valid submission POSTs to Web3Forms and replaces the form with the terracotta success screen
  5. Contact section shows four info blocks and a WhatsApp click-to-chat link (`wa.me/41787387983`); form reflows to single column at ≤600px

**Plans**: 3 plans
Plans:
**Wave 1** *(parallel)*

- [x] 03-01-PLAN.md — lib/projects.ts + 10 SVG placeholders + Gallery.tsx (slider/tabs/pagination) + wire into page.tsx at #realisations
- [x] 03-02-PLAN.md — Contact.tsx (info blocks/WhatsApp/form/validation/Web3Forms/success) + .env.example + wire into page.tsx at #contact

**Wave 2** *(blocked on Wave 1 completion)*

- [x] 03-03-PLAN.md — Human UAT: visual + interaction verification in browser (slider drag, tab reset, form validation, success screen, responsive reflows)

**UI hint**: yes

### Phase 4: Production Wiring

**Goal**: The exported site is search-engine ready, legally compliant, and passes a clean build with Lighthouse sanity check
**Mode:** mvp
**Depends on**: Phase 3
**Requirements**: SEO-01, SEO-02, SEO-03, SEO-04, CONT-07, LEGAL-01, BUILD-02
**Success Criteria** (what must be TRUE):

  1. `<title>`, meta description, OpenGraph, and Twitter card metadata appear in page source with French copy targeting "carreleur Valais"
  2. `LocalBusiness` JSON-LD is present in `<head>` with correct name, address, phone, email, and areaServed
  3. `out/sitemap.xml` and `out/robots.txt` exist after export; favicon (mosaic logo) appears in browser tab
  4. `/mentions-legales` page renders full FR legal/RGPD content with business identity; Google Maps iframe shows atelier location in the contact section
  5. `next build` exits 0, no console errors in the exported site, Lighthouse SEO score ≥ 90

**Plans**: 3 plans
Plans:
**Wave 1** *(parallel)*

- [x] 04-01-PLAN.md — SEO metadata + JSON-LD in layout.tsx + favicon SVG + sitemap.ts + robots.ts + .env.example
- [x] 04-02-PLAN.md — /mentions-legales Server Component page (7 FR legal sections + Nav + Footer)

**Wave 2** *(blocked on Wave 1 completion)*

- [x] 04-03-PLAN.md — Google Maps iframe in Contact.tsx + final build smoke (out/ artifact verification + human UAT)

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 2/2 | Complete    | 2026-05-27 |
| 2. Static Sections | 2/2 | Complete    | 2026-05-27 |
| 3. Interactive Sections | 3/3 | Complete    | 2026-05-28 |
| 4. Production Wiring | 3/3 | Complete    | 2026-05-28 |
