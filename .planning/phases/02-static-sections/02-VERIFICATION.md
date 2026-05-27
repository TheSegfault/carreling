---
phase: 02-static-sections
verified: 2026-05-27T18:30:00Z
status: human_needed
score: 13/13
overrides_applied: 0
re_verification: false
human_verification:
  - test: "Open out/index.html in a browser at desktop width (≥1200px). Scroll down through all sections."
    expected: "Nav is sticky and translucent at all scroll positions; Hero shows serif H1 with italic 'posé à la main' in terracotta, 3 meta figures, portrait placeholder, 2 CTAs; Strip marquee scrolls continuously; Services shows 6 cards in 3×2 grid with SVG icons; Stats shows 4 giant serif figures; Footer shows black background with copyright."
    why_human: "Pixel-correct rendering, backdrop-filter blur visibility, and CSS marquee motion cannot be verified programmatically."
  - test: "Resize browser from 1200px down through 900px, 800px, and 600px."
    expected: "At ≤800px: nav links (Services, Réalisations, L'atelier) hide, only CTA pill remains. At ≤900px: Hero collapses to single column. At ≤900px: Services grid reflows from 3×2 to 2×3. At ≤600px: Services reflows to 1×6. At ≤800px: Stats reflows to 2×2."
    why_human: "CSS media query breakpoint behavior requires a real browser viewport — cannot verify with static HTML analysis."
  - test: "Verify the marquee strip scrolls seamlessly (no jump/gap) and ✦ separators appear between service names in terracotta."
    expected: "Continuous 40s translateX(-50%) loop with terracotta ✦ separators appearing between each of the 12 spans (6 doubled items)."
    why_human: "CSS animation and ::after pseudo-element rendering require a live browser — the ✦ is injected by CSS pseudo-element and does not appear in static HTML."
---

# Phase 2: Static Sections — Verification Report

**Phase Goal:** All non-interactive sections (Nav, Hero éditorial, Strip marquee, Services, Stats, Footer) are visible and pixel-correct at desktop + responsive breakpoints; visitor can read every section.
**Verified:** 2026-05-27T18:30:00Z
**Status:** human_needed
**Re-verification:** No — initial verification

## Goal Achievement

