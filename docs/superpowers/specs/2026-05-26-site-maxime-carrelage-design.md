# Design Spec — Site vitrine *Maxime Maret Carrelage Sàrl*

**Date:** 2026-05-26
**Status:** Approved (brainstorming) → ready for GSD planning
**Source design:** Claude Design handoff bundle (`/tmp/maxime-design/site-carrelage/`), fetched from
`https://api.anthropic.com/v1/design/h/1zzQ9JZmsWxQjaFNiqgq9w`. A gzipped tar of an HTML/CSS/React (Babel-inline) prototype + chat transcript + handoff README.

---

## 1. Overview

One-page landing (one-pager) for an independent tiler (*carreleur*) based in Valais, Switzerland. Primary goal: **showcase before/after project photos** in an interactive gallery, in a professional yet warm editorial frame, with a contact form at the end. **French only.**

This is a **pixel-perfect recreation** of an already-iterated, high-fidelity (hifi) prototype — the visual design is fixed. This spec governs *how* it is rebuilt in the target stack, not *what* it looks like (that is settled by the handoff README + source).

### Identity (real data — use verbatim)
- **Name:** Maxime Maret Carrelage Sàrl
- **Atelier:** Route de Corbaraye 1, 1966 La Place (Ayent), Valais
- **Phone:** +41 78 738 79 83  → WhatsApp `wa.me/41787387983`
- **Email:** maretrenovation@gmail.com
- **Zone d'intervention:** tout le Valais (Sion, Sierre, Martigny, Crans-Montana, Verbier, vallées)

---

## 2. Decisions (locked in brainstorming)

| Axis | Decision | Rationale |
|------|----------|-----------|
| **Stack** | **Next.js, static export** (`output: 'export'`), **TypeScript**, **App Router** | User choice. Static HTML out, no server. |
| **Styling** | **Port prototype `styles.css`** to `app/globals.css` as design tokens + section rules. No Tailwind. | Faithful, zero value re-derivation, no fidelity drift. |
| **Scope** | **Full production checklist** | SEO + schema.org + legal/RGPD + Maps + WhatsApp + sitemap/robots + favicon + real form delivery. |
| **Presets** | **Lock README defaults**: Terre/terracotta palette · Éditorial hero · Slider before/after. **Drop tweaks panel** + unused palette/variant/image-slot code. | Clean production output. |
| **Fonts** | `next/font` self-hosted: Instrument Serif + Geist + **Geist Mono** | next/font idiom, no CDN, no layout shift. **Geist Mono added** (prototype omitted it; README specifies it for eyebrows/labels/numbers). |
| **Images** | `next/image` with `unoptimized: true` (required by static export) — lazy load + explicit dims (no CLS). Placeholders now, real photos later. | README production rec. |

**Static-export constraint:** no API routes at runtime. Contact form must POST client-side to an external service → **Web3Forms** (works with pure static, RGPD-friendly).

---

## 3. Design tokens (Terre palette only)

```css
:root{
  --bg:#F2EDE5; --bg-2:#E8E0D3; --bg-3:#DCD2C1;
  --ink:#1F1A15; --ink-2:#3A322A; --muted:#6B5F52;
  --line:rgba(31,26,21,.12); --line-strong:rgba(31,26,21,.22);
  --accent:#B8553A;        /* terracotta */
  --accent-deep:#8E3F2A; --accent-soft:#E9C9BC;
  --white:#FBF8F2;
}
```

- **Display** (titres, chiffres, valeurs de formulaire): `"Instrument Serif", "EB Garamond", Georgia, serif`
- **UI/Sans** (body, boutons, lede): `"Geist", -apple-system, "Segoe UI", sans-serif`
- **Mono** (eyebrows, labels, numéros): `"Geist Mono", ui-monospace, "SF Mono", Menlo, monospace`

**Scale:** H1 hero `clamp(48px,7.5vw,112px)` / lh .96 / ls -.025em · H2 `clamp(36px,5vw,64px)` / lh 1.02 / ls -.02em · lede 16px lh 1.6 max-w 520px · eyebrow 11px mono ls .18em uppercase `--muted` · body 14–16px lh 1.55.

**Spacing:** container max-w **1320px** · gutter `clamp(20px,4vw,56px)` · section pad `clamp(80px,10vw,140px)` vert · grid gap `clamp(24px,4vw,60px)`.

**Radius:** buttons/pills/dots `999px` · cards/inputs `6px` · slider knob `999px` (52×52).
**Shadows:** only the slider knob `0 6px 20px rgba(0,0,0,.18)`. Otherwise flat/editorial.
**Transitions:** buttons 180ms ease · slider clip-path 60ms linear · hover-fade 400ms ease.

