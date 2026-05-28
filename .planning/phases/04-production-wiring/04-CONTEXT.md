# Phase 4: Production Wiring - Context

**Gathered:** 2026-05-28
**Status:** Ready for planning
**Source:** Approved spec + Phases 1–3 (authored directly — decisions pre-locked)

<domain>
## Phase Boundary

Make the exported site **launch-ready**: SEO/social metadata, schema.org `LocalBusiness` JSON-LD, sitemap + robots, favicon, Google Maps embed in Contact, French legal/RGPD page, and a final clean `next build` with Lighthouse sanity. Once Phase 4 ships, the site is publishable on any static host.

**Covers reqs:** SEO-01, SEO-02, SEO-03, SEO-04, CONT-07, LEGAL-01, BUILD-02.

**Deferred (NOT this phase):** Real project photos + next/image swap (v2). Mobile hamburger menu (v2). Cloudflare Turnstile captcha (out of scope).
</domain>

<decisions>
## Implementation Decisions (LOCKED)

### SEO metadata (SEO-01) — `app/layout.tsx`
Replace the current minimal `metadata` with an App-Router `Metadata` object:
- `metadataBase`: `new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://maxime-maret-carrelage.ch')` — placeholder domain; real domain when known.
- `title`: `{ default: 'Maxime Maret Carrelage Sàrl — Carreleur en Valais', template: '%s | Maxime Maret Carrelage' }`
- `description`: French, targeting "carreleur Valais" / "rénovation salle de bain Sion": *"Pose de carrelage, mosaïque, salles de bain, cuisines et terrasses dans tout le Valais (Sion, Sierre, Martigny, Crans-Montana, Verbier). Travail soigné, devis gratuit en 48 h."*
- `openGraph`: type `'website'`, `locale: 'fr_CH'`, `siteName`, `title`, `description`, `images: [{ url: '/images/hero-portrait.svg', width: 1200, height: 630, alt: '...' }]`.
- `twitter`: `card: 'summary_large_image'`, same title/description/images.
- `alternates`: `{ canonical: '/' }`.
- `robots`: `{ index: true, follow: true }`.
- `keywords`: French — `['carreleur Valais', 'pose carrelage Sion', 'rénovation salle de bain', 'carreleur Sierre', 'mosaïque Valais', 'carreleur Martigny']`.

### schema.org LocalBusiness JSON-LD (SEO-02) — in `app/layout.tsx`
Inject a `<script type="application/ld+json">` inside the body (or before `</head>` via `dangerouslySetInnerHTML`) with this object:
```jsonc
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Maxime Maret Carrelage Sàrl",
  "image": "/images/hero-portrait.svg",
  "telephone": "+41787387983",
  "email": "maretrenovation@gmail.com",
  "url": "https://maxime-maret-carrelage.ch",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Route de Corbaraye 1",
    "addressLocality": "La Place (Ayent)",
    "postalCode": "1966",
    "addressRegion": "Valais",
    "addressCountry": "CH"
  },
  "areaServed": [{ "@type": "AdministrativeArea", "name": "Valais" }, "Sion", "Sierre", "Martigny", "Crans-Montana", "Verbier"],
  "priceRange": "$$",
  "openingHoursSpecification": [{ "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "08:00", "closes": "18:00" }]
}
```
Render via React: `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />` placed just before `{children}` in the body (safe — the JSON is fully static, no user input).

### Favicon (SEO-04) — `app/icon.svg`
Create `app/icon.svg` containing the 4-square mosaic logo (32×32 viewbox, squares colored `#B8553A`,`#6B5F52`,`#5A6450`,`#1F1A15`, slightly tilted to match `LogoMark.tsx`). Next App Router auto-serves it as the favicon. Optional: also `app/apple-icon.svg` (180×180) for iOS.

### Sitemap + robots (SEO-03) — Next metadata routes
- `app/sitemap.ts` exporting a default function returning `[{ url: base + '/', lastModified, changeFrequency: 'monthly', priority: 1 }, { url: base + '/mentions-legales', lastModified, changeFrequency: 'yearly', priority: 0.3 }]` where `base = process.env.NEXT_PUBLIC_SITE_URL || 'https://maxime-maret-carrelage.ch'`. Next emits `sitemap.xml` on static export.
- `app/robots.ts` exporting a default function returning `{ rules: [{ userAgent: '*', allow: '/' }], sitemap: base + '/sitemap.xml' }`. Emits `robots.txt`.
- Static export support: confirmed in Next 16 (metadata routes generate at build time).

