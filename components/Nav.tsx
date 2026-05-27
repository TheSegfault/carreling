import LogoMark from "./LogoMark";

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a className="brand" href="#top">
          <div className="brand-mark">
            <LogoMark />
          </div>
          <div>
            <div className="brand-name">Maxime Maret</div>
            <div className="brand-sub">Carrelage Sàrl · Valais</div>
          </div>
        </a>
        <nav className="nav-links">
          <a href="#services">Services</a>
          <a href="#realisations">Réalisations</a>
          <a href="#chiffres">L&apos;atelier</a>
          <a href="#contact" className="nav-cta">
            Demander un devis{" "}
            <span style={{ fontSize: "14px" }}>→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
