'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { PROJECTS, CATEGORIES, Project } from '@/lib/projects';

export default function Gallery() {
  const [cat, setCat] = useState<string>('Tous');
  const [idx, setIdx] = useState<number>(0);
  const [split, setSplit] = useState<number>(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef<boolean>(false);

  const filtered: Project[] = cat === 'Tous' ? PROJECTS : PROJECTS.filter(p => p.cat === cat);
  const project: Project = filtered[Math.min(idx, filtered.length - 1)] ?? PROJECTS[0];

  useEffect(() => { setIdx(0); }, [cat]);
  useEffect(() => { setSplit(50); }, [project.id]);

  const onMove = useCallback((clientX: number) => {
    if (!frameRef.current) return;
    const r = frameRef.current.getBoundingClientRect();
    const pct = ((clientX - r.left) / r.width) * 100;
    setSplit(Math.max(0, Math.min(100, pct)));
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current) return;
      const x = (e as TouchEvent).touches
        ? (e as TouchEvent).touches[0].clientX
        : (e as MouseEvent).clientX;
      onMove(x);
      if (e.cancelable && (e as TouchEvent).touches) e.preventDefault();
    };
    const up = () => { dragging.current = false; };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    window.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('touchmove', move);
      window.removeEventListener('touchend', up);
    };
  }, [onMove]);

  const onDown = (e: React.MouseEvent | React.TouchEvent) => {
    dragging.current = true;
    const x = (e as React.TouchEvent).touches
      ? (e as React.TouchEvent).touches[0].clientX
      : (e as React.MouseEvent).clientX;
    onMove(x);
  };

  const prev = () => setIdx(i => (i - 1 + filtered.length) % filtered.length);
  const next = () => setIdx(i => (i + 1) % filtered.length);

  return (
    <section className="gallery section-pad" id="realisations">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="tag-line">{'Réalisations · Avant / Après'}</div>
            <h2 className="section-title">
              {'Le travail'}<br /><em>{'parle de lui-même.'}</em>
            </h2>
          </div>
          <p className="section-lede">
            {'Glissez la poignée pour comparer l’état d’origine et le résultat final. Chaque projet est traité comme une pièce signature — préparation, pose, finitions.'}
          </p>
        </div>

        <div className="ba-tabs">
          {CATEGORIES.map(c => (
            <button
              key={c}
              className={`ba-tab${c === cat ? ' active' : ''}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="ba-stage">
          <div
            className="ba-frame mode-slider"
            ref={frameRef}
            style={{ '--split': `${split}%` } as React.CSSProperties}
          >
            <span className="ba-label left">Avant</span>
            <span className="ba-label right">{'Après'}</span>
            <div className="ba-img ba-img-before">
              <img
                src={project.beforeImg}
                alt={`Avant — ${project.title}`}
                width={800}
                height={500}
              />
            </div>
            <div className="ba-img ba-img-after">
              <img
                src={project.afterImg}
                alt={`Après — ${project.title}`}
                width={800}
                height={500}
              />
            </div>
            <div className="ba-handle" aria-hidden="true" />
            <div
              className="ba-knob"
              onMouseDown={onDown}
              onTouchStart={onDown}
              role="slider"
              aria-valuenow={Math.round(split)}
              aria-label="Glisser pour comparer"
            />
          </div>

          <div className="ba-info-card">
            <div className="ba-info-num">
              {String(filtered.indexOf(project) + 1).padStart(2, '0')}{' / '}{String(filtered.length).padStart(2, '0')}
            </div>
            <h3 className="ba-info-title">{project.title}</h3>
            <div className="ba-info-loc">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 22s-7-7.58-7-13a7 7 0 0114 0c0 5.42-7 13-7 13z" />
                <circle cx="12" cy="9" r="2.5" />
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
                  <span
                    key={p.id}
                    className={`ba-dot${p.id === project.id ? ' active' : ''}`}
                    onClick={() => setIdx(i)}
                    role="button"
                    aria-label={`Projet ${i + 1}`}
                  />
                ))}
              </div>
              <div className="ba-arrows">
                <button className="ba-arrow" onClick={prev} aria-label="Précédent">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                </button>
                <button className="ba-arrow" onClick={next} aria-label="Suivant">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M5 12h14M13 6l6 6-6 6" />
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
