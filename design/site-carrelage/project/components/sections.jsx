/* global React */
const { useState, useEffect, useRef } = React;

/* ===========================================================
   Logo mark — simple mosaic diamond (original, not a recreation)
   =========================================================== */
function LogoMark() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <g transform="translate(24 24) rotate(45)">
        <rect x="-15" y="-15" width="14" height="14" fill="#B8553A" rx="1.5" />
        <rect x="1"   y="-15" width="14" height="14" fill="#6B5F52" rx="1.5" />
        <rect x="-15" y="1"   width="14" height="14" fill="#5A6450" rx="1.5" />
        <rect x="1"   y="1"   width="14" height="14" fill="#1F1A15" rx="1.5" />
      </g>
    </svg>
  );
}

/* ===========================================================
   NAV
   =========================================================== */
function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a className="brand" href="#top">
          <div className="brand-mark"><LogoMark /></div>
          <div>
            <div className="brand-name">Maxime Maret</div>
            <div className="brand-sub">Carrelage Sàrl · Valais</div>
          </div>
        </a>
        <nav className="nav-links">
          <a href="#services">Services</a>
          <a href="#realisations">Réalisations</a>
          <a href="#chiffres">L'atelier</a>
          <a href="#contact" className="nav-cta">
            Demander un devis
            <span style={{fontSize: '14px'}}>→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ===========================================================
   HERO
   =========================================================== */
function Hero({ variant = "editorial" }) {
  if (variant === "full-bleed") {
    return (
      <section className="hero" data-variant="full-bleed" id="top">
        <div className="hero-bleed">
          <image-slot id="hero-bleed" placeholder="Photo principale — chantier signature, vue large"
            shape="rect" style={{position: 'absolute', inset: 0}}>
          </image-slot>
          <div className="photo-tile pt-hero" style={{position: 'absolute', inset: 0, zIndex: 0}}>
            <span>Photo principale</span>
          </div>
          <div className="hero-bleed-content">
            <div className="tag-line">Carreleur · Valais · Suisse romande</div>
            <h1 className="hero-title">
              Le carrelage,<br />
              <em>posé à la main,</em><br />
              au millimètre près.
            </h1>
            <p className="hero-copy">
              Salles de bain, cuisines et rénovations complètes en Valais.
              Chaque chantier est traité comme une pièce unique — matière, joint, lumière.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                Demander un devis<span className="btn-arrow">→</span>
              </a>
              <a href="#realisations" className="btn btn-ghost">
                Voir les réalisations
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="hero" data-variant="editorial" id="top">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="tag-line">Carreleur · Valais · Depuis 2017</div>
            <h1 className="hero-title">
              Le carrelage,<br />
              <em>posé à la main,</em><br />
              au millimètre.
            </h1>
            <div className="hero-meta">
              <div>
                Chantiers livrés
                <strong>180+</strong>
              </div>
              <div>
                Zone d'intervention
                <strong>Tout le Valais</strong>
              </div>
              <div>
                Devis
                <strong>Gratuit · 48h</strong>
              </div>
            </div>
          </div>
          <div className="hero-side">
            <div className="hero-photo">
              <image-slot id="hero-photo"
                placeholder="Photo signature — un détail soigné, plan serré"
                style={{position: 'absolute', inset: 0}}>
              </image-slot>
              <div className="photo-tile pt-hero" style={{position: 'absolute', inset: 0, zIndex: 0}}>
                <span>Photo signature</span>
              </div>
            </div>
            <p className="hero-copy">
              Salles de bain, cuisines et rénovations complètes.
              Chaque chantier traité comme une pièce unique — matière, joint, lumière.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                Demander un devis<span className="btn-arrow">→</span>
              </a>
              <a href="#realisations" className="btn btn-ghost">
                Voir les réalisations
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===========================================================
   STRIP (marquee under hero)
   =========================================================== */
function Strip() {
  const items = [
    "Salles de bain", "Cuisines & crédences", "Sols intérieurs",
    "Terrasses & extérieurs", "Mosaïque & pose décorative", "Rénovations complètes",
  ];
  const doubled = [...items, ...items];
  return (
    <div className="strip">
      <div className="strip-track">
        {doubled.map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}

/* ===========================================================
   SERVICES
   =========================================================== */
const SERVICES = [
  {
    n: "01", name: "Salle de bain",
    desc: "Création et rénovation complète : douches à l'italienne, faïence, sols antidérapants, étanchéité.",
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M3 13h18M5 13V8a3 3 0 0 1 6 0M5 13v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M7 19l-1 2M17 19l1 2"/>
    </svg>),
  },
  {
    n: "02", name: "Cuisine & crédence",
    desc: "Crédences sur mesure, sols résistants, raccords parfaits avec la menuiserie existante.",
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 10h18M9 4v6M15 4v6M3 16h18"/>
    </svg>),
  },
  {
    n: "03", name: "Sols intérieurs",
    desc: "Grand format, terrazzo, grès cérame imitation pierre ou bois. Préparation de support comprise.",
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/>
      <rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/>
    </svg>),
  },
  {
    n: "04", name: "Terrasse & extérieur",
    desc: "Dalles sur plots, grès antigel, escaliers et margelles. Pour chalets et villas du Valais.",
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M3 20h18M3 17h18M3 14h18M5 14l2-9h10l2 9"/>
    </svg>),
  },
  {
    n: "05", name: "Mosaïque & décor",
    desc: "Pose décorative, motifs géométriques, mélanges de formats. Le carrelage comme matière.",
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/>
    </svg>),
  },
  {
    n: "06", name: "Rénovation complète",
    desc: "Coordination du chantier : démolition, étanchéité, pose, finitions. Une seule entreprise, un seul interlocuteur.",
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M14 4l6 6-10 10H4v-6L14 4zM12 6l6 6"/>
    </svg>),
  },
];

function Services() {
  return (
    <section className="services section-pad" id="services">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="tag-line">Services</div>
            <h2 className="section-title">
              Six savoir-faire,<br /><em>une seule exigence.</em>
            </h2>
          </div>
          <p className="section-lede">
            De la salle de bain familiale au sol grand format pour villa,
            chaque projet est étudié pour durer — préparation du support,
            choix des matériaux, finitions des joints et raccords.
          </p>
        </div>

        <div className="svc-grid">
          {SERVICES.map((s) => (
            <div className="svc-item" key={s.n}>
              <div className="svc-icon">{s.icon}</div>
              <div className="svc-num">{s.n}</div>
              <div className="svc-name">{s.name}</div>
              <div className="svc-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===========================================================
   STATS
   =========================================================== */
function Stats() {
  return (
    <section className="stats" id="chiffres">
      <div className="container">
        <div className="stats-grid">
          <div className="stat">
            <div className="stat-num">180<em>+</em></div>
            <div className="stat-label">Chantiers livrés dans tout le Valais</div>
          </div>
          <div className="stat">
            <div className="stat-num">8<em> ans</em></div>
            <div className="stat-label">D'expérience comme indépendant</div>
          </div>
          <div className="stat">
            <div className="stat-num">10<em> ans</em></div>
            <div className="stat-label">De garantie sur l'étanchéité des douches</div>
          </div>
          <div className="stat">
            <div className="stat-num">48<em>h</em></div>
            <div className="stat-label">Délai moyen pour un devis détaillé</div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Nav, Hero, Strip, Services, Stats, LogoMark });
