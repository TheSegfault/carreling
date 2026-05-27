const SERVICES = [
  {
    n: "01", name: "Salle de bain",
    desc: "Création et rénovation complète : douches à l'italienne, faïence, sols antidérapants, étanchéité.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M3 13h18M5 13V8a3 3 0 0 1 6 0M5 13v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M7 19l-1 2M17 19l1 2"/>
      </svg>
    ),
  },
  {
    n: "02", name: "Cuisine & crédence",
    desc: "Crédences sur mesure, sols résistants, raccords parfaits avec la menuiserie existante.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 10h18M9 4v6M15 4v6M3 16h18"/>
      </svg>
    ),
  },
  {
    n: "03", name: "Sols intérieurs",
    desc: "Grand format, terrazzo, grès cérame imitation pierre ou bois. Préparation de support comprise.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/>
        <rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/>
      </svg>
    ),
  },
  {
    n: "04", name: "Terrasse & extérieur",
    desc: "Dalles sur plots, grès antigel, escaliers et margelles. Pour chalets et villas du Valais.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M3 20h18M3 17h18M3 14h18M5 14l2-9h10l2 9"/>
      </svg>
    ),
  },
  {
    n: "05", name: "Mosaïque & décor",
    desc: "Pose décorative, motifs géométriques, mélanges de formats. Le carrelage comme matière.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/>
      </svg>
    ),
  },
  {
    n: "06", name: "Rénovation complète",
    desc: "Coordination du chantier : démolition, étanchéité, pose, finitions. Une seule entreprise, un seul interlocuteur.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M14 4l6 6-10 10H4v-6L14 4zM12 6l6 6"/>
      </svg>
    ),
  },
];

export default function Services() {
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
