export default function Home() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--gutter)',
        background: 'var(--bg)',
      }}
    >
      <p
        className="eyebrow"
        style={{ marginBottom: '16px' }}
      >
        Phase 1 · Foundation
      </p>
      <h1
        className="serif"
        style={{
          fontSize: 'clamp(48px, 7.5vw, 96px)',
          lineHeight: 0.96,
          letterSpacing: '-0.025em',
          color: 'var(--ink)',
          textAlign: 'center',
          margin: '0 0 24px',
        }}
      >
        Maxime Maret <em style={{ color: 'var(--accent)' }}>Carrelage</em>
      </h1>
      <p style={{ fontFamily: 'var(--sans)', color: 'var(--muted)', fontSize: '14px' }}>
        Placeholder — sections arrivent en Phase 2
      </p>
    </main>
  );
}
