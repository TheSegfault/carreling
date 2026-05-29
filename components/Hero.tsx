export default function Hero() {
  return (
    <section className="hero" data-variant="editorial" id="top">
      <div className="container">
        <div className="hero-grid">
          {/* Left column */}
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
                Zone d&apos;intervention
                <strong>Tout le Valais</strong>
              </div>
              <div>
                Devis
                <strong>Gratuit · 48h</strong>
              </div>
            </div>
          </div>
          {/* Right column */}
          <div className="hero-side">
            <div className="hero-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-portrait.svg"
                alt="Mosaïque de carrelage en palette terre — Maxime Maret Carrelage Sàrl"
                width={400}
                height={500}
              />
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
