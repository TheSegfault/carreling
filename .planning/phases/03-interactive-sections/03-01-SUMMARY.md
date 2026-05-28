---
phase: 03-interactive-sections
plan: "01"
subsystem: ui
tags: [react, nextjs, typescript, slider, before-after, gallery, svg]

requires:
  - phase: 02-sections
    provides: globals.css with .ba-*, .gallery, .section-pad, .container classes; app/page.tsx with insertion points

provides:
  - lib/projects.ts — typed Project interface + PROJECTS (5 entries) + CATEGORIES array
  - public/images/projects/ — 10 SVG placeholders (p1-p5 × before/after)
  - components/Gallery.tsx — 'use client' before/after slider comparator with tabs and pagination
  - Gallery wired into app/page.tsx at #realisations (after Services, before Stats)

affects:
  - 03-02-contact (page.tsx now has Gallery; Contact goes after Stats)
  - 04-seo (out/index.html already contains project data for static analysis)

tech-stack:
  added: []
  patterns:
    - "Client component isolation: 'use client' boundary on Gallery, server page.tsx stays server component"
    - "CSS custom property for slider split: --split passed via React.CSSProperties cast, avoids inline style TS error"
    - "Drag handling: attach mousemove/touchmove to window inside useEffect, dragging.current ref guards state updates"

key-files:
  created:
    - lib/projects.ts
    - components/Gallery.tsx
    - public/images/projects/p1-before.svg
    - public/images/projects/p1-after.svg
    - public/images/projects/p2-before.svg
    - public/images/projects/p2-after.svg
    - public/images/projects/p3-before.svg
    - public/images/projects/p3-after.svg
    - public/images/projects/p4-before.svg
    - public/images/projects/p4-after.svg
    - public/images/projects/p5-before.svg
    - public/images/projects/p5-after.svg
  modified:
    - app/page.tsx

key-decisions:
  - "Slider mode only — dropped side/hover modes from before-after.jsx prototype (locked in context)"
  - "Plain <img> (not next/image) for before/after images per plan instruction; explicit width/height 800x500"
  - "CSS custom property --split cast as React.CSSProperties to satisfy TS without @ts-ignore"
  - "SVGs use numeric character refs for accented chars (APRÈS, Crédence, etc.) to avoid JSX apostrophe issues"

patterns-established:
  - "Gallery pattern: useEffect on cat resets idx; useEffect on project.id resets split"
  - "Drag pattern: useRef(false) for dragging guard + window event listeners in useEffect with cleanup"

requirements-completed: [GAL-01, GAL-02, GAL-03, GAL-04, GAL-05, GAL-06]

duration: 12min
completed: 2026-05-28
---

# Phase 3 Plan 01: Gallery Summary

**'use client' Gallery with clip-path slider comparator, category tabs (6 filters), per-project pagination, and 5 typed demo projects with SVG placeholders wired into the static Next.js page**

## Performance

- **Duration:** 12 min
- **Started:** 2026-05-28T00:00:00Z
- **Completed:** 2026-05-28T00:12:00Z
- **Tasks:** 3
- **Files modified:** 13 (12 created + app/page.tsx edited)

## Accomplishments

- lib/projects.ts with typed Project interface + PROJECTS (5 entries for Sion/Sierre/Verbier/Crans-Montana/Martigny) + CATEGORIES
- 10 SVG placeholders in public/images/projects/ — muted tone AVANT + terracotta APRÈS, 800x500 each
- Gallery.tsx: slider (clip-path on after-image, --split CSS var, mouse+touch drag clamped 0-100%), category tabs with active state and idx reset, project card with NN/total + pin icon + meta grid (Surface/Durée/Matière/Finition), pagination dots + prev/next arrows
- Gallery inserted into page.tsx at #realisations; npm run build exits 0; out/index.html contains "Sion"

## Task Commits

1. **Task 1: lib/projects.ts + 10 SVG placeholders** - `76ea0f4` (feat)
2. **Task 2: components/Gallery.tsx** - `2332102` (feat)
3. **Task 3: wire Gallery into page.tsx + build smoke** - `65fe955` (feat)

## Files Created/Modified

- `lib/projects.ts` — Project interface, PROJECTS array (5 entries), CATEGORIES string array
- `components/Gallery.tsx` — 'use client' Gallery with slider/tabs/pagination
- `public/images/projects/p1-before.svg` through `p5-after.svg` — 10 SVG placeholders
- `app/page.tsx` — Added Gallery import + replaced Gallery comment with `<Gallery />`

## Decisions Made

- Slider mode only (no mode prop) — side/hover variants dropped per locked context decision
- Plain `<img>` with explicit 800x500 dims; not next/image (static export, no optimization needed for SVG placeholders)
- `--split` CSS custom property passed via `as React.CSSProperties` cast — correct TypeScript pattern, no @ts-ignore
- French accented chars in SVG text nodes used numeric character refs to avoid any JSX interpretation issues

## Deviations from Plan

None — plan executed exactly as written.

## Issues Encountered

None.

## User Setup Required

None — no external service configuration required.

## Next Phase Readiness

- Gallery fully functional at #realisations
- Contact placeholder `{/* Contact — Phase 3 */}` in page.tsx intact for plan 03-02
- lib/projects.ts ready for Contact to import if needed
- Real photos can swap in by replacing SVGs in public/images/projects/ without code changes

---
*Phase: 03-interactive-sections*
*Completed: 2026-05-28*