### Observable Truths

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | Visitor sees sticky translucent nav with mosaic logo, brand name, anchor links, and terracotta CTA pill at any scroll position (NAV-01, NAV-03) | VERIFIED | `components/Nav.tsx` uses `className="nav"` (CSS: `position: sticky; z-index: 50; backdrop-filter: blur`); LogoMark imported and rendered; `nav-cta` pill with "Demander un devis" present in `out/index.html` |
| 2 | Below 800px nav section links are hidden; only the CTA pill remains (NAV-04) | VERIFIED | `globals.css` line 143: `.nav-links a:not(.nav-cta) { display: none; }` inside `@media (max-width: 800px)` block; Nav markup uses `.nav-links` with `.nav-cta` class on CTA anchor |
| 3 | Visitor can jump to Services / Réalisations / L'atelier via anchor links (NAV-02) | VERIFIED | `Nav.tsx` has `href="#services"`, `href="#realisations"`, `href="#chiffres"`; Services section has `id="services"`, Stats has `id="chiffres"` confirmed in `out/index.html` |
| 4 | Visitor sees editorial Hero with serif H1 containing italic "posé à la main", 3 meta figures, portrait placeholder, and 2 CTAs (HERO-01, HERO-02) | VERIFIED | `Hero.tsx` has `<em>posé à la main,</em>` in H1; 3 meta divs (180+, Tout le Valais, Gratuit · 48h); `hero-photo` with `img src="/images/hero-portrait.svg"`; `btn-primary` + `btn-ghost` CTAs — all confirmed in `out/index.html` |
| 5 | Hero collapses to single column at ≤900px (HERO-03) | VERIFIED | `globals.css` line 161: `.hero-grid { grid-template-columns: 1fr; gap: 40px; }` inside `@media (max-width: 900px)` |
| 6 | CSS marquee (40s loop) scrolls 6 services with terracotta ✦ separators, no visible jump (SERV-01) | VERIFIED | `Strip.tsx` renders `.strip-track` with 12 spans (6 doubled, confirmed in `out/index.html`); `globals.css` has `animation: scroll 40s linear infinite`; `@keyframes scroll` goes `translateX(0)` → `translateX(-50%)`; `.strip-track span::after { content: "✦"; color: var(--accent) }` — visual verification human-required |
| 7 | Visitor sees 6 numbered service cards in 3×2 grid with mono numbers, serif titles, descriptions, and line-drawn SVG icons; hover background (SERV-02) | VERIFIED | `Services.tsx` has SERVICES array with 6 items (01–06); `svc-grid`, `svc-item`, `svc-icon`, `svc-num`, `svc-name`, `svc-desc` classes; 6 `svc-item` and 6 `svc-icon` in `out/index.html`; hover state in globals.css `.svc-item:hover` |
| 8 | Services grid reflows 3×2 → 2×3 at ≤900px → 1×6 at ≤600px (SERV-03) | VERIFIED | `globals.css` line 346: `@media (max-width: 900px) { .svc-grid { grid-template-columns: repeat(2, 1fr); } }` and line 347: `@media (max-width: 600px) { .svc-grid { grid-template-columns: 1fr; } }` |
| 9 | Visitor sees 4 giant serif stat figures with terracotta italic suffixes; grid reflows to 2×2 at ≤800px (STAT-01) | VERIFIED | `Stats.tsx` has 4 `.stat` blocks with `<em>` suffixes (+, ans, ans, h); `stats-grid` class; `globals.css` line 627: `@media (max-width: 800px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }`; 4 `stat-num` in `out/index.html` |
| 10 | Visitor sees black footer with copyright and back-to-top link (FOOT-01) | VERIFIED | `Footer.tsx` uses `className="footer"` (CSS: `background: var(--ink)`); `footer-inner` with copyright + links to `#contact` and `#top`; confirmed in `out/index.html` |
| 11 | Full page renders Nav → Hero → Strip → Services → Stats → Footer with no TS errors (BUILD-01) | VERIFIED | `app/page.tsx` imports and renders all 6 components in correct order with Phase-3 gap comments; `npm run build` exits 0, TypeScript clean, `out/index.html` present (24.9 KB, modified 2026-05-27) |
| 12 | All 7 components are React Server Components (no 'use client') | VERIFIED | `grep -rL "use client" components/*.tsx` returns all 7 files — confirmed none have the directive |
| 13 | public/images/hero-portrait.svg exists, valid SVG, 4/5 proportions, under 1 KB | VERIFIED | File exists at 426 bytes; `viewBox="0 0 400 500"` (4/5); `#DCD2C1` background, terracotta circle + ellipse, "MAXIME" label |

