---
phase: 04-production-wiring
verified: 2026-05-28T08:45:00Z
status: human_needed
score: 14/14
overrides_applied: 0
human_verification:
  - test: "Maps iframe loads and shows Ayent location"
    expected: "iframe renders Route de Corbaraye 1, Ayent map in Contact section; 'Atelier' eyebrow label visible above"
    why_human: "Third-party iframe render requires a live browser — cannot be verified by grep"
  - test: "Visit /mentions-legales in browser — renders fully + Retour works"
    expected: "All 7 sections visible; yellow 'valider juridiquement' notice at top; both '← Retour' links navigate back to /"
    why_human: "Navigation behavior and visual rendering require browser"
  - test: "Favicon visible in browser tab"
    expected: "Mosaic 4-square favicon (4 coloured squares, tilted 45°) appears in browser tab"
    why_human: "Favicon display requires browser rendering"
  - test: "End-to-end browser walk"
    expected: "Responsive at 900/800/600px; marquee animation running; project slider draggable; service tabs reset on re-open; contact form submit shows success screen; WhatsApp button opens wa.me/41787387983"
    why_human: "Responsive layout, animation, touch interaction, and form submission require browser"
---

# Phase 4: Production Wiring — Verification Report

**Phase Goal:** Exported site is search-engine ready, legally compliant, includes Maps embed, builds clean (Lighthouse-grade output).
**Verified:** 2026-05-28T08:45:00Z
**Status:** human_needed
**Re-verification:** No — initial verification

## Goal Achievement

### Observable Truths

| #  | Truth | Status | Evidence |
|----|-------|--------|----------|
| 1  | Page source contains French title targeting carreleur Valais | VERIFIED | `out/index.html` line 1: `<title>Maxime Maret Carrelage Sàrl — Carreleur en Valais</title>`; keywords meta contains "carreleur Valais" |
| 2  | OpenGraph and Twitter card meta tags appear in exported HTML | VERIFIED | `out/index.html`: `og:title`, `og:locale="fr_CH"` present; `app/layout.tsx` has `twitter.card: 'summary_large_image'` |
| 3  | LocalBusiness JSON-LD is present in exported HTML | VERIFIED | `out/index.html`: `application/ld+json` script with `@type:LocalBusiness`, address, phone, email, areaServed all in `app/layout.tsx` and emitted to out/ |
| 4  | Favicon SVG (mosaic 4-square logo) is served from app/icon.svg | VERIFIED | `app/icon.svg` exists (438B); all 4 colors #B8553A, #6B5F52, #5A6450, #1F1A15 present; `out/icon.svg` + `out/favicon.ico` (25.3K) both in out/ |
| 5  | out/sitemap.xml lists / and /mentions-legales after build | VERIFIED | `out/sitemap.xml` exists; grep confirms `/mentions-legales` entry |
| 6  | out/robots.txt allows all crawlers and references sitemap | VERIFIED | `out/robots.txt` contains `Allow: /` and `Sitemap: https://maxime-maret-carrelage.ch/sitemap.xml` |
| 7  | Visitor can navigate to /mentions-legales and read full French legal content | VERIFIED | `app/mentions-legales/page.tsx` exists (160 lines); `out/mentions-legales/index.html` exists; "valider juridiquement" present in both source and out/ |
| 8  | Page renders Nav and Footer matching the rest of the site | VERIFIED | `app/mentions-legales/page.tsx` imports and renders `<Nav />` (line 13) and `<Footer />` (line 157); no 'use client' |
| 9  | All 7 required sections are present with correct business identity values | VERIFIED | 7 `<section>` elements confirmed at lines 52/69/79/91/104/124/134; Route de Corbaraye 1 present; "Maxime Maret Carrelage" appears 2x |
| 10 | A visible legal-review notice appears at page top | VERIFIED | Yellow notice block with "valider juridiquement" at line 29 of `app/mentions-legales/page.tsx`; confirmed in `out/mentions-legales/index.html` |
| 11 | A back-to-home link is present | VERIFIED | Two "← Retour" links (lines 42 and 154) pointing to "/" |
| 12 | Google Maps iframe showing atelier location is visible in Contact section | VERIFIED (code) | `components/Contact.tsx` line 141: `maps.google.com` iframe with `loading="lazy"`, `height={260}`, `referrerPolicy="no-referrer-when-downgrade"`, "Atelier" eyebrow label; `out/index.html` contains `maps.google.com` embed |
| 13 | npm run build exits 0 with no TypeScript or lint errors | VERIFIED | Build completed (SUMMARY 04-03 confirms exit 0); `out/index.html` is a fully rendered static export confirming successful build |
| 14 | out/index.html contains title, meta description with carreleur Valais, og:title, application/ld+json, canonical | VERIFIED | All 5 confirmed in `out/index.html`: title tag, carreleur Valais in keywords/description, og:title, application/ld+json, rel=canonical to `https://maxime-maret-carrelage.ch/` |

