# Site Maxime Maret Carrelage

## What This Is

A one-page French marketing site (landing page) for **Maxime Maret Carrelage Sàrl**, an independent tiler (*carreleur*) based in Valais, Switzerland. It showcases his craftsmanship through an interactive before/after photo gallery and lets prospects request a quote (*devis*) via a contact form. It is a **pixel-perfect recreation** of an already-iterated, high-fidelity Claude Design prototype, rebuilt as a production Next.js static site.

## Core Value

A visitor sees Maxime's work convincingly through the before/after gallery and can request a devis in under a minute. If everything else fails, the gallery must impress and the contact path must work.

## Requirements

### Validated

- ✓ Production toolchain + Terre design system: Next.js 16 (static export) + TS + 3 next/font faces + full ported `globals.css` (854 lines, Terre-only); `npm run build` → `out/index.html` clean — Phase 1
- ✓ 6 static sections as Server Components (Nav, Hero éditorial, Strip marquee, Services, Stats, Footer) + LogoMark, composed in `page.tsx`, French copy verbatim from prototype — Phase 2 *(visual/responsive confirmation pending end-of-build browser pass)*
- ✓ Interactive Gallery (before/after slider mouse+touch, category tabs, project card + pagination, 5 demo projects with SVG placeholders) and Contact (form + validation + Web3Forms graceful-fallback delivery + success screen + WhatsApp link) as Client Components, wired into `page.tsx` — Phase 3 *(browser interactivity pending end-of-build visual pass)*

### Active

- [ ] Sticky navigation with mosaic logo, section anchors, and a "Demander un devis" CTA
- [ ] Editorial hero (serif headline, meta figures, portrait photo, two CTAs)
- [ ] Scrolling services marquee (CSS, seamless loop)
- [ ] Services grid (6 services, numbered, line-drawn icons, responsive 3×2→2×3→1×6)
- [ ] Before/after gallery with category tabs, draggable slider comparator (mouse+touch), and project card with pagination — *the main section*
- [ ] Stats / chiffres band (4 figures)
- [ ] Dark contact section: business info blocks + validated contact form with success screen
- [ ] Footer
- [ ] French SEO (title/meta/OG) + schema.org LocalBusiness + favicon from mosaic logo + sitemap/robots
- [ ] Contact form delivers email via client-side service (Web3Forms), static-export compatible
- [ ] Legal / RGPD page (`/mentions-legales`)
- [ ] Google Maps embed of the atelier + WhatsApp click-to-chat link
- [ ] Builds to static HTML (`next build` → `out/`) with zero errors, responsive at 900/800/600px

### Out of Scope

- **Real project photos** — placeholders for now; real WebP/AVIF photos swapped in later (client has none in the bundle yet)
- **Mobile hamburger menu** — prototype has none; nav simply hides links ≤800px
- **Alternate palettes / hero variant / before-after modes** (stone/slate, full-bleed, side/hover) — locked to Terre/Éditorial/Slider; recoverable from prototype source
- **CMS / blog / multi-page growth** — single landing page only
- **Captcha (Turnstile), Google Business Profile linkage** — deferred; honeypot suffices for v1

## Context

- **Design source:** Claude Design handoff bundle committed at `design/site-carrelage/`. Origin: gzipped tar from `https://api.anthropic.com/v1/design/h/1zzQ9JZmsWxQjaFNiqgq9w`. Authoritative fidelity references: `design/site-carrelage/project/styles.css` (all values) and `.../design_handoff_carrelage_landing/README.md` (handoff spec).
- **Approved brainstorming spec:** `docs/superpowers/specs/2026-05-26-site-maxime-carrelage-design.md` — the authoritative input for this project.
- The prototype medium is HTML/CSS/React (Babel-inline). It is a reference, **not** production code to copy structurally — recreate the *visual output* in Next.
- **Fidelity:** high (hifi) — final colors, typography, spacing, micro-interactions, form states are all specified. Recreate faithfully.
- **Language:** French only. **Market:** Valais, Switzerland.
- **Identity (verbatim):** Maxime Maret Carrelage Sàrl · Route de Corbaraye 1, 1966 La Place (Ayent), Valais · +41 78 738 79 83 · maretrenovation@gmail.com · zone: tout le Valais (Sion, Sierre, Martigny, Crans-Montana, Verbier).

## Constraints

- **Tech stack**: Next.js (App Router) with **static export** (`output: 'export'`), TypeScript — user decision.
- **Static export**: no server / no API routes at runtime → contact form must POST client-side to an external service (Web3Forms).
- **Styling**: port prototype `styles.css` to `app/globals.css` (design tokens + section rules); **no Tailwind** — avoids re-deriving values and fidelity drift.
- **Fonts**: `next/font` self-hosted — Instrument Serif, Geist, Geist Mono (Mono added; prototype omitted it).
- **Images**: `next/image` with `unoptimized: true` (required by static export); explicit dims to avoid CLS.
- **Presets locked**: Terre palette, Éditorial hero, Slider before/after; tweaks panel + unused variants dropped.
- **Language**: French only.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Next.js static export + TypeScript + App Router | User choice; static HTML out, no server to run, deploys anywhere | — Pending |
| Port prototype CSS verbatim (no Tailwind) | Faithful pixel-perfect recreation, zero value re-derivation | — Pending |
| Full production scope (SEO/schema/legal/maps/WhatsApp/form delivery) | User chose full checklist over visual-only | — Pending |
| Lock Terre / Éditorial / Slider; drop tweaks panel | User choice; clean production output | — Pending |
| Web3Forms for contact form | Only static-export-compatible option (client-side POST) | — Pending |
| Add Geist Mono | Prototype omitted it; README specifies it for eyebrows/labels/numbers | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-05-28 after Phase 3 (Interactive Sections) complete*
