/* global React */
const { useState, useRef, useEffect, useCallback } = React;

const PROJECTS = [
  {
    id: "p1", cat: "Salle de bain",
    title: "Douche italienne, calcaire travertin", location: "Sion · 2025",
    desc: "Démolition de la baignoire d'origine, création d'une douche à l'italienne avec receveur à la chape, faïence travertin grand format et joints epoxy gris perle.",
    meta: { Surface: "12 m²", Durée: "9 jours", Matière: "Travertin 60×120", Finition: "Mat naturel" },
    beforeClass: "pt-bathroom-before", afterClass: "pt-bathroom-after",
  },
  {
    id: "p2", cat: "Cuisine",
    title: "Crédence sur mesure, terrazzo terre", location: "Sierre · 2024",
    desc: "Crédence en terrazzo aux tons chauds posée sur toute la longueur, raccord soigné autour de la hotte et des prises encastrées.",
    meta: { Surface: "4.5 m²", Durée: "3 jours", Matière: "Terrazzo 80×80", Finition: "Adouci" },
    beforeClass: "pt-kitchen-before", afterClass: "pt-kitchen-after",
  },
  {
    id: "p3", cat: "Sol intérieur",
    title: "Grand format pierre noire, séjour & cuisine", location: "Verbier · 2025",
    desc: "Sol unifié sur 78 m² en grès cérame pierre de Bourgogne noire, format 120×120 cm. Préparation complète du support et chape allégée.",
    meta: { Surface: "78 m²", Durée: "14 jours", Matière: "Grès 120×120", Finition: "Brossé" },
    beforeClass: "pt-floor-before", afterClass: "pt-floor-after",
  },
  {
    id: "p4", cat: "Terrasse",
    title: "Terrasse sur plots, dalles grand format", location: "Crans-Montana · 2024",
    desc: "Dalles 60×60 sur plots réglables, gestion des pentes pour évacuation, encadrement bois pour transition avec la pelouse.",
    meta: { Surface: "42 m²", Durée: "6 jours", Matière: "Grès antigel", Finition: "Structurée" },
    beforeClass: "pt-terrace-before", afterClass: "pt-terrace-after",
  },
  {
    id: "p5", cat: "Mosaïque",
    title: "Mosaïque géométrique, hall d'entrée", location: "Martigny · 2024",
    desc: "Composition décorative inspirée des sols anciens valaisans, mélange de carreaux émaillés et de tesselles en grès cérame.",
    meta: { Surface: "9 m²", Durée: "5 jours", Matière: "Mosaïque mixte", Finition: "Émaillée" },
    beforeClass: "pt-mosaic-before", afterClass: "pt-mosaic-after",
  },
];

const CATEGORIES = ["Tous", "Salle de bain", "Cuisine", "Sol intérieur", "Terrasse", "Mosaïque"];

