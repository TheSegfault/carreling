---
phase: 01-foundation
plan: 02
subsystem: ui
tags: [nextjs, css, design-system, static-export, terre-palette, next-font]

# Dependency graph
requires:
  - 01-01  # Next.js scaffold with next/font CSS vars
provides:
  - Complete Terre design system in app/globals.css (tokens + base + typography + all section rules)
  - Minimal placeholder app/page.tsx using .serif + --accent tokens
  - Verified static export: out/index.html built and contains page content
affects: [02-components, 03-interactivity, 04-seo]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "next/font CSS vars prepended to --serif/--sans/--mono stacks (var(--font-display) etc.)"
    - "Terre palette as :root defaults, stone/slate variants stripped"

key-files:
  created: []
  modified:
    - app/globals.css
    - app/page.tsx

key-decisions:
  - "Prepended var(--font-display)/var(--font-sans)/var(--font-mono) to font stacks so next/font self-hosted faces win over fallback web fonts"
  - "Stripped image-slot .ba-img reference (kept .ba-img class itself for Phase 2 markup compatibility)"
  - "Removed full-bleed variant image-slot reference inside .hero-bleed but kept the structural CSS rules intact"

# Metrics
duration: 5min
completed: 2026-05-27
---

# Phase 1 Plan 02: Design System Port Summary

**Terre design system ported from prototype styles.css to app/globals.css (854 lines), stone/slate variants and prototype-only rules stripped, next/font CSS vars bound to --serif/--sans/--mono; static export builds clean with out/index.html containing Instrument Serif + terracotta accent placeholder**

## Performance

- **Duration:** ~5 min
- **Started:** 2026-05-27T15:47:00Z
- **Completed:** 2026-05-27T15:51:26Z
- **Tasks:** 2
- **Files modified:** 2

## Accomplishments

- Ported all 955-line prototype stylesheet to 854-line app/globals.css with Terre palette only
- Stripped: `body[data-palette="stone"]`, `body[data-palette="slate"]`, `image-slot { }` block, `.ph`, `.photo-tile`, `.pt-*` classes, tweaks comment
- Preserved all class names exactly for Phase 2 markup compatibility
- Font stacks updated: `var(--font-display)` / `var(--font-sans)` / `var(--font-mono)` prepended so next/font self-hosted faces resolve correctly
- `--accent:#B8553A` and all 12 Terre tokens at `:root`
- Minimal page.tsx placeholder exercises `.serif` className and `var(--accent)` inline style
- `npm run build` exits 0; `out/index.html` contains "Maxime Maret"

## Task Commits

1. **Task 1: Port styles.css → app/globals.css** - `0267d25` (feat)
2. **Task 2: Write page.tsx placeholder + verify build** - `69135b9` (feat)

## Files Created/Modified

- `app/globals.css` — Complete Terre design system (854 lines); stripped prototype-only rules
- `app/page.tsx` — Minimal placeholder: `.serif` h1, `var(--accent)` terracotta em, `var(--bg)` background

## Decisions Made

- `var(--font-display)` prepended to `--serif` stack: when next/font has loaded and injected `--font-display`, it wins; fallback `"Instrument Serif"` Google Fonts name never resolves (next/font is self-hosted only), so the var is the correct mechanism
- `image-slot` reference inside `.hero[data-variant="full-bleed"] .hero-bleed` CSS rule removed (it was a selector targeting the `image-slot` web component child); the surrounding structural rules kept intact
- `.ba-img image-slot { ... }` sub-rule removed (web component child selector), but `.ba-img { width: 100%; height: 100%; }` base class kept for Phase 2 `<img>`/`next/image` usage

## Deviations from Plan

None — plan executed exactly as written. Font stacks updated per critical execution notes (not a deviation, it was a required adaptation).

## Known Stubs

- `app/page.tsx` is an intentional placeholder. Renders "Maxime Maret Carrelage" text only. All real sections (Nav, Hero, Services, Gallery, Stats, Contact, Footer) arrive in Phase 2. This is by design — BUILD-01 only requires the pipeline to be verified, not real content.

## Threat Flags

None. CSS and static HTML output only; no network endpoints, auth paths, or trust boundaries introduced.

---

## Self-Check

- [x] `app/globals.css` exists (854 lines)
- [x] `app/page.tsx` exists
- [x] Commit `0267d25` exists (Task 1)
- [x] Commit `69135b9` exists (Task 2)
- [x] `out/index.html` exists and contains "Maxime Maret"
- [x] `--accent:#B8553A` present in `:root`
- [x] No `data-palette`, `photo-tile`, `.pt-`, `image-slot` block in globals.css

## Self-Check: PASSED

*Phase: 01-foundation*
*Completed: 2026-05-27*
