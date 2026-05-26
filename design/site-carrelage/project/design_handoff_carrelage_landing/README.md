# Handoff — Site vitrine *Maxime Maret Carrelage Sàrl*

## Aperçu / Overview

Landing page one-pager pour un carreleur indépendant basé en Valais (Suisse).
Objectif principal : **mettre en valeur les photos avant/après** dans une galerie interactive, dans un cadre professionnel et chaleureux, avec un formulaire de contact en fin de page.

Langue : français uniquement.

---

## À propos des fichiers de design / About the design files

Les fichiers dans `source/` sont des **références de design produites en HTML/CSS/React (Babel inline)** — ce sont des prototypes qui montrent l'apparence et le comportement souhaités, **pas du code de production à copier tel quel**.

La tâche du développeur est de **recréer ces designs dans l'environnement cible** du projet (Next.js, Astro, Nuxt, WordPress, ou autre) en utilisant les patterns, le système de design et les conventions déjà en place dans ce codebase. Si aucun environnement n'existe encore, choisir le framework le plus adapté — pour un site vitrine d'artisan, **Astro** ou **Next.js statique** sont d'excellents choix (SEO, performance, formulaire serverless).

## Fidélité / Fidelity

**Haute fidélité (hifi)** — les maquettes sont pixel-perfect : couleurs finales, typographie finale, espacements, micro-interactions, états de formulaire. Le développeur doit recréer fidèlement le rendu visuel.

---

## Identité

- **Nom** : Maxime Maret Carrelage Sàrl
- **Adresse atelier** : Route de Corbaraye 1, 1966 La Place (Ayent), Valais
- **Téléphone** : +41 78 738 79 83
- **Email** : maretrenovation@gmail.com
- **Zone d'intervention** : tout le Valais (Sion, Sierre, Martigny, Crans-Montana, Verbier, vallées)

---

## Sections (dans l'ordre)

### 1. Navigation (sticky)
- Logo en mosaïque (4 carrés inclinés, couleurs `#B8553A`, `#6B5F52`, `#5A6450`, `#1F1A15`) + nom de marque
- Liens : Services · Réalisations · L'atelier · CTA "Demander un devis"
- Fond : `rgba(242, 237, 229, 0.85)` avec `backdrop-filter: blur(14px)`
- Hauteur 76 px, bordure basse `rgba(31,26,21,0.12)`

### 2. Hero (deux variantes)
- **Éditorial** (par défaut) : grille 1.05fr / 1fr, titre serif géant "Le carrelage, *posé à la main,* au millimètre." (italic terracotta sur "posé à la main"), méta en bas (3 chiffres), photo portrait 4/5 à droite, copy + 2 CTA en dessous.
- **Pleine page** : photo full-bleed 86vh avec overlay sombre, contenu en bas.

### 3. Strip / Marquee
Bande défilante (animation `scroll` 40s linear infinite) listant les 6 services séparés par `✦` terracotta.

### 4. Services (`#services`)
Grille 3×2 (responsive 2×3 puis 1×6), bordures séparatrices, hover background `--bg-2`.
Chaque carte : numéro mono `01`–`06`, titre serif, description courte, icône SVG line-drawn en haut à droite.
1. Salle de bain · 2. Cuisine & crédence · 3. Sols intérieurs · 4. Terrasse & extérieur · 5. Mosaïque & décor · 6. Rénovation complète.

### 5. Galerie avant/après (`#realisations`) — section principale
- Tabs de catégorie (Tous · Salle de bain · Cuisine · Sol intérieur · Terrasse · Mosaïque), pill-style avec état actif noir/blanc
- Stage en grille 1.6fr / 1fr : à gauche le cadre comparatif, à droite la fiche projet
- **3 modes de présentation** (sélectionnables via Tweaks) :
  - `slider` — poignée centrale draggable (mouse + touch), `clip-path: inset(0 0 0 split%)` sur l'image *après*, séparateur blanc 2px + bouton rond 52px avec flèches
  - `side` — deux colonnes côte à côte avec gap 8px
  - `hover` — image *après* en `opacity: 0` qui passe à 1 au survol, hint "Survoler pour voir le résultat"
