---
phase: 04-production-wiring
plan: "01"
subsystem: seo
tags: [seo, metadata, json-ld, favicon, sitemap, robots]
dependency_graph:
  requires: []
  provides: [seo-metadata, local-business-schema, favicon, sitemap-route, robots-route]
  affects: [app/layout.tsx]
tech_stack:
  added: []
  patterns: [Next App Router metadata API, MetadataRoute static generation, dangerouslySetInnerHTML static JSON-LD]
key_files:
  created:
    - app/icon.svg
    - app/apple-icon.svg
    - app/sitemap.ts
    - app/robots.ts
  modified:
    - app/layout.tsx
    - .env.example
decisions:
  - "JSON-LD injected via dangerouslySetInnerHTML on fully-static const — safe, no user input"
  - "BASE_URL falls back to hardcoded domain; NEXT_PUBLIC_SITE_URL overrides per deployment"
  - "Favicon at 32x32 scales LogoMark.tsx rects (14→9.3) and gap (1→0.67) proportionally"
metrics:
  duration: "8 minutes"
  completed: "2026-05-28"
  tasks_completed: 2
  tasks_total: 2
---

# Phase 4 Plan 01: SEO Metadata + JSON-LD + Favicon + Sitemap + Robots Summary

French SEO wiring for Next.js static export: full Metadata object targeting "carreleur Valais", LocalBusiness JSON-LD, mosaic favicon, and Next metadata routes for sitemap/robots.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Replace metadata export + JSON-LD + .env.example | d37f164 | app/layout.tsx, .env.example |
| 2 | Favicon SVG + sitemap + robots routes | 1f56696 | app/icon.svg, app/apple-icon.svg, app/sitemap.ts, app/robots.ts |

## What Was Built

**app/layout.tsx** — minimal `metadata` replaced with full `Metadata` object:
- `metadataBase`: `new URL(NEXT_PUBLIC_SITE_URL || 'https://maxime-maret-carrelage.ch')`
- `title.default`: "Maxime Maret Carrelage Sàrl — Carreleur en Valais" + `template`
- `description`: French, targeting "carreleur Valais" / "rénovation salle de bain" across Sion/Sierre/Martigny/Crans-Montana/Verbier
- `openGraph`: `fr_CH` locale, hero image, full title+description
- `twitter`: `summary_large_image` card
- `alternates.canonical: '/'`, `robots: { index: true, follow: true }`, 6 French keywords
- `LocalBusiness` JSON-LD `<script>` placed before `{children}` in body
- Font wiring (Instrument Serif, Geist, Geist Mono), `lang="fr"`, `globals.css` import preserved

**app/icon.svg** — 32×32 favicon: 4-square mosaic rotated 45°, scaled from LogoMark.tsx geometry (rects 9.3×9.3, gap 0.67, center 16 16)

**app/apple-icon.svg** — 180×180 iOS touch icon with sand background (#F2EDE5), rects 52×52

**app/sitemap.ts** — `MetadataRoute.Sitemap` returning `/` (priority 1, monthly) + `/mentions-legales` (priority 0.3, yearly)

**app/robots.ts** — `MetadataRoute.Robots` returning allow-all + sitemap URL

**.env.example** — `NEXT_PUBLIC_SITE_URL=https://maxime-maret-carrelage.ch` appended with explanatory comment

## Verification

```
grep -c "metadataBase" app/layout.tsx   → 1 ✓
grep -c "application/ld+json" app/layout.tsx → 1 ✓
grep -c "carreleur Valais" app/layout.tsx → 1 ✓
test -f app/icon.svg                    → ok ✓
test -f app/sitemap.ts                  → ok ✓
test -f app/robots.ts                   → ok ✓
grep -c "NEXT_PUBLIC_SITE_URL" .env.example → 1 ✓
npx tsc --noEmit                        → 0 ✓
```

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

None.

## Threat Flags

None beyond the threat model in the plan (T-04-01 through T-04-03 all accepted — static const JSON-LD, public env var, operator-controlled base URL).

## Self-Check: PASSED

- app/layout.tsx: exists, metadataBase + JSON-LD script present
- app/icon.svg: exists, #B8553A color present
- app/sitemap.ts: exists, /mentions-legales present
- app/robots.ts: exists, sitemap.xml reference present
- .env.example: NEXT_PUBLIC_SITE_URL present
- Commits d37f164 and 1f56696 verified in git log
