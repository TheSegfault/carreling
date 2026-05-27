---
status: partial
phase: 02-static-sections
source: [02-VERIFICATION.md]
started: 2026-05-27
updated: 2026-05-27
---

## Current Test

[awaiting human/browser testing — deferred to end-of-build comprehensive visual pass]

## Tests

### 1. Desktop visual fidelity
expected: Sticky nav with translucent backdrop-blur + mosaic logo; editorial hero with Instrument Serif H1 and terracotta italic on "posé à la main"; Terre palette (#F2EDE5 bg, #B8553A accent); Services/Stats/Footer pixel-correct vs prototype.
result: [pending]

### 2. Responsive breakpoints
expected: ≤900px hero → single column; ≤800px nav hides links (CTA remains), stats → 2×2; ≤600px services → 1 column. Services grid 3×2 → 2×3 → 1×6.
result: [pending]

### 3. Marquee animation + ✦ separator
expected: Strip scrolls services in a seamless 40s loop (no jump); terracotta ✦ separators between items (CSS ::after — not in HTML, renders in browser).
result: [pending]

## Summary

total: 3
passed: 0
issues: 0
pending: 3
skipped: 0
blocked: 0

## Gaps