- Fiche projet : numéro `01 / 05`, titre serif, location avec icône pin, description, grille meta (Surface, Durée, Matière, Finition), dots de pagination + flèches précédent/suivant
- 5 projets de démo (à remplacer par les vrais) : Sion 2025 / Sierre 2024 / Verbier 2025 / Crans-Montana 2024 / Martigny 2024

### 6. Stats / Chiffres (`#chiffres`)
Grille 4 colonnes : 180+ chantiers · 8 ans · 10 ans garantie · 48h délai devis.
Chiffres serif géants avec suffixe italique terracotta (`em`).

### 7. Contact (`#contact`) — fond sombre
- Fond `#1F1A15`, texte blanc cassé `#FBF8F2`
- Grille 1fr / 1.2fr : infos à gauche (4 blocs : Téléphone, Email, Atelier, Zone), formulaire à droite dans un encart avec bordure subtile
- Champs : Nom, Email, Téléphone (optionnel), Message libre — sur 2 colonnes (nom/email), puis pleine largeur
- Style des inputs : underline-only, fond transparent, font serif 20px pour le contenu saisi (sauf textarea)
- Validation côté client : nom requis, email requis + regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, message requis
- Écran de succès remplace le formulaire (mark rond terracotta + check, titre serif, message court)

### 8. Footer
Fond noir, copyright + liens retour haut/contact, padding 40px, font 12px.

---

## Interactions & comportements

- **Smooth scroll** sur tous les liens d'ancre (`html { scroll-behavior: smooth }`)
- **Hover sur CTA** : `transform: translateY(-1px)` + changement de couleur, transition 180ms
- **Hover sur flèche `.btn-arrow`** : `translateX(3px)` 200ms
- **Slider avant/après** : drag mouse + touch, calcul `((clientX - rect.left) / rect.width) * 100`, clampé 0-100, transition `clip-path 60ms linear`
- **Tabs galerie** : reset de l'index projet à 0 quand on change de catégorie
- **Marquee** : duplication des items pour boucle sans saut, durée 40s

---

## Design tokens

### Palettes (3 disponibles via Tweaks)

**Terre (défaut)**
```css
--bg: #F2EDE5;
--bg-2: #E8E0D3;
--bg-3: #DCD2C1;
--ink: #1F1A15;
--ink-2: #3A322A;
--muted: #6B5F52;
--line: rgba(31, 26, 21, 0.12);
--line-strong: rgba(31, 26, 21, 0.22);
--accent: #B8553A;         /* terracotta */
--accent-deep: #8E3F2A;
--accent-soft: #E9C9BC;
--white: #FBF8F2;
```

**Pierre / Mousse** — bg `#EDEAE4`, accent `#5A6450` (vert mousse)
**Ardoise / Bleu** — bg `#ECE9E4`, accent `#2D4A6B` (bleu ardoise)

### Typographie
- **Display** : `"Instrument Serif", "EB Garamond", Georgia, serif` — pour titres, chiffres, valeurs de formulaire
- **UI / Sans** : `"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` — pour body, boutons, lede
- **Mono** : `"Geist Mono", ui-monospace, "SF Mono", Menlo, monospace` — pour eyebrows, labels, numéros

Échelle :
- H1 hero : `clamp(48px, 7.5vw, 112px)`, line-height 0.96, letter-spacing -0.025em
- H2 section : `clamp(36px, 5vw, 64px)`, line-height 1.02, letter-spacing -0.02em
- Lede : 16px, line-height 1.6, max-width 520px
- Eyebrow : 11px mono, letter-spacing 0.18em, uppercase, couleur `--muted`
- Body : 14-16px sans, line-height 1.55

### Espacements
- Container max-width : 1320px
- Gutter horizontal : `clamp(20px, 4vw, 56px)`
- Padding section : `clamp(80px, 10vw, 140px)` vertical
- Gap grilles : `clamp(24px, 4vw, 60px)`

### Border radius
- Boutons / pills / dots : 999px
- Cartes / inputs : 6px
- Knob slider : 999px (52×52)

