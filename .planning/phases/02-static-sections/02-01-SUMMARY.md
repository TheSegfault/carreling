---
phase: 02-static-sections
plan: "01"
subsystem: ui-components
tags: [nav, hero, strip, logomark, svg, server-components]
dependency_graph:
  requires: []
  provides: [LogoMark, Nav, Hero, Strip, hero-portrait.svg]
  affects: [app/page.tsx (consumed in plan 02-02)]
tech_stack:
  added: []
  patterns: [React Server Components, CSS custom properties, CSS marquee animation]
key_files:
  created:
    - components/LogoMark.tsx
    - components/Nav.tsx
    - components/Hero.tsx
    - components/Strip.tsx
    - public/images/hero-portrait.svg
  modified: []
decisions:
  - "Used plain <img> (not next/image) for hero-portrait.svg per D-locked §Images directive"
  - "Escaped L'atelier apostrophe as &apos; in Nav JSX text to satisfy ESLint react/no-unescaped-entities"
  - "Hero: editorial variant only; full-bleed variant dropped per D-locked decision"
metrics:
  duration: "80 seconds"
  completed: "2026-05-27"
  tasks_completed: 2
  files_created: 5
  files_modified: 0
---

# Phase 02 Plan 01: LogoMark, Nav, Hero (editorial), Strip + hero-portrait.svg Summary

**One-liner:** Sticky translucent nav with 4-rect mosaic LogoMark, editorial hero (serif H1 + portrait placeholder + 3 meta figures), and 40s CSS marquee strip — all as React Server Components with verbatim French copy.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | LogoMark + Nav + hero-portrait.svg | d0610db | components/LogoMark.tsx, components/Nav.tsx, public/images/hero-portrait.svg |
| 2 | Hero + Strip | b14daa6 | components/Hero.tsx, components/Strip.tsx |

## What Was Built

**LogoMark.tsx** — 4-rect SVG mosaic (rotated 45°): `#B8553A` / `#6B5F52` / `#5A6450` / `#1F1A15`. Accepts optional `className` prop.

**Nav.tsx** — Sticky translucent header (`backdrop-filter blur`). Brand anchor with LogoMark + Maxime Maret / Carrelage Sàrl · Valais. Nav links: Services, Réalisations, L'atelier (→ #chiffres). CTA pill "Demander un devis" → #contact. Responsive: links hidden at ≤800px via existing CSS.

**Hero.tsx** — Editorial variant only. Serif H1 "Le carrelage, *posé à la main,* au millimètre." Three meta figures (180+ chantiers, Tout le Valais, Gratuit · 48h). Right column: hero-photo `<img>` pointing to `/images/hero-portrait.svg`, hero-copy, two CTA buttons (btn-primary + btn-ghost).

**Strip.tsx** — 6 service labels doubled to 12 spans for seamless 40s translateX(-50%) marquee. ✦ separators via CSS `::after` pseudo-element.

**hero-portrait.svg** — 400×500 (4/5) SVG placeholder: `#DCD2C1` background, terracotta head circle + shoulder ellipse, "MAXIME" label. 357 bytes (< 1 KB).

## Verification

- `npx tsc --noEmit` exits 0 — no TypeScript errors
- All grep checks passed for class names, copy verbatim, and file existence
- No `use client` directives in any component

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

- `hero-photo` img points to `/images/hero-portrait.svg` — intentional placeholder. Real photograph will swap in a future plan (tracked in design brief).

## Threat Flags

None. Components are pure static markup; no network endpoints, auth paths, or trust-boundary surface introduced.

## Self-Check: PASSED

- [x] components/LogoMark.tsx exists
- [x] components/Nav.tsx exists
- [x] components/Hero.tsx exists
- [x] components/Strip.tsx exists
- [x] public/images/hero-portrait.svg exists
- [x] Commit d0610db exists
- [x] Commit b14daa6 exists
