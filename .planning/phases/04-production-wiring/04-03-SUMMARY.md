---
phase: 04-production-wiring
plan: "03"
subsystem: contact-maps, build-verification
tags: [maps, iframe, seo, static-export, sitemap, robots, build]
dependency_graph:
  requires: [04-01, 04-02]
  provides: [CONT-07, BUILD-02]
  affects: [components/Contact.tsx, app/sitemap.ts, app/robots.ts, out/]
tech_stack:
  added: []
  patterns: [privacy-friendly-maps-embed, next-static-export, force-static-route-segment]
key_files:
  created:
    - .planning/phases/04-production-wiring/04-HUMAN-UAT.md
  modified:
    - components/Contact.tsx
    - app/sitemap.ts
    - app/robots.ts
decisions:
  - "Used maps.google.com embed with no API key (privacy-friendly, referrerPolicy=no-referrer-when-downgrade)"
  - "Added export const dynamic='force-static' to sitemap.ts and robots.ts (required for Next 16 static export)"
  - "UAT auto-approved under YOLO; 4 items deferred to end-of-build consolidated visual pass"
metrics:
  duration: "~15 min"
  completed: 2026-05-28
  tasks_completed: 3
  files_modified: 3
requirements:
  - CONT-07
  - BUILD-02
---

# Phase 4 Plan 03: Google Maps Embed + Final Build Verification Summary

**One-liner:** Privacy-friendly Google Maps iframe added to Contact.tsx; npm run build exits 0 with all SEO, sitemap, robots, legal page, and favicon artifacts verified in out/.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Add Google Maps iframe to Contact.tsx | 450e033 | components/Contact.tsx |
| 2 | Run full build and verify out/ deliverables | 26dc59d | app/sitemap.ts, app/robots.ts |
| 3 | UAT checkpoint (auto-approved) | 7887e2c | .planning/phases/04-production-wiring/04-HUMAN-UAT.md |

## Build Verification Results

All checks passed against `out/`:

| Check | Result |
|-------|--------|
| `npm run build` exit code | 0 |
| `out/index.html` exists | yes |
| title tag present | yes — "Maxime Maret Carrelage Sàrl — Carreleur en Valais" |
| `carreleur Valais` in description | yes |
| `og:title` present | yes |
| `application/ld+json` present | yes |
| `rel="canonical"` present | yes |
| `wa.me/41787387983` present | yes |
| `maps.google.com` present | yes |
| `out/sitemap.xml` exists | yes — lists / and /mentions-legales |
| `out/robots.txt` exists | yes — Allow: / + sitemap reference |
| `out/mentions-legales/index.html` exists | yes |
| favicon | yes — out/icon.svg (438B) + out/favicon.ico (25.3K) |

## Task 3 — UAT Checkpoint

**Status:** Auto-approved under YOLO.

UAT items deferred to end-of-build consolidated visual pass. All 4 items are written to `.planning/phases/04-production-wiring/04-HUMAN-UAT.md`:

1. Maps iframe loads and shows Ayent location
2. Visit /mentions-legales — renders + Retour works
3. Favicon visible in browser tab
4. End-to-end browser walk (responsive 900/800/600, marquee motion, slider drag, tab reset, form submit + success, WhatsApp)

To run the visual pass: `npx serve out` then open http://localhost:3000

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Added `export const dynamic = 'force-static'` to sitemap.ts and robots.ts**
- **Found during:** Task 2 (first build attempt)
- **Issue:** Next 16 static export requires route segments using metadata functions to declare `dynamic = 'force-static'`. Build failed with: "export const dynamic = 'force-static'/export const revalidate not configured on route '/sitemap.xml' with 'output: export'"
- **Fix:** Added `export const dynamic = 'force-static'` to both `app/sitemap.ts` and `app/robots.ts`
- **Files modified:** app/sitemap.ts, app/robots.ts
- **Commit:** 26dc59d

## Known Stubs

None — all content is fully wired. The legal page placeholder "À compléter selon l'hébergeur retenu" is intentional (documented in plan, requires real hosting decision post-launch).

## Self-Check: PASSED

All files verified present. All 3 task commits verified in git log (450e033, 26dc59d, 7887e2c).
