# Phase 1: Foundation - Context

**Gathered:** 2026-05-27
**Status:** Ready for planning
**Source:** Approved brainstorming spec (authored directly — decisions already locked, discuss-phase not needed)

<domain>
## Phase Boundary

Phase 1 establishes the **production toolchain + design system** so later phases only add markup that consumes it. It is the Walking Skeleton for this project.

**Delivers:**
- Next.js (App Router, TypeScript) project scaffolded in the repo root, configured for **static export** (`output: 'export'`).
- The complete **Terre design system** ported from the prototype into `app/globals.css` (tokens, reset/base, typography, all section + responsive rules) — Terre palette only.
- **Fonts** wired via `next/font` (Instrument Serif, Geist, Geist Mono).
- A minimal `app/page.tsx` + `app/layout.tsx` that render and prove the pipeline (fonts load, tokens apply). Real sections come in Phases 2–4.
- `next build` produces a static export to `out/` with **zero errors/warnings**; dev server runs.

**This is a no-backend, no-database static site.** The Walking Skeleton's usual "DB read/write" step is **N/A** — substitute proof of an end-to-end working slice = *static export builds and the exported `out/index.html` renders with the Terre tokens and the three fonts applied*.

**Does NOT include (later phases):** section markup/components (Nav/Hero/Services/Gallery/Stats/Contact/Footer → Phases 2–3), interactivity (Phase 3), SEO/schema/legal/maps/form delivery (Phase 4). Phase 1 may leave `page.tsx` as a near-empty placeholder.
</domain>

<decisions>
## Implementation Decisions (LOCKED)

### Framework & build
- **Next.js latest stable, App Router, TypeScript.** Scaffold at repo root (this repo already holds `.planning/`, `docs/`, `design/` — do not nest the app in a subfolder).
- `next.config.mjs`: `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`.
- Package manager: **npm** (use `package-lock.json`).
- No Tailwind, no CSS-in-JS. Plain global CSS.

### Styling — port the prototype CSS verbatim
- Port `design/site-carrelage/project/styles.css` → `app/globals.css`, imported once in `app/layout.tsx`.
- **Keep**: all design tokens, reset/base, typography, every section rule, every responsive `@media` block.
- **Strip** (per spec §2 / handoff README "À supprimer pour la production"):
  - the `[data-palette="stone"]` and `[data-palette="slate"]` blocks — keep **Terre** as the `:root` default (promote Terre values to `:root` if they live under `[data-palette="terre"]`).
  - tweaks-panel styles, `image-slot` styles, and the placeholder classes `.photo-tile`, `.pt-*`, `.ph` (Phase 2 replaces placeholders with real `<img>`/`next/image`).
- Preserve class names exactly so Phase 2–3 markup matches.

### Terre tokens (must appear in `:root`)
```css
--bg:#F2EDE5; --bg-2:#E8E0D3; --bg-3:#DCD2C1;
--ink:#1F1A15; --ink-2:#3A322A; --muted:#6B5F52;
--line:rgba(31,26,21,.12); --line-strong:rgba(31,26,21,.22);
--accent:#B8553A; --accent-deep:#8E3F2A; --accent-soft:#E9C9BC;
--white:#FBF8F2;
```

### Fonts (next/font/google, self-hosted, no CDN `<link>`)
- **Instrument Serif** — weights 400 + italic 400 → CSS var `--font-display`.
- **Geist** — weights 300–700 → CSS var `--font-sans`.
- **Geist Mono** — weights 400–600 → CSS var `--font-mono`. (Prototype omitted Mono; we add it — README specifies it for eyebrows/labels/numbers.)
- Map the prototype's font-family stacks onto these vars in `globals.css` (Display `"Instrument Serif",...`; Sans `"Geist",...`; Mono `"Geist Mono",...`). Apply the font CSS variables on `<html>`/`<body>` via the next/font className.

### Claude's Discretion
- Exact Next.js version (latest stable), tsconfig strictness (keep Next defaults), ESLint config (Next default), `.gitignore` additions (a root `.gitignore` already exists — merge, don't clobber `node_modules/ .next/ out/ .env*`).
- How to express the font→CSS-var binding (next/font `variable` option recommended).
</decisions>

<canonical_refs>
## Canonical References — Downstream agents MUST read these before planning/implementing

### Authoritative design (whole project)
- `docs/superpowers/specs/2026-05-26-site-maxime-carrelage-design.md` — approved spec (tokens, sections, architecture, scope).
- `design/site-carrelage/project/styles.css` — **the stylesheet to port** (all values; 955 lines, Terre + stone + slate palettes present — keep Terre only).
- `design/site-carrelage/project/design_handoff_carrelage_landing/README.md` — handoff spec (production removals list, tokens, typography scale, breakpoints).
- `design/site-carrelage/project/index.html` — prototype shell: shows the Google-Fonts families used and the `<head>` meta (note: it loads Instrument Serif + Geist; we add Geist Mono via next/font).
- `design/site-carrelage/project/app.jsx` — root composition order (Nav→Hero→Strip→Services→Gallery→Stats→Contact→Footer) and the locked tweak defaults (palette=terre, hero=editorial, beforeAfterMode=slider).

### Project guidance
- `CLAUDE.md`, `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md` (BUILD-01).
</canonical_refs>

<specifics>
## Specific Ideas

- `next.config.mjs` (concrete):
  ```js
  /** @type {import('next').NextConfig} */
  const nextConfig = { output: 'export', images: { unoptimized: true }, trailingSlash: true };
  export default nextConfig;
  ```
- `app/layout.tsx`: `<html lang="fr">`, bind the three next/font CSS-var classNames on `<html>` (or body), `import './globals.css'`. Minimal `<body>{children}</body>`. (Full `metadata` + JSON-LD = Phase 4; a minimal `metadata = { title: 'Maxime Maret Carrelage Sàrl' }` is fine for now.)
- `app/page.tsx`: minimal render that proves styling/fonts (e.g., a single `<main>` with one serif `<h1>` using a token color) — placeholder, replaced in Phase 2.
- Verify build with: `npm run build` (must exit 0 and emit `out/index.html`).
</specifics>

<deferred>
## Deferred Ideas
- All section components + markup → Phases 2–3.
- Interactivity (slider/tabs/pagination/form) → Phase 3.
- SEO metadata, schema.org JSON-LD, sitemap/robots, favicon, legal page, Maps, WhatsApp, Web3Forms → Phase 4.
- Real project photos (placeholders/`next/image` slots) → as sections are built; real assets are v2.
</deferred>

---

*Phase: 01-foundation*
*Context authored: 2026-05-27 from approved spec (discuss-phase bypassed — decisions pre-locked)*
