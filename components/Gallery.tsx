'use client';

import { useState, useRef, useEffect } from 'react';
import { PROJECTS, CATEGORIES, Project } from '@/lib/projects';

export default function Gallery() {
  const [cat, setCat] = useState<string>('Tous');
  const [idx, setIdx] = useState<number>(0);
  // `split` mirrors the committed (post-drag) value for aria + future renders.
  // During an active drag we bypass React entirely and write `--split` to the
  // DOM via the ref, so we don't pay a re-render per pointermove (~60Hz).
  const [split, setSplit] = useState<number>(50);

  const frameRef = useRef<HTMLDivElement>(null);
  const liveSplit = useRef<number>(50);
  const rafId = useRef<number | null>(null);
  const pendingSplit = useRef<number | null>(null);

  const filtered: Project[] = cat === 'Tous' ? PROJECTS : PROJECTS.filter(p => p.cat === cat);
  const project: Project = filtered[Math.min(idx, filtered.length - 1)] ?? PROJECTS[0];

  // Reset to project 0 when category changes.
  useEffect(() => { setIdx(0); }, [cat]);

  // Reset the split to 50% when the displayed project changes — both visually
  // (DOM) and in state (aria-valuenow).
  useEffect(() => {
    liveSplit.current = 50;
    setSplit(50);
    if (frameRef.current) {
      frameRef.current.style.setProperty('--split', '50%');
    }
  }, [project.id]);

  // Coalesce pointermove updates into one DOM write per animation frame.
  // The CSS transition is disabled while `.dragging` is set, so each write
  // lands instantly; rAF batching ensures we never write twice per frame.
  const scheduleWrite = (pct: number) => {
    const clamped = pct < 0 ? 0 : pct > 100 ? 100 : pct;
    liveSplit.current = clamped;
    pendingSplit.current = clamped;
    if (rafId.current !== null) return;
    rafId.current = requestAnimationFrame(() => {
      rafId.current = null;
      const v = pendingSplit.current;
      pendingSplit.current = null;
      if (v === null || !frameRef.current) return;
      frameRef.current.style.setProperty('--split', v + '%');
    });
  };

  const computeSplit = (clientX: number): number => {
    const frame = frameRef.current;
    if (!frame) return 50;
    const r = frame.getBoundingClientRect();
    if (r.width <= 0) return 50;
    return ((clientX - r.left) / r.width) * 100;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame) return;
    // Only respond to primary button on mouse; touch/pen always pass through.
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
    frame.classList.add('dragging');
    scheduleWrite(computeSplit(e.clientX));
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame || !frame.classList.contains('dragging')) return;
    scheduleWrite(computeSplit(e.clientX));
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame) return;
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch {}
    if (rafId.current !== null) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
    frame.classList.remove('dragging');
    // Commit the live value to React state so aria-valuenow stays in sync
    // and a later re-render (e.g. tab change) sees the right starting point.
    setSplit(Math.round(liveSplit.current));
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
            // `--split` is omitted here on purpose: imperative writes drive it
            // during interaction. The CSS fallback `var(--split, 50%)` handles
            // the initial render. `touchAction: none` stops the browser from
            // swallowing horizontal touches as scrolls.
            style={{ touchAction: 'none' } as React.CSSProperties}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            role="slider"
            aria-valuenow={split}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Glisser pour comparer avant et après"
          >
            <span className="ba-label left">Avant</span>
            <span className="ba-label right">{'Après'}</span>
            <div className="ba-img ba-img-before">
              <img
                src={project.beforeImg}
                alt={`Avant — ${project.title}`}
                width={800}
                height={500}
                draggable={false}
              />
            </div>
            <div className="ba-img ba-img-after">
              <img
                src={project.afterImg}
                alt={`Après — ${project.title}`}
                width={800}
                height={500}
                draggable={false}
              />
            </div>
            <div className="ba-handle" aria-hidden="true" />
            <div className="ba-knob" aria-hidden="true" />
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