function BAFrame({ project, mode }) {
  const [split, setSplit] = useState(50);
  const frameRef = useRef(null);
  const dragging = useRef(false);

  useEffect(() => { setSplit(50); }, [project.id, mode]);

  const onMove = useCallback((clientX) => {
    if (!frameRef.current) return;
    const r = frameRef.current.getBoundingClientRect();
    const pct = ((clientX - r.left) / r.width) * 100;
    setSplit(Math.max(0, Math.min(100, pct)));
  }, []);

  useEffect(() => {
    if (mode !== "slider") return;
    const move = (e) => {
      if (!dragging.current) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      onMove(x);
      if (e.cancelable && e.touches) e.preventDefault();
    };
    const up = () => { dragging.current = false; };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", up);
    };
  }, [mode, onMove]);

  const onDown = (e) => {
    dragging.current = true;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    onMove(x);
  };

  const Tile = ({ cls, label, slotId }) => (
    <>
      <image-slot id={slotId} placeholder={`${label} — ${project.title}`}
                  style={{position: 'absolute', inset: 0, zIndex: 1}}></image-slot>
      <div className={`photo-tile ${cls}`} style={{position: 'absolute', inset: 0, zIndex: 0}}>
        <span>{label}</span>
      </div>
    </>
  );

  if (mode === "side") {
    return (
      <div className="ba-frame mode-side">
        <div className="ba-img">
          <span className="ba-label left">Avant</span>
          <Tile cls={project.beforeClass} label="Avant" slotId={`${project.id}-before-side`} />
        </div>
        <div className="ba-img">
          <span className="ba-label left">Après</span>
          <Tile cls={project.afterClass} label="Après" slotId={`${project.id}-after-side`} />
        </div>
      </div>
    );
  }

  if (mode === "hover") {
    return (
      <div className="ba-frame mode-hover">
        <span className="ba-label left">Avant</span>
        <span className="ba-label right">Après</span>
        <div className="ba-img ba-img-before">
          <Tile cls={project.beforeClass} label="Avant" slotId={`${project.id}-before-h`} />
        </div>
        <div className="ba-img ba-img-after">
          <Tile cls={project.afterClass} label="Après" slotId={`${project.id}-after-h`} />
        </div>
      </div>
    );
  }

  // slider mode (default)
  return (
    <div className="ba-frame mode-slider" ref={frameRef} style={{ "--split": `${split}%` }}>
      <span className="ba-label left">Avant</span>
      <span className="ba-label right">Après</span>
      <div className="ba-img ba-img-before">
        <Tile cls={project.beforeClass} label="Avant" slotId={`${project.id}-before-s`} />
      </div>
      <div className="ba-img ba-img-after">
        <Tile cls={project.afterClass} label="Après" slotId={`${project.id}-after-s`} />
      </div>
      <div className="ba-handle" aria-hidden="true"></div>
      <div className="ba-knob" onMouseDown={onDown} onTouchStart={onDown} role="slider"
           aria-valuenow={Math.round(split)} aria-label="Glisser pour comparer"></div>
    </div>
  );
}

function Gallery({ mode = "slider" }) {
  const [cat, setCat] = useState("Tous");
  const [idx, setIdx] = useState(0);
  const filtered = cat === "Tous" ? PROJECTS : PROJECTS.filter(p => p.cat === cat);
  const project = filtered[Math.min(idx, filtered.length - 1)] || PROJECTS[0];

  useEffect(() => { setIdx(0); }, [cat]);

  const prev = () => setIdx(i => (i - 1 + filtered.length) % filtered.length);
  const next = () => setIdx(i => (i + 1) % filtered.length);

  return (
    <section className="gallery section-pad" id="realisations">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="tag-line">Réalisations · Avant / Après</div>
            <h2 className="section-title">
              Le travail<br /><em>parle de lui-même.</em>
            </h2>
          </div>
          <p className="section-lede">
            Glissez la poignée pour comparer l'état d'origine et le résultat final.
            Chaque projet est traité comme une pièce signature — préparation, pose, finitions.
          </p>
        </div>

        <div className="ba-tabs">
          {CATEGORIES.map(c => (
            <button key={c} className={`ba-tab ${c === cat ? 'active' : ''}`}
                    onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>

        <div className="ba-stage">
          <BAFrame project={project} mode={mode} key={project.id + mode} />

          <div className="ba-info-card">
            <div className="ba-info-num">
              {String(filtered.indexOf(project) + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
            </div>
            <h3 className="ba-info-title">{project.title}</h3>
            <div className="ba-info-loc">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 22s-7-7.58-7-13a7 7 0 0114 0c0 5.42-7 13-7 13z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
              {project.location}
            </div>
            <p className="ba-info-desc">{project.desc}</p>

            <dl className="ba-info-grid">
              {Object.entries(project.meta).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>

            <div className="ba-nav">
              <div className="ba-nav-dots">
                {filtered.map((p, i) => (
                  <span key={p.id} className={`ba-dot ${p.id === project.id ? 'active' : ''}`}
                        onClick={() => setIdx(i)}></span>
                ))}
              </div>
              <div className="ba-arrows">
                <button className="ba-arrow" onClick={prev} aria-label="Précédent">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M19 12H5M11 6l-6 6 6 6"/>
                  </svg>
                </button>
                <button className="ba-arrow" onClick={next} aria-label="Suivant">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M5 12h14M13 6l6 6-6 6"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Gallery });