**Score:** 13/13 truths verified

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `components/LogoMark.tsx` | 4-rect SVG mosaic, Server Component | VERIFIED | 17 lines; 4 rects with correct fills (#B8553A, #6B5F52, #5A6450, #1F1A15), `rotate(45)` transform, no 'use client' |
| `components/Nav.tsx` | Sticky header with LogoMark, brand, links, CTA | VERIFIED | Imports LogoMark; all class names (.nav, .nav-inner, .brand, .nav-links, .nav-cta); correct French copy; &apos; escaping for L'atelier |
| `components/Hero.tsx` | Editorial hero — hero-grid, H1, meta, photo, CTAs | VERIFIED | 57 lines; editorial variant only; `posé à la main` in `<em>`; plain `<img>` for SVG; 3 meta figures; btn-primary + btn-ghost |
| `components/Strip.tsx` | Marquee strip with doubled items | VERIFIED | 6 items doubled to 12; `.strip-track` class; no inline animation (wired via CSS) |
| `components/Services.tsx` | 6-card svc-grid, SVG icons, section-head | VERIFIED | SERVICES array outside component; 6 items with inline SVG icons; `id="services"`; `.svc-grid` |
| `components/Stats.tsx` | 4-figure stats-grid with italic em suffixes | VERIFIED | 4 `.stat` blocks; `<em>` on all suffixes; `id="chiffres"`; &apos; escaping on JSX text |
| `components/Footer.tsx` | Black footer with footer-inner, copyright, links | VERIFIED | `.footer > .container > .footer-inner`; copyright with `new Date().getFullYear()`; Contact + back-to-top links |
| `app/page.tsx` | Page composition Nav + Hero + Strip + Services + Stats + Footer | VERIFIED | All 6 imports via @/ alias; correct render order; 2 Phase-3 gap comments |
| `public/images/hero-portrait.svg` | Valid SVG placeholder, 4/5 ratio, <1 KB | VERIFIED | 426 bytes; viewBox 0 0 400 500; all expected shapes present |

### Key Link Verification

| From | To | Via | Status | Details |
|------|----|-----|--------|---------|
| `components/Nav.tsx` | `components/LogoMark.tsx` | `import LogoMark` | VERIFIED | Line 1: `import LogoMark from "./LogoMark"` + `<LogoMark />` rendered in brand-mark |
| `components/Hero.tsx` | `public/images/hero-portrait.svg` | `<img src="/images/hero-portrait.svg">` | VERIFIED | Line 34: `src="/images/hero-portrait.svg"` in hero-photo div |
| `components/Strip.tsx` | `app/globals.css @keyframes scroll` | `className="strip-track"` | VERIFIED | Strip renders `className="strip-track"`; CSS has `animation: scroll 40s linear infinite`; `@keyframes scroll` translateX(-50%) |
| `app/page.tsx` | `components/Services.tsx` | `import Services` | VERIFIED | Line 4: `import Services from '@/components/Services'`; `<Services />` rendered |
| `app/page.tsx` | `components/Footer.tsx` | `import Footer` | VERIFIED | Line 6: `import Footer from '@/components/Footer'`; `<Footer />` rendered |
| `components/Services.tsx` | `app/globals.css .svc-grid` | `className="svc-grid"` | VERIFIED | Line 76: `className="svc-grid"`; CSS defines `.svc-grid { grid-template-columns: repeat(3, 1fr) }` with responsive overrides |

### Data-Flow Trace (Level 4)

Static-only phase. All components render build-time static copy — no dynamic data sources, no API calls, no state. Footer uses `new Date().getFullYear()` evaluated at build time. Level 4 not applicable.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| Build exits 0, TypeScript clean | `npm run build` | "Compiled successfully", "Finished TypeScript", 4/4 static pages generated | PASS |
| Hero H1 copy in static output | `grep -c 'posé à la main' out/index.html` | 1 | PASS |
| Services section in output | `grep -c 'Salle de bain' out/index.html` | 1 | PASS |
| All 6 service cards rendered | python3 count `svc-item` in output | 6 | PASS |
| All 6 svc-icon rendered | python3 count `svc-icon` in output | 6 | PASS |
| Strip has 12 spans (6 doubled) | python3 count spans in strip-track | 12 | PASS |
| 4 stat figures rendered | python3 count `stat-num` in output | 4 | PASS |
| "Demander un devis" CTA present | `grep -c 'Demander un devis' out/index.html` | 1 | PASS |
| Footer in output | `grep -c 'Maxime Maret Carrelage' out/index.html` | 1 | PASS |

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|------------|-------------|--------|----------|
| NAV-01 | 02-01 | Sticky nav with mosaic logo + brand name | SATISFIED | Nav.tsx: .nav (sticky CSS), LogoMark imported, brand-name/brand-sub, rendered in output |
| NAV-02 | 02-01 | Anchor links to Services / Réalisations / L'atelier | SATISFIED | href="#services", "#realisations", "#chiffres" in Nav.tsx; id="services" on Services, id="chiffres" on Stats |
| NAV-03 | 02-01 | "Demander un devis" CTA reaches contact section | SATISFIED | nav-cta href="#contact" in Nav.tsx; footer also has href="#contact" |
| NAV-04 | 02-01 | Below 800px: section links hidden, CTA kept | SATISFIED | globals.css: `.nav-links a:not(.nav-cta) { display: none }` at max-width: 800px |
| HERO-01 | 02-01 | Editorial hero with serif H1, terracotta italic, 4/5 portrait | SATISFIED | Hero.tsx: `<em>posé à la main,</em>` in H1, hero-photo with img pointing to /images/hero-portrait.svg |
| HERO-02 | 02-01 | Three meta figures and two CTAs in hero | SATISFIED | Hero.tsx: 3 meta divs (180+, Tout le Valais, Gratuit · 48h), btn-primary + btn-ghost |
| HERO-03 | 02-01 | Hero single-column below 900px | SATISFIED | globals.css: `.hero-grid { grid-template-columns: 1fr }` at max-width: 900px |
| SERV-01 | 02-01 | CSS-only marquee 40s loop, ✦ separators | SATISFIED | Strip.tsx: 12 spans, strip-track class; CSS: 40s animation + ::after content "✦" in terracotta |
| SERV-02 | 02-02 | 6 numbered service cards with SVG icons, hover state | SATISFIED | Services.tsx: 6 SERVICES with inline SVG icons, svc-grid, svc-item:hover in CSS |
| SERV-03 | 02-02 | Services grid reflows 3×2 → 2×3 → 1×6 | SATISFIED | globals.css: repeat(2,1fr) at 900px, 1fr at 600px |
| STAT-01 | 02-02 | 4 serif stat figures with italic terracotta suffixes, 2×2 at ≤800px | SATISFIED | Stats.tsx: 4 stat blocks with `<em>` suffixes; globals.css: repeat(2,1fr) at max-width: 800px |
| FOOT-01 | 02-02 | Black footer with copyright and links | SATISFIED | Footer.tsx: .footer (--ink background), footer-inner, copyright, Contact + back-to-top links |

### Anti-Patterns Found

No TODO/FIXME/HACK/placeholder strings found in any component or page.tsx. The hero-portrait.svg is an intentional placeholder (tracked in design brief as swap target for real photograph — not a code stub).

### Human Verification Required

#### 1. Full Desktop Visual Inspection

**Test:** Open `out/index.html` in a browser at desktop width (≥1200px) and scroll through all sections.
**Expected:** Nav is sticky with visible translucent blur at all scroll positions; Hero displays serif H1 with "posé à la main" in terracotta italic, portrait placeholder in 4/5 frame, 3 meta figures in a flex row, two CTA buttons; Strip shows continuous marquee motion; Services shows 3×2 grid with card borders and SVG icons; Stats shows 4 large serif numbers; Footer has black background.
**Why human:** Backdrop-filter blur, terracotta colour (#B8553A) appearance, serif font rendering (Instrument Serif), and overall pixel-correctness require visual confirmation in a real browser.

#### 2. Responsive Breakpoint Walk-Through

**Test:** Resize browser window from 1200px downward through 900px, 800px, and 600px while viewing the page.
**Expected:** ≤800px: nav section links disappear, CTA pill stays visible. ≤900px: Hero stack becomes single column. ≤900px → ≤600px: Services grid transitions 3×2 → 2×3 → 1×6. ≤800px: Stats grid becomes 2×2.
**Why human:** CSS media query visual reflow cannot be verified without a real browser viewport resize.

#### 3. Marquee Animation and ✦ Separator Appearance

**Test:** Watch the Strip marquee for 5–10 seconds at desktop width.
**Expected:** Smooth continuous 40s scroll left; terracotta ✦ symbols appear between each service name; no visible seam or jump when the animation loops.
**Why human:** CSS animation (`animation: scroll 40s linear infinite`) and `::after` pseudo-element content are runtime browser behaviors — the ✦ is absent from static HTML by design and only rendered via CSS pseudo-element.

---

*Verified: 2026-05-27T18:30:00Z*
*Verifier: Claude (gsd-verifier)*
