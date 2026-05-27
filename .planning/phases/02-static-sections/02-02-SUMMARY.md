---
phase: 02-static-sections
plan: "02"
subsystem: ui-components
tags: [services, stats, footer, page-composition, server-components]
dependency_graph:
  requires: [02-01]
  provides: [Services, Stats, Footer, app/page.tsx]
  affects: [out/index.html (full page rendered)]
tech_stack:
  added: []
  patterns: [React Server Components, CSS custom properties, static export]
key_files:
  created:
    - components/Services.tsx
    - components/Stats.tsx
    - components/Footer.tsx
  modified:
    - app/page.tsx
decisions:
  - "Services desc strings with apostrophes kept as JS string literals (no JSX escape needed)"
  - "Stats JSX text apostrophes escaped as &apos; per ESLint react/no-unescaped-entities"
  - "Footer copyright year via new Date().getFullYear() — evaluated at build time in static export"
  - "page.tsx Phase-3 gap comments placed after Services and before Footer per 02-CONTEXT.md"
metrics:
  duration: "5 minutes"
  completed: "2026-05-27"
  tasks_completed: 2
  files_created: 3
  files_modified: 1
---

# Phase 02 Plan 02: Services + Stats + Footer Server Components Summary

**One-liner:** 6-card svc-grid with verbatim SVG icons, 4-figure serif stats band with terracotta em suffixes, black footer, and full page composition Nav→Hero→Strip→Services→Stats→Footer — static export verified.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Services + Stats | 4138477 | components/Services.tsx, components/Stats.tsx |
| 2 | Footer + page.tsx composition | 0704d4d | components/Footer.tsx, app/page.tsx |

## What Was Built

**Services.tsx** — 6-item SERVICES array defined outside component (const). Each item: n (01–06), name, desc (JS string literals — no apostrophe escaping), SVG icon verbatim from sections.jsx. Renders `<section className="services section-pad" id="services">` with `.section-head` (tag-line + h2 + lede) and `.svc-grid` mapping all 6 `.svc-item` cards.

**Stats.tsx** — 4 `.stat` blocks in `.stats-grid`. Figures: 180+, 8 ans, 10 ans, 48h — each with `<em>` suffix for terracotta italic. JSX text apostrophes escaped as `&apos;` (D'expérience, l'étanchéité). Section id="chiffres".

**Footer.tsx** — `<footer className="footer">` with `.container > .footer-inner`. Copyright span with `new Date().getFullYear()` (build-time evaluation). Flex row with Contact (#contact) and back-to-top (#top) links.

**app/page.tsx** — Replaced Phase 1 placeholder. Imports all 6 components via `@/` alias. Renders `<Nav /> <Hero /> <Strip /> <Services /> {/* Gallery — Phase 3 */} <Stats /> {/* Contact — Phase 3 */} <Footer />`. No 'use client'.

## Verification

- `npm run build` exits 0 — TypeScript clean, no ESLint errors
- `out/index.html` contains: "posé à la main" ✓, "Salle de bain" ✓ (×2), "Chantiers livrés" ✓, "Maxime Maret Carrelage" ✓, "180" ✓
- All 4 components are Server Components (no 'use client')
- svc-grid, stats-grid, footer-inner classes present and wired to globals.css

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

None. All components render live data (static copy, build-time year).

## Threat Flags

None. All components are pure static markup rendered at build time.

## Self-Check: PASSED

- [x] components/Services.tsx exists (svc-grid, 6 cards, SVG icons)
- [x] components/Stats.tsx exists (stats-grid, 4 stat-num, &apos; escaping)
- [x] components/Footer.tsx exists (footer-inner, copyright, links)
- [x] app/page.tsx updated (6 imports, correct order, Phase-3 comments)
- [x] Commit 4138477 exists
- [x] Commit 0704d4d exists
- [x] out/index.html contains all required strings