---

## 4. Sections (in order)

1. **Nav (sticky)** — mosaic logo (4 tilted squares `#B8553A`,`#6B5F52`,`#5A6450`,`#1F1A15`) + brand name. Links: Services · Réalisations · L'atelier · CTA "Demander un devis". Bg `rgba(242,237,229,.85)` + `backdrop-filter: blur(14px)`. Height **76px**, bottom border `rgba(31,26,21,.12)`.
2. **Hero — Éditorial** — grid 1.05fr/1fr. Serif H1 *"Le carrelage, posé à la main, au millimètre."* (italic terracotta on "posé à la main"). Meta row (3 figures) bottom-left. Portrait 4/5 photo right. Copy + 2 CTAs below.
3. **Strip / Marquee** — scrolling band (`scroll` 40s linear infinite), 6 services separated by terracotta `✦`. Items duplicated for seamless loop. **CSS-only.**
4. **Services (`#services`)** — grid 3×2 (→2×3→1×6 responsive), separator borders, hover bg `--bg-2`. Each card: mono number `01`–`06`, serif title, short desc, line-drawn SVG icon top-right. (1 Salle de bain · 2 Cuisine & crédence · 3 Sols intérieurs · 4 Terrasse & extérieur · 5 Mosaïque & décor · 6 Rénovation complète.)
5. **Galerie avant/après (`#realisations`)** — *main section*. Category tabs (Tous · Salle de bain · Cuisine · Sol intérieur · Terrasse · Mosaïque), pill style, active = black/white. Stage grid 1.6fr/1fr: left = **Slider** comparator, right = project card. **Slider:** central draggable handle (mouse + touch), `clip-path: inset(0 0 0 split%)` on the *after* image, white 2px separator + 52px round knob with arrows. Project card: number `01 / 05`, serif title, location w/ pin icon, description, meta grid (Surface, Durée, Matière, Finition), pagination dots + prev/next arrows. **5 demo projects** (Sion 2025 / Sierre 2024 / Verbier 2025 / Crans-Montana 2024 / Martigny 2024) — placeholders, swap for real later.
6. **Stats / Chiffres (`#chiffres`)** — 4-col grid: 180+ chantiers · 8 ans · 10 ans garantie · 48h délai devis. Giant serif numbers w/ italic terracotta suffix (`em`).
7. **Contact (`#contact`)** — dark bg `#1F1A15`, off-white text `#FBF8F2`. Grid 1fr/1.2fr: left = 4 info blocks (Téléphone, Email, Atelier, Zone); right = form in subtle-bordered card. Fields: Nom, Email, Téléphone (optional), Message — 2-col (nom/email) then full-width. Inputs: underline-only, transparent bg, serif 20px for typed content (except textarea). Validation: name required, email `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, message required. Success screen replaces form (round terracotta mark + check, serif title, short message). **+ Google Maps iframe** of atelier address (production scope).
8. **Footer** — black bg, copyright + back-to-top/contact links, padding 40px, 12px font.

---

## 5. Interactions & behaviors

- Smooth scroll on all anchor links (`html{scroll-behavior:smooth}`) — CSS, no JS.
- CTA hover `translateY(-1px)` + color change, 180ms. `.btn-arrow` hover `translateX(3px)` 200ms.
- **Slider:** drag mouse + touch, `((clientX-rect.left)/rect.width)*100` clamped 0–100, `clip-path` transition 60ms linear.
- **Gallery tabs:** reset project `idx` to 0 on category change.
- **Marquee:** items duplicated for seamless loop, 40s.

---

## 6. Architecture

### File structure
```
site-maxime/
├─ next.config.mjs        output:'export', images.unoptimized:true, trailingSlash:true
├─ package.json · tsconfig.json
├─ app/
│  ├─ layout.tsx          <html lang="fr">, next/font, metadata, schema.org JSON-LD
│  ├─ page.tsx            composes the 8 sections
│  ├─ globals.css         ported tokens + section + responsive styles (Terre only)
│  ├─ icon.svg            favicon = 4-square mosaic logo
│  ├─ sitemap.ts          → sitemap.xml on export
│  ├─ robots.ts           → robots.txt on export
│  └─ mentions-legales/page.tsx   FR legal + RGPD template (marked "à valider")
├─ components/
│  ├─ Nav.tsx · Hero.tsx · Strip.tsx · Services.tsx · Stats.tsx · Footer.tsx · LogoMark.tsx   (server)
│  ├─ Gallery.tsx         'use client' — tabs + slider drag + pagination
│  └─ Contact.tsx         'use client' — validation + Web3Forms POST + success
├─ lib/
│  ├─ projects.ts         5 demo projects data (typed)
│  └─ icons.tsx           line-drawn service SVGs
└─ public/images/         placeholder hero + projects/p{1..5}-{before,after}
```

### Server vs client split (minimize client JS)
- **Server components (static markup + CSS):** Nav (anchor links + CSS sticky/blur), Hero, Strip (CSS marquee), Services, Stats, Footer, LogoMark, layout, page, legal.
- **Client components (`'use client'`):** Gallery (state `cat`/`idx`/`split`, slider drag, tab/pagination), Contact (state `form`/`errors`/`sent`, validation, submit).

### Styling approach
Port `styles.css` verbatim where possible into `globals.css`; remove `[data-palette="stone|slate"]` blocks (keep Terre as `:root`), remove `.photo-tile pt-*` / tweaks / image-slot CSS. Keep all section + responsive rules and class names to preserve fidelity.

### Data
`lib/projects.ts` — array of `{ id, title, category, location, year, description, surface, duree, matiere, finition, before, after }`. No global state; components own local state.

---

## 7. Production checklist wiring

- **SEO:** App Router `metadata` (title, description FR targeting "carreleur Valais"/"rénovation salle de bain Sion", OpenGraph + Twitter card w/ hero image, canonical, `lang="fr"`).
- **schema.org `LocalBusiness`** JSON-LD in layout: name, address (Route de Corbaraye 1, 1966 La Place/Ayent), phone, email, `areaServed` Valais, geo (best-effort), `openingHours` placeholder.
- **Contact form delivery:** Web3Forms — client-side `fetch` POST to `https://api.web3forms.com/submit`, `access_key` from `NEXT_PUBLIC_WEB3FORMS_KEY` (placeholder + setup note in README), recipient maretrenovation@gmail.com. Honeypot field for spam. (Optional later: Cloudflare Turnstile.)
- **Legal:** `/mentions-legales` — FR mentions légales + RGPD/privacy template carrying business identity, marked **"à faire valider juridiquement"**.
- **Google Maps:** `<iframe>` embed (privacy `maps.google.com/maps?q=...&output=embed`) of atelier address inside Contact section, lazy-loaded.
- **WhatsApp:** `wa.me/41787387983` click-to-chat link (in Contact info block).
- **Favicon / OG:** `app/icon.svg` = mosaic logo; OG image from hero placeholder.
- **sitemap.ts / robots.ts:** Next metadata routes → emit static files on export.