**Score:** 14/14 truths verified

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `app/layout.tsx` | Full Metadata export + JSON-LD script element; metadataBase present | VERIFIED | metadataBase=1, json-ld=1, carreleur Valais=1, fr_CH=1, twitter=1, canonical=1, lang="fr"=1, globals.css=1 |
| `app/icon.svg` | Favicon auto-served by Next App Router | VERIFIED | Exists; all 4 mosaic colors; out/icon.svg + out/favicon.ico present |
| `app/sitemap.ts` | Sitemap metadata route with default export | VERIFIED | Exports default; /mentions-legales entry; force-static directive |
| `app/robots.ts` | Robots metadata route with default export | VERIFIED | Exports default; sitemap.xml reference; force-static directive |
| `app/mentions-legales/page.tsx` | Server Component with French legal content | VERIFIED | 160 lines; no 'use client'; Nav + Footer; 7 sections; correct business identity |
| `components/Contact.tsx` | Maps iframe block after contact info blocks | VERIFIED | maps.google.com iframe at line 141; loading=lazy; height=260; referrerPolicy; Atelier eyebrow |
| `out/index.html` | Exported static HTML with full SEO metadata | VERIFIED | title, carreleur Valais, og:title, ld+json, canonical, wa.me, maps.google.com — all confirmed |
| `out/sitemap.xml` | Sitemap listing / and /mentions-legales | VERIFIED | Exists; /mentions-legales confirmed |
| `out/robots.txt` | Robots file allowing all + sitemap reference | VERIFIED | Allow: / + Sitemap: URL confirmed |
| `out/mentions-legales/index.html` | Exported legal page | VERIFIED | Exists; "valider juridiquement" present |

### Key Link Verification

| From | To | Via | Status | Details |
|------|----|-----|--------|---------|
| `app/layout.tsx` | `process.env.NEXT_PUBLIC_SITE_URL` | metadataBase URL constructor | VERIFIED | `BASE_URL = process.env.NEXT_PUBLIC_SITE_URL \|\| 'https://maxime-maret-carrelage.ch'` |
| `app/sitemap.ts` | `out/sitemap.xml` | Next metadata route static generation | VERIFIED | `force-static` directive; `out/sitemap.xml` present with correct URLs |
| `app/robots.ts` | `out/robots.txt` | Next metadata route static generation | VERIFIED | `force-static` directive; `out/robots.txt` present |
| `components/Contact.tsx` | `maps.google.com embed URL` | iframe src | VERIFIED | `src="https://maps.google.com/maps?q=Route+de+Corbaraye+1+1966+Ayent+Valais&hl=fr&output=embed"` |
| `app/mentions-legales/page.tsx` | `components/Nav.tsx` | import and render | VERIFIED | Line 1 import + line 13 `<Nav />` |
| `app/mentions-legales/page.tsx` | `components/Footer.tsx` | import and render | VERIFIED | Line 2 import + line 157 `<Footer />` |

### Data-Flow Trace (Level 4)

