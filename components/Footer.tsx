export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <span>© {new Date().getFullYear()} Maxime Maret Carrelage Sàrl — Valais</span>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#contact">Contact</a>
            <a href="#top">↑ Haut de page</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