### Legal page (LEGAL-01) — `app/mentions-legales/page.tsx`
French *Mentions légales* + RGPD/privacy template. Server component. Sections:
1. **Éditeur du site** — Maxime Maret Carrelage Sàrl, atelier Route de Corbaraye 1, 1966 La Place (Ayent), Valais. Tél +41 78 738 79 83 · Email maretrenovation@gmail.com.
2. **Directeur de la publication** — Maxime Maret.
3. **Hébergement** — *à compléter selon l'hébergeur retenu (Vercel, Netlify, OVH, Infomaniak, …)*.
4. **Propriété intellectuelle** — © Maxime Maret Carrelage Sàrl. Photos, textes, logo : reproduction interdite sans autorisation écrite.
5. **Protection des données (RGPD/nLPD)** — Le formulaire de contact collecte nom, e-mail, téléphone (optionnel) et message uniquement pour répondre à la demande. Données transmises via Web3Forms (https://web3forms.com), conservées le temps nécessaire au traitement de la demande puis supprimées. Pas de cookies de suivi, pas d'analytics tiers, pas de profilage. Droits d'accès, de rectification et de suppression : écrire à maretrenovation@gmail.com.
6. **Cookies** — Aucun cookie tiers. (Site statique sans tracking.)
7. **Loi applicable** — Droit suisse, for à Sion (Valais).

Mark the page top with a visible *"Modèle à faire valider juridiquement avant publication"* notice. Layout reuses Nav + Footer + the existing `.section-pad`/typography classes. Include a `<a href="/">← Retour</a>` link.

### Google Maps embed (CONT-07) — edit `components/Contact.tsx`
Add a `<MapEmbed>` (inline iframe, or a tiny sub-component) inside the Contact section's left info column (below the 4 info blocks) OR as a standalone block under the section title.
- Use the **privacy-friendly Google Maps embed** (no API key needed): `https://maps.google.com/maps?q=Route+de+Corbaraye+1+1966+Ayent+Valais&hl=fr&output=embed`.
- `<iframe>` with `loading="lazy"`, `referrerPolicy="no-referrer-when-downgrade"`, `width="100%"`, `height={260}`, `style={{ border: 0, borderRadius: 8 }}`, `title="Atelier — Route de Corbaraye 1, Ayent"`.
- Wrap in a div with a small label "Atelier" (eyebrow style).

### Lighthouse-ready build (BUILD-02)
- `next build` exits 0 with no warnings; `out/` contains `index.html`, `mentions-legales/index.html`, `sitemap.xml`, `robots.txt`, favicon assets.
- Verify (no Lighthouse CLI required; use static grep evidence): exported HTML contains `<title>`, `<meta name="description"`, `og:`, `twitter:`, the JSON-LD script, favicon link, canonical link. `out/sitemap.xml` lists `/` and `/mentions-legales`. `out/robots.txt` allows all + references sitemap.

### Discipline
- React 19 / Next 16, static export. Layout already exists — EDIT, don't rewrite from scratch. Do NOT touch the existing font wiring, `<html lang="fr">`, or globals.css import.
- Escape French apostrophes in JSX. No @ts-ignore, no ignore-build flags.
- Add `NEXT_PUBLIC_SITE_URL=https://maxime-maret-carrelage.ch` (with a comment) to the existing `.env.example` so the canonical/OG/sitemap base URL is overridable per deployment.
</decisions>

<canonical_refs>
- `.planning/phases/04-production-wiring/04-CONTEXT.md` (this file).
- `app/layout.tsx` — current minimal metadata, font wiring (DO NOT BREAK).
- `app/page.tsx`, `components/Contact.tsx`, `components/LogoMark.tsx`.
- `design/site-carrelage/project/design_handoff_carrelage_landing/README.md` §SEO / production checklist.
- `.env.example` — append the new variable.
- `.planning/REQUIREMENTS.md` (SEO/CONT-07/LEGAL/BUILD-02 reqs).
</canonical_refs>

<specifics>
## Specific Ideas
- Suggested split (coarse, ≤3 plans): **Plan 1** = SEO metadata + JSON-LD + favicon + sitemap.ts + robots.ts (SEO-01..04). **Plan 2** = /mentions-legales page (LEGAL-01). **Plan 3** = Google Maps iframe in Contact + final build smoke (CONT-07 + BUILD-02). Planner may merge 2+3.
- Final build verification: `npm run build` exit 0; `out/index.html` contains "carreleur Valais" + `application/ld+json` + `og:title`; `out/sitemap.xml` and `out/robots.txt` exist; `out/mentions-legales/index.html` exists.
</specifics>

<deferred>
## Deferred Ideas
- Real domain / DNS / hosting setup → outside code scope.
- Cloudflare Turnstile captcha → out of scope (honeypot only).
- Real project photos / next/image swap → v2.
- Mobile hamburger menu → v2.
</deferred>

---

*Phase: 04-production-wiring*
*Context authored: 2026-05-28 from approved spec + Phases 1–3*
