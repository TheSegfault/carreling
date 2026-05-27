# Phase 3: Interactive Sections - Context

**Gathered:** 2026-05-27
**Status:** Ready for planning
**Source:** Approved spec + Phases 1–2 (authored directly — decisions pre-locked)

<domain>
## Phase Boundary

Build the two **interactive** features as Client Components and wire them into the page:
1. **Gallery** (`#realisations`) — before/after **Slider** comparator with category tabs + project pagination (the main section).
2. **Contact** (`#contact`) — dark section with 4 info blocks + WhatsApp link + a validated contact form that delivers via Web3Forms and shows a success screen.

Insert both into `app/page.tsx` at the Phase-2 gap comments: Gallery after `<Services/>` (at `#realisations`), Contact before `<Footer/>` (at `#contact`).

**Covers reqs:** GAL-01..06, CONT-01..06, CONT-08.

**Deferred (NOT this phase):** Google Maps embed (CONT-07 → Phase 4), SEO/schema/legal/sitemap/favicon (Phase 4). Real photos (v2).
</domain>

<decisions>
## Implementation Decisions (LOCKED)

### Gallery — `components/Gallery.tsx` ('use client')
- Port logic from `design/site-carrelage/project/components/before-after.jsx` — read it fully; it has the exact slider math, tab logic, pagination, and project-card markup.
- **Slider mode ONLY.** Drop the `side` and `hover` modes entirely (locked decision). The Gallery renders the slider comparator (no mode prop).
- State (React `useState`): `cat` (active category), `idx` (project index in the filtered list), `split` (slider %, 0–100).
- **Slider:** central draggable handle, `clip-path: inset(0 0 0 {split}%)` on the *after* image, white 2px separator + 52px round knob. Drag = mouse **and** touch: `split = ((clientX - rect.left) / rect.width) * 100`, clamped 0–100. `clip-path` transition 60ms linear (already in globals.css).
- **Tabs:** categories (Tous · Salle de bain · Cuisine · Sol intérieur · Terrasse · Mosaïque), pill style, active = black/white. Changing category resets `idx = 0` (GAL-05).
- **Project card:** number `NN / 05`, serif title, location w/ pin icon, description, meta grid (Surface · Durée · Matière · Finition), pagination dots + prev/next `.btn-arrow`.
- Reuse existing globals.css classes (`.gallery`, `.ba-tabs`, `.ba-tab`, `.ba-stage`, `.ba-frame`, `.ba-*`, plus card classes). Do NOT restyle.

### Project data — `lib/projects.ts`
- Typed array of the **5 demo projects** (Sion 2025 · Sierre 2024 · Verbier 2025 · Crans-Montana 2024 · Martigny 2024) — copy the exact data (title, category, location, description, surface/durée/matière/finition) from before-after.jsx.
- Each project references a **before** and **after** image. Since there are no real photos, create swappable SVG placeholders under `public/images/projects/` (e.g. `{id}-before.svg` muted/raw tone, `{id}-after.svg` warm/finished tone, with the project title + "AVANT"/"APRÈS" label) and reference them via plain `<img>` (explicit dims). Real photos swap in later (v2).

### Contact — `components/Contact.tsx` ('use client')
- Port from `design/site-carrelage/project/components/contact.jsx` — read it fully (form markup, validation, success screen). The Footer already exists (Phase 2) — Contact does NOT include the footer.
- Dark section (`#1F1A15` bg via existing `.contact` classes). Left = 4 info blocks (Téléphone +41 78 738 79 83, Email maretrenovation@gmail.com, Atelier Route de Corbaraye 1 1966 La Place (Ayent), Zone tout le Valais) + a **WhatsApp** click-to-chat link `https://wa.me/41787387983` (CONT-06). Right = form card.
- Fields: Nom, Email, Téléphone (optional), Message. Underline-only inputs, serif 20px typed values (existing `.form-*` classes).
- Validation (client): Nom required, Email matches `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, Message required → inline errors (CONT-03).
- On valid submit → **success screen** replaces the form (round terracotta check mark, serif title, short message) (CONT-04).
- **Delivery (Web3Forms, CONT-05):** POST `application/json` to `https://api.web3forms.com/submit` with `access_key`, name/email/phone/message, plus a **honeypot** field (`botcheck`, hidden — bots fill it, we drop those). Access key from `process.env.NEXT_PUBLIC_WEB3FORMS_KEY`.
  - **Graceful demo fallback:** if the key is missing or equals the placeholder, skip the network POST and go straight to the success screen (so the demo works out of the box), and `console.warn` that delivery isn't configured. When a real key is set, do the real POST; on network error show an inline error and keep the form.
  - Add `.env.example` with `NEXT_PUBLIC_WEB3FORMS_KEY=your-web3forms-access-key-here` and a one-line setup note (get a free key at web3forms.com, emails go to maretrenovation@gmail.com). Note for static export: `NEXT_PUBLIC_*` is inlined at build — Web3Forms access keys are public-safe by design.

### Build discipline
- `npm run build` must exit 0 + emit out/index.html. Client components must be SSR/export-safe (guard any `window`/`document`/touch access to event handlers / effects — no top-level browser access, since static export prerenders).
- React 19 / Next 16. Escape French apostrophes in JSX. No `@ts-ignore`, no ignore-build flags.
</decisions>

<canonical_refs>
## Canonical References — MUST read before planning/implementing
- `design/site-carrelage/project/components/before-after.jsx` — **authoritative** Gallery + slider logic + 5 project data + card markup.
- `design/site-carrelage/project/components/contact.jsx` — **authoritative** Contact form + validation + success screen markup.
- `app/globals.css` — existing `.gallery`/`.ba-*`/`.contact`/`.form-*` classes to reuse.
- `design/site-carrelage/project/design_handoff_carrelage_landing/README.md` — §Galerie avant/après, §Contact, §Interactions (slider math, tab reset), §State management.
- `app/page.tsx` — Phase-2 composition with `{/* Gallery — Phase 3 */}` and `{/* Contact — Phase 3 */}` insertion points.
- `.planning/REQUIREMENTS.md` (GAL/CONT reqs).
</canonical_refs>

<specifics>
## Specific Ideas
- Suggested split (coarse, ≤3 plans): **Plan 1** = lib/projects.ts + project SVG placeholders + Gallery.tsx (tabs/slider/pagination) + insert into page.tsx at #realisations. **Plan 2** = Contact.tsx (form/validation/Web3Forms/success + WhatsApp + info blocks) + .env.example + insert into page.tsx at #contact.
- Slider/drag: attach pointer/touch listeners in the handler (not at module scope). Use `onPointerDown`/`onPointerMove` (covers mouse+touch) or separate mouse+touch handlers as the prototype does.
- Build smoke: `npm run build` exits 0; out/index.html contains a project title (e.g. "Sion") and form labels (Nom/Email/Message) and the wa.me link.
- Verify slider/tabs/form interactivity is browser-only (defer to end-of-build visual pass; persist as HUMAN-UAT).
</specifics>

<deferred>
## Deferred Ideas
- Google Maps embed (CONT-07) → Phase 4.
- SEO/schema/legal/sitemap/favicon → Phase 4.
- Real before/after photos + next/image → v2.
- Turnstile captcha → out of scope (honeypot only).
</deferred>

---

*Phase: 03-interactive-sections*
*Context authored: 2026-05-27 from approved spec + Phases 1–2*