---

## 8. Build & verification plan

- `npm run build` → static export to `out/`, **zero errors/warnings**.
- Verify (real browser — appropriate for *my* build, unlike the prototype note):
  - Form: empty → errors; valid → success screen; Web3Forms POST shape correct.
  - Slider: drag mouse + touch, clamp 0–100, after-image clip tracks handle.
  - Marquee: seamless loop, no jump.
  - Tabs: category change filters + resets to project 0.
  - Smooth scroll on nav anchors.
  - Responsive: 900 (hero/stage→1col, services→2col), 800 (nav links hidden, stats→2×2), 600 (services→1col, form→1col).
  - Token spot-check: nav 76px, container 1320px, accent `#B8553A`, H1 clamp.
- Lighthouse: SEO + perf sanity (static export should score high).

---

## 9. Out of scope (future)

- **Real photos** (replace placeholders; WebP/AVIF, optimized).
- **Mobile hamburger menu** (prototype has none; nav just hides links ≤800px).
- **Other palettes / hero variant / before-after modes** (stone/slate, full-bleed, side/hover) — dropped; recoverable from prototype source if needed.
- **CMS / blog / multi-page** growth.
- Turnstile captcha, Google Business Profile linkage.

---

## 10. Reference files (prototype, read-only — committed to repo)

Bundle copied into the repo so it survives across sessions/worktrees:
```
design/site-carrelage/
├─ README.md                                   (coding-agent instructions)
├─ chats/chat1.md                              (user ↔ design assistant transcript)
└─ project/
   ├─ index.html · styles.css · app.jsx
   ├─ components/{sections,before-after,contact,tweaks-panel}.jsx · image-slot.js
   └─ design_handoff_carrelage_landing/README.md   (full handoff spec — authoritative)
```
> **Authoritative source for fidelity:** `design/site-carrelage/project/styles.css` (all values) and
> `design/site-carrelage/project/design_handoff_carrelage_landing/README.md` (the handoff spec).
> Origin: gzipped tar from `https://api.anthropic.com/v1/design/h/1zzQ9JZmsWxQjaFNiqgq9w` (re-extractable if ever needed).
