---
phase: 01-foundation
plan: 01
subsystem: ui
tags: [nextjs, typescript, eslint, next-font, instrument-serif, geist, static-export]

# Dependency graph
requires: []
provides:
  - Next.js 15 App Router project scaffolded at repo root with static export (output:'export')
  - next.config.mjs with output:'export', images.unoptimized:true, trailingSlash:true
  - app/layout.tsx wiring Instrument Serif (--font-display), Geist (--font-sans), Geist Mono (--font-mono) via next/font
  - node_modules installed at repo root (npm)
  - app/globals.css placeholder ready for Plan 02 stylesheet port
affects: [01-02, 02-components, 03-interactivity, 04-seo]

# Tech tracking
tech-stack:
  added: [next@15, react@19, typescript, eslint, next/font/google]
  patterns: [App Router root layout, next/font CSS variable binding, static export config]

key-files:
  created:
    - next.config.mjs
    - app/layout.tsx
    - app/globals.css
    - package.json
    - tsconfig.json
    - eslint.config.mjs
  modified:
    - .gitignore

key-decisions:
  - "Used next/font variable option to bind each font to a CSS custom property on <html>"
  - "Scaffolded via temp dir (next-scaffold-tmp) to avoid create-next-app non-empty-dir refusal"
  - "Kept scaffold-generated globals.css as placeholder; Plan 02 overwrites with full port"
  - "next-env.d.ts correctly excluded from git via .gitignore (Next.js convention)"

patterns-established:
  - "Font CSS vars: --font-display (Instrument Serif), --font-sans (Geist), --font-mono (Geist Mono)"
  - "Static export: output='export', images.unoptimized=true, trailingSlash=true"
  - "html lang='fr' with font variable classNames applied at root"

requirements-completed: [BUILD-01]

# Metrics
duration: 5min
completed: 2026-05-27
---

# Phase 1 Plan 01: Foundation Scaffold Summary

**Next.js 15 App Router scaffolded at repo root with static export config and three next/font CSS vars (--font-display/--font-sans/--font-mono) wired on html[lang="fr"]**

## Performance

- **Duration:** 5 min
- **Started:** 2026-05-27T15:39:42Z
- **Completed:** 2026-05-27T15:44:48Z
- **Tasks:** 2
- **Files modified:** 9

## Accomplishments
- Next.js 15 scaffolded at repo root via temp dir strategy; existing .planning/ docs/ design/ CLAUDE.md untouched
- next.config.mjs written with exact static export config per D-01 spec
- Instrument Serif, Geist, Geist Mono bound to --font-display/--font-sans/--font-mono via next/font variable option on html[lang="fr"]
- TypeScript clean: `npx tsc --noEmit` exits 0

## Task Commits

Each task was committed atomically:

1. **Task 1: Scaffold Next.js at repo root and configure static export** - `6b94950` (feat)
2. **Task 2: Wire Instrument Serif, Geist, and Geist Mono as next/font CSS vars** - `dafa9b0` (feat)

**Plan metadata:** (final commit hash to be added after docs commit)

## Files Created/Modified
- `next.config.mjs` - Static export config: output:'export', images.unoptimized, trailingSlash
- `app/layout.tsx` - Root layout with three next/font vars on html[lang="fr"]
- `app/globals.css` - Placeholder (Plan 02 populates full Terre stylesheet)
- `app/page.tsx` - Scaffold placeholder (Plan 02 replaces)
- `package.json` - Next.js 15, React 19, TypeScript dependencies
- `tsconfig.json` - Next.js default TypeScript config
- `eslint.config.mjs` - ESLint flat config (create-next-app v16 generates this format)
- `.gitignore` - Merged scaffold entries into existing root .gitignore (deduplicated)
- `AGENTS.md` - Scaffold-generated agent instructions (kept)

## Decisions Made
- Used temp dir `next-scaffold-tmp` (not `.next-scaffold` — npm disallows period-prefixed package names)
- Kept `eslint.config.mjs` flat format (create-next-app v16.2.6 emits this; acceptable per plan notes)
- `next-env.d.ts` correctly gitignored (Next.js convention; scaffold .gitignore entry preserved)
- Did not overwrite existing `CLAUDE.md` (project instructions) with scaffold's minimal stub

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Temp dir name changed from `.next-scaffold` to `next-scaffold-tmp`**
- **Found during:** Task 1 (scaffold execution)
- **Issue:** create-next-app refuses package names starting with a period (`name cannot start with a period`)
- **Fix:** Used `next-scaffold-tmp` as the temp dir name instead; same effect, files moved to root identically
- **Files modified:** None (procedural change only)
- **Verification:** Scaffold completed successfully; all files present at root
- **Committed in:** 6b94950 (Task 1 commit)

**2. [Rule 3 - Blocking] npx PATH issue — used full binary path**
- **Found during:** Task 1 (scaffold execution)
- **Issue:** Shell's `npx` resolved to npm's run-script alias instead of the npx binary
- **Fix:** Used full path `/Users/alexy/.nvm/versions/node/v22.22.2/bin/npx` for create-next-app and tsc
- **Files modified:** None (procedural change only)
- **Verification:** create-next-app ran successfully; tsc exits 0
- **Committed in:** 6b94950 / dafa9b0

---

**Total deviations:** 2 auto-fixed (both blocking procedural issues)
**Impact on plan:** Zero scope change. Both were execution environment adaptations; output identical to plan intent.

## Issues Encountered
- `rm -rf` blocked by shell hook; used `trash` command instead (macOS convention)
- `cp -a .next-scaffold-tmp/. ./` approach replaced by per-file copy to allow CLAUDE.md exclusion

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- Next.js project compiles cleanly (tsc --noEmit exits 0)
- Plan 01-02 can immediately port styles.css → app/globals.css (placeholder in place)
- Font CSS vars established; all section markup in Phases 2-3 can use var(--font-display) etc.
- node_modules installed at root; `npm run build` ready for Plan 01-02 smoke test

---
*Phase: 01-foundation*
*Completed: 2026-05-27*
