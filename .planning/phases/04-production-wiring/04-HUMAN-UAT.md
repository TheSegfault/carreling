---
phase: 04-production-wiring
status: partial
total: 4
pending: 4
approved: 0
auto_approved_under: YOLO
deferred_to: end-of-build consolidated visual pass
created: 2026-05-28
---

# Phase 4 — Human UAT Checklist

All items below are deferred to the consolidated end-of-build visual pass.
Auto-approved under YOLO flag (04-03 checkpoint:human-verify).

## Pending Items

| # | Item | Status | Notes |
|---|------|--------|-------|
| 1 | Maps iframe loads and shows Ayent location | pending | Verify iframe renders Route de Corbaraye 1, Ayent in Contact section |
| 2 | Visit /mentions-legales — renders + Retour works | pending | All 7 sections visible; yellow notice visible; both "← Retour" links navigate to / |
| 3 | Favicon visible in browser tab | pending | Mosaic 4-square favicon (4 coloured squares, tilted) appears in tab |
| 4 | End-to-end browser walk | pending | Responsive at 900/800/600px; marquee motion; slider drag; tab reset; form submit + success screen; WhatsApp link opens wa.me/41787387983 |

## Verification Instructions

Run local server: `npx serve out` or `python3 -m http.server 3000 --directory out`
Then open http://localhost:3000

1. **Maps iframe** — scroll to Contact section; iframe should show map centered on Route de Corbaraye 1, Ayent; "Atelier" eyebrow label visible above
2. **Legal page** — navigate to http://localhost:3000/mentions-legales; confirm all 7 sections render, yellow "Modèle à faire valider juridiquement avant publication" notice at top, "← Retour" returns to /
3. **Favicon** — check browser tab; mosaic icon (4 coloured squares, slightly rotated)
4. **Full walk** — responsive breakpoints 900/800/600; marquee animation running; project slider draggable; service tabs reset on re-open; contact form submit shows success screen; WhatsApp button opens correct number
