---
status: partial
phase: 03-interactive-sections
source: [03-VERIFICATION.md, 03-03-SUMMARY.md]
started: 2026-05-28
updated: 2026-05-28
---

## Current Test

[deferred to end-of-build consolidated visual pass after Phase 4]

## Tests

### 1. Slider drag (mouse + touch)
expected: Knob drags smoothly with mouse and on a touch device; after-image clip-path tracks the handle within 0–100%; 60ms transition feels right.
result: [pending]

### 2. Tab → idx=0 reset + filter
expected: Click each category tab → displayed project resets to "01/N" with first project of that filter; "Tous" returns the full list.
result: [pending]

### 3. Project pagination
expected: Prev/next arrows + pagination dots update the card content (number, title, location, description, meta grid).
result: [pending]

### 4. Form validation + success screen
expected: Empty submit shows inline errors on Nom/Email/Message. Valid submit (with placeholder Web3Forms key) → form is replaced by the terracotta success screen (graceful fallback). With a real `NEXT_PUBLIC_WEB3FORMS_KEY` set, message actually arrives at maretrenovation@gmail.com.
result: [pending]

### 5. Contact info + WhatsApp + responsive
expected: 4 info blocks render (phone/email/atelier/zone). WhatsApp link opens https://wa.me/41787387983. Form reflows to a single column below 600px.
result: [pending]

## Summary

total: 5
passed: 0
issues: 0
pending: 5
skipped: 0
blocked: 0

## Gaps
