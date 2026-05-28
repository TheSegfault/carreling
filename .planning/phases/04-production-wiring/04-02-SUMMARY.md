---
phase: 04-production-wiring
plan: "02"
subsystem: legal
tags: [legal, rgpd, nlpd, server-component, mentions-legales]
dependency_graph:
  requires: []
  provides: [/mentions-legales route, French legal page]
  affects: [app/mentions-legales/page.tsx]
tech_stack:
  added: []
  patterns: [Next App Router Server Component, HTML entities for French]
key_files:
  created:
    - app/mentions-legales/page.tsx
  modified: []
decisions:
  - Used HTML entities (&apos; &agrave; &eacute; etc.) for all accented/apostrophe chars in JSX text nodes
  - Used existing .serif CSS class for headings instead of inline fontFamily
  - robots metadata set to noindex/nofollow — legal page should not appear in search results
metrics:
  duration: 5m
  completed: 2026-05-28
  tasks_completed: 1
  files_created: 1
---

# Phase 4 Plan 02: Mentions légales page — Summary

**One-liner:** French Server Component legal page with all 7 RGPD/nLPD sections, Swiss business identity (Maxime Maret Carrelage Sàrl), legal-review notice, and Nav/Footer wrapper.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Create app/mentions-legales/page.tsx | 57ee06b | app/mentions-legales/page.tsx |

## Verification

- `app/mentions-legales/page.tsx` exists, 160 lines
- Contains "Maxime Maret Carrelage" (2 occurrences)
- Contains "valider juridiquement" legal-review notice
- Contains two "← Retour" links to "/"
- Contains Web3Forms reference in RGPD section
- No `use client` directive — pure Server Component
- `npx tsc --noEmit` exits 0
- `metadata.robots` set to `{ index: false, follow: false }`

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

| File | Line | Stub | Reason |
|------|------|------|--------|
| app/mentions-legales/page.tsx | ~70 | Hébergement section placeholder | Hosting provider not yet chosen — intentional, documented in plan |

## Threat Flags

None. Static Server Component, no user input, no dynamic content, no new trust boundaries beyond those already analyzed in the plan threat model.

## Self-Check

- [x] `app/mentions-legales/page.tsx` created and verified
- [x] Commit 57ee06b exists
- [x] All 7 section headings present
- [x] Business identity values match CONTEXT verbatim
- [x] tsc exits 0
