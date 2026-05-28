# Requirements: Site Maxime Maret Carrelage

**Defined:** 2026-05-27
**Core Value:** A visitor sees Maxime's work convincingly through the before/after gallery and can request a devis in under a minute.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases. All are pixel-perfect recreations of the approved design (see `docs/superpowers/specs/2026-05-26-site-maxime-carrelage-design.md`).

### Navigation

- [x] **NAV-01**: Visitor sees a sticky top nav (76px, translucent blur background, bottom hairline) with the 4-square mosaic logo + brand name at any scroll position
- [x] **NAV-02**: Visitor can jump to Services / Réalisations / L'atelier via anchor links with CSS smooth scroll
- [x] **NAV-03**: Visitor can click the "Demander un devis" CTA in the nav to reach the contact section
- [x] **NAV-04**: Below 800px the nav hides section links and keeps only the CTA

### Hero

- [x] **HERO-01**: Visitor sees the editorial hero — serif headline with terracotta italic emphasis on "posé à la main" and a 4/5 portrait photo
- [x] **HERO-02**: Visitor sees three meta figures and two CTAs in the hero
- [x] **HERO-03**: Hero collapses to a single column below 900px

### Services

- [x] **SERV-01**: Visitor sees a seamless scrolling marquee (40s loop, CSS-only) listing the 6 services separated by a terracotta ✦
- [x] **SERV-02**: Visitor sees a services grid of 6 numbered cards (mono number, serif title, short description, line-drawn SVG icon) with a hover background state
- [x] **SERV-03**: Services grid reflows 3×2 → 2×3 (≤900px) → 1×6 (≤600px)

### Gallery (before/after — main section)

- [x] **GAL-01**: Visitor can filter projects by category via pill tabs, active tab styled black/white
- [x] **GAL-02**: Visitor can drag a centre handle (mouse + touch) to reveal before vs after via clip-path, value clamped 0–100%
- [x] **GAL-03**: Visitor sees a project card with number (NN / 05), serif title, location with pin icon, description, and a meta grid (Surface, Durée, Matière, Finition)
- [x] **GAL-04**: Visitor can move between projects via pagination dots and prev/next arrows
- [x] **GAL-05**: Changing category resets the displayed project to the first in the filtered list
- [x] **GAL-06**: Gallery stage collapses to a single column below 900px

### Stats

- [x] **STAT-01**: Visitor sees four giant serif stat figures with italic terracotta suffixes (180+ chantiers · 8 ans · 10 ans garantie · 48h devis); grid reflows to 2×2 below 800px

### Contact

- [x] **CONT-01**: Visitor sees the dark contact section with four info blocks (Téléphone, Email, Atelier, Zone)
- [x] **CONT-02**: Visitor can fill a contact form with Nom, Email, Téléphone (optional), Message (underline-only inputs, serif typed values)
- [x] **CONT-03**: Form validates client-side — Nom required, Email matches `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, Message required — showing inline errors
- [x] **CONT-04**: A successful submit replaces the form with the success screen (round terracotta check mark, serif title, short message)
- [x] **CONT-05**: Form delivers the submission by email via Web3Forms (client-side POST, static-export compatible) with a honeypot field for spam
- [x] **CONT-06**: Visitor can reach Maxime through a WhatsApp click-to-chat link (`wa.me/41787387983`)
- [x] **CONT-07**: Visitor sees a Google Maps embed of the atelier address in the contact section
- [x] **CONT-08**: Contact form reflows to a single column below 600px

### Footer

- [x] **FOOT-01**: Visitor sees the footer (black) with copyright and back-to-top / contact links

### SEO & Production

- [x] **SEO-01**: Page exposes French `<title>` + meta description + OpenGraph + Twitter card metadata
- [x] **SEO-02**: Page embeds schema.org `LocalBusiness` JSON-LD (name, address, phone, email, areaServed Valais)
- [x] **SEO-03**: Site emits `sitemap.xml` and `robots.txt` on export
- [x] **SEO-04**: Site has a favicon (and apple-touch-icon) derived from the mosaic logo

### Legal

- [x] **LEGAL-01**: Visitor can view a `/mentions-legales` page with French mentions légales + RGPD/privacy content carrying the business identity (template marked for legal review)

### Build

- [x] **BUILD-01**: `next build` produces a static export to `out/` with zero errors or warnings (`output: 'export'`, images unoptimized)
- [x] **BUILD-02**: The exported site runs with no server/runtime dependencies and passes a Lighthouse SEO/performance sanity check

## v2 Requirements

Deferred to a future release. Acknowledged, not in current roadmap.

### Content

- **CONT2-01**: Real optimized project photos (WebP/AVIF, lazy, explicit dims) replace placeholders
- **NAV2-01**: Mobile hamburger menu for section navigation

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Alternate palettes (Pierre/Mousse, Ardoise/Bleu) | Locked to Terre; recoverable from prototype source if ever needed |
| Full-bleed hero / side & hover before-after modes | Locked to Éditorial + Slider |
| Design-time tweaks panel + image-slot drag-drop | Prototype-only tooling, not production |
| CMS / blog / multi-page | Single landing page is the entire product |
| Turnstile captcha, Google Business Profile linkage | Honeypot suffices for v1; deferred |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| BUILD-01 | Phase 1 | Complete |
| NAV-01 | Phase 2 | Complete |
| NAV-02 | Phase 2 | Complete |
| NAV-03 | Phase 2 | Complete |
| NAV-04 | Phase 2 | Complete |
| HERO-01 | Phase 2 | Complete |
| HERO-02 | Phase 2 | Complete |
| HERO-03 | Phase 2 | Complete |
| SERV-01 | Phase 2 | Complete |
| SERV-02 | Phase 2 | Complete |
| SERV-03 | Phase 2 | Complete |
| STAT-01 | Phase 2 | Complete |
| FOOT-01 | Phase 2 | Complete |
| GAL-01 | Phase 3 | Complete |
| GAL-02 | Phase 3 | Complete |
| GAL-03 | Phase 3 | Complete |
| GAL-04 | Phase 3 | Complete |
| GAL-05 | Phase 3 | Complete |
| GAL-06 | Phase 3 | Complete |
| CONT-01 | Phase 3 | Complete |
| CONT-02 | Phase 3 | Complete |
| CONT-03 | Phase 3 | Complete |
| CONT-04 | Phase 3 | Complete |
| CONT-05 | Phase 3 | Complete |
| CONT-06 | Phase 3 | Complete |
| CONT-08 | Phase 3 | Complete |
| SEO-01 | Phase 4 | Complete |
| SEO-02 | Phase 4 | Complete |
| SEO-03 | Phase 4 | Complete |
| SEO-04 | Phase 4 | Complete |
| CONT-07 | Phase 4 | Complete |
| LEGAL-01 | Phase 4 | Complete |
| BUILD-02 | Phase 4 | Complete |

**Coverage:**
- v1 requirements: 30 total
- Mapped to phases: 30 ✓
- Unmapped: 0

---
*Requirements defined: 2026-05-27*
*Last updated: 2026-05-27 after roadmap creation*