### Shadows
- Knob slider : `0 6px 20px rgba(0,0,0,0.18)`
- Pas d'autres ombres — l'esthétique reste plate et éditoriale

### Transitions
- Hover boutons : 180ms ease
- Slider clip-path : 60ms linear
- Hover fade après : 400ms ease

---

## Assets / photos

**Toutes les photos du site sont actuellement des placeholders.** Le composant `<image-slot>` (web component) permet au client de **drag & drop** ses vraies photos dans chaque emplacement — l'image est ensuite persistée localement.

Emplacements à remplir :
- `hero-photo` (ou `hero-bleed` si variante pleine page) — photo signature
- Pour chaque projet `p1`–`p5` : 2 photos (avant + après) × 3 modes = `{id}-before-s/h/side` et `{id}-after-s/h/side`

Recommandation pour la production : remplacer le `<image-slot>` par de vraies balises `<img>` avec photos optimisées (WebP/AVIF, lazy loading, dimensions explicites pour éviter CLS), idéalement servies via un CDN ou un dossier `public/images/projects/`.

Polices : importer **Instrument Serif** + **Geist** depuis Google Fonts (lien dans le `<head>`).

---

## State management

L'app est entièrement côté client, pas de backend pour le moment.

État principal (React `useState`) :
- `palette`, `heroVariant`, `beforeAfterMode`, `fontDisplay` — persistés via le mécanisme de tweaks (à supprimer en production, garder une seule version validée)
- Galerie : `cat` (catégorie active), `idx` (index du projet dans la liste filtrée), `split` (% du slider 0–100)
- Formulaire : `form` (nom, email, tel, message), `errors`, `sent`

**Pour la production**, le formulaire de contact doit envoyer à un endpoint serverless. Options recommandées en Suisse :
- **Formspree** ou **Web3Forms** (simple, RGPD ok si hébergé EU)
- **Resend** ou **SendGrid** via Next.js API route / Astro endpoint
- Captcha léger type Cloudflare Turnstile pour éviter le spam

---

## SEO / production checklist

À implémenter dans le projet final :
- [ ] Title + meta description en français, ciblés "carreleur Valais", "rénovation salle de bain Sion", etc.
- [ ] Schema.org `LocalBusiness` avec adresse, téléphone, zone d'intervention
- [ ] Open Graph + Twitter Card avec image hero
- [ ] Sitemap + robots.txt
- [ ] Page mentions légales / RGPD (obligatoire avec formulaire)
- [ ] Google Business Profile + Google Maps embed dans la section contact
- [ ] Lien WhatsApp Click-to-Chat (Suisse alémanique surtout) — optionnel
- [ ] Favicon + apple-touch-icon dérivés du logo mosaïque

---

## Fichiers de référence

```
source/
├── index.html              ← shell HTML, imports React/Babel + Google Fonts
├── styles.css              ← tous les styles (tokens, sections, responsive)
├── app.jsx                 ← composant racine + tweaks
└── components/
    ├── sections.jsx        ← Nav, Hero, Strip, Services, Stats, LogoMark
    ├── before-after.jsx    ← Gallery + BAFrame (3 modes) + données projets
    ├── contact.jsx         ← Contact + Footer + validation formulaire
    ├── image-slot.js       ← web component pour le drag & drop d'images (à remplacer en prod)
    └── tweaks-panel.jsx    ← panneau de tweaks (à supprimer en production)
```

À supprimer pour la production :
- `tweaks-panel.jsx` et tout le bloc tweaks dans `app.jsx`
- `image-slot.js` (remplacer par de vraies `<img>`)
- Les classes `photo-tile pt-*` et `.ph` dans `styles.css` (placeholders colorés)

---

## Responsive breakpoints

- `≤ 900px` : hero passe en 1 colonne, ba-stage passe en 1 colonne, services passent en 2 colonnes
- `≤ 800px` : nav masque les liens (garde seulement le CTA), stats passent en 2×2
- `≤ 600px` : services passent en 1 colonne, formulaire passe en 1 colonne

Aucun menu mobile (hamburger) n'a été implémenté — à ajouter en production.
