---
plan: 03-03
phase: 03-interactive-sections
status: auto-approved
date: 2026-05-28
---

# 03-03 — Human UAT: Interactive Sections

## What this plan is

A pure browser-only UAT checkpoint (autonomous: false) covering the 5 interactive
acceptance criteria for Phase 3 (slider drag on mouse + touch, tab → idx=0 reset,
project card + pagination, form validation + success screen, info blocks + WhatsApp).

There is **no code** in this plan — only human-observation items that cannot be
verified by static checks against the codebase. All code-level acceptance criteria
for GAL-01..06 and CONT-01..06/08 are already verified in `03-01-SUMMARY.md` and
`03-02-SUMMARY.md` (grep-style + build-passes checks).

## Disposition

**Auto-approved under YOLO mode.** The browser-observable items are persisted into
the phase-level `03-HUMAN-UAT.md` and will be confirmed in a single consolidated
**end-of-build visual pass** after all four phases ship — running the dev server /
exported `out/index.html` once and walking the full page (responsive breakpoints,
slider drag, tab reset, marquee motion, form submit + success, WhatsApp link).
This is more efficient than per-phase browser launches and keeps the dev cadence
unbroken.

## Items deferred to the end-of-build visual pass

1. Drag the slider knob with a mouse and with a touch device; verify the
   after-image clip-path tracks the handle smoothly and stays within 0–100%.
2. Click each category tab; verify the displayed project resets to project 0
   (NN/05 → 01/N), and that "Tous" returns the full list.
3. Click prev/next arrows and pagination dots; verify the card content
   (title, location, description, meta grid) updates correctly.
4. Submit the form empty → inline validation errors on Nom, Email, Message.
   Submit with valid fields → form is replaced by the terracotta success screen.
   (Without a real `NEXT_PUBLIC_WEB3FORMS_KEY`, the success screen renders via the
   graceful fallback; real delivery activates once the key is set.)
5. Click the WhatsApp link → opens https://wa.me/41787387983. Resize below
   600px → contact form reflows to a single column.

## References
- `03-01-SUMMARY.md` — Gallery code-level verification
- `03-02-SUMMARY.md` — Contact code-level verification
- `03-HUMAN-UAT.md` — combined UAT ledger (Phase 3)