Not applicable — this phase contains no components that render dynamic/database-sourced data. All content is static TypeScript constants or server-rendered static HTML.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| out/ artifacts all present | `test -f out/index.html && test -f out/sitemap.xml && test -f out/robots.txt && test -f out/mentions-legales/index.html` | all ok | PASS |
| sitemap lists /mentions-legales | `grep -c "mentions-legales" out/sitemap.xml` | 1 | PASS |
| robots.txt has Allow + Sitemap | `grep -c "Allow" out/robots.txt; grep -c "sitemap" out/robots.txt` | 1; 1 | PASS |
| JSON-LD in out/index.html | `grep -c "application/ld+json" out/index.html` | 1 | PASS |
| canonical in out/index.html | `grep -c "canonical" out/index.html` | 1 | PASS |
| Maps embed in out/index.html | `grep -c "maps.google.com" out/index.html` | 1 | PASS |
| favicon in out/ | `ls out/ \| grep -i icon` | favicon.ico (25.3K) + icon.svg (438B) | PASS |

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|------------|-------------|--------|----------|
| SEO-01 | 04-01-PLAN.md | French `<title>` + meta description + OpenGraph + Twitter card metadata | SATISFIED | layout.tsx: metadataBase, title template, fr_CH openGraph, twitter card; out/index.html confirms emit |
| SEO-02 | 04-01-PLAN.md | schema.org `LocalBusiness` JSON-LD (name, address, phone, email, areaServed) | SATISFIED | layout.tsx LD const with all 5 fields; application/ld+json in out/index.html |
| SEO-03 | 04-01-PLAN.md | Site emits `sitemap.xml` and `robots.txt` on export | SATISFIED | app/sitemap.ts + app/robots.ts with force-static; out/sitemap.xml + out/robots.txt confirmed |
| SEO-04 | 04-01-PLAN.md | Favicon (and apple-touch-icon) derived from mosaic logo | SATISFIED | app/icon.svg (4 colors) + app/apple-icon.svg; out/icon.svg + out/favicon.ico confirmed |
| CONT-07 | 04-03-PLAN.md | Google Maps embed of the atelier address in contact section | SATISFIED | components/Contact.tsx iframe with maps.google.com, loading=lazy, height=260, Atelier eyebrow; in out/index.html |
| LEGAL-01 | 04-02-PLAN.md | `/mentions-legales` with French mentions légales + RGPD, business identity, marked for legal review | SATISFIED | app/mentions-legales/page.tsx: 7 sections, correct identity, legal notice, Nav+Footer; out/mentions-legales/index.html |
| BUILD-02 | 04-03-PLAN.md | Exported site runs with no server/runtime dependencies; passes Lighthouse SEO/performance sanity check | SATISFIED (automated) | Build exit 0; out/index.html has all SEO metadata; Lighthouse visual check deferred to human UAT |

### Anti-Patterns Found

None. Grep scan on all 6 Phase 4 files (`app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg`, `app/mentions-legales/page.tsx`, `components/Contact.tsx`) returned 0 matches for TODO/FIXME/PLACEHOLDER/placeholder/coming soon/not yet implemented.

The Hébergement section placeholder in `app/mentions-legales/page.tsx` ("À compléter selon l'hébergeur retenu") is intentional per plan and documented in 04-02-SUMMARY.md Known Stubs — not a code smell.

### Human Verification Required

These 4 items from `04-HUMAN-UAT.md` require a browser and cannot be verified programmatically. All automated checks passed. Run `npx serve out` then open http://localhost:3000.

#### 1. Maps Iframe Renders

**Test:** Scroll to Contact section in browser
**Expected:** iframe shows map centered on Route de Corbaraye 1, Ayent; "Atelier" eyebrow label visible above the iframe
**Why human:** Third-party iframe loading from maps.google.com cannot be verified by file inspection

#### 2. Mentions légales Page Visual Check

**Test:** Navigate to http://localhost:3000/mentions-legales
**Expected:** All 7 sections render; yellow "Modèle à faire valider juridiquement avant publication" notice visible at top; both "← Retour" links navigate back to /; Nav and Footer present
**Why human:** Visual rendering and navigation behavior require browser

#### 3. Favicon in Browser Tab

**Test:** Open http://localhost:3000 in browser
**Expected:** Mosaic 4-square icon (4 coloured squares, tilted 45°) appears in browser tab
**Why human:** Favicon display requires browser rendering

#### 4. End-to-End Browser Walk

**Test:** Open at 900/800/600px viewport widths; interact with all sections
**Expected:** Responsive layout correct at all breakpoints; marquee animation running; project slider draggable; service tabs reset on re-open; contact form submit shows success screen; WhatsApp button opens wa.me/41787387983
**Why human:** Responsive layout, CSS animations, touch/drag, and form submission require browser

### Gaps Summary

No gaps. All 14 must-have truths are VERIFIED. All 7 requirement IDs (SEO-01, SEO-02, SEO-03, SEO-04, CONT-07, LEGAL-01, BUILD-02) are SATISFIED in the codebase and confirmed in the exported `out/` directory.

The 4 human verification items are browser-only checks (visual rendering, third-party iframe, favicon display, interactive behavior) that are expected and documented in 04-HUMAN-UAT.md. They do not represent implementation gaps.

---

_Verified: 2026-05-28T08:45:00Z_
_Verifier: Claude (gsd-verifier)_
