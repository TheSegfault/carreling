import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mentions légales',
  robots: { index: false, follow: false },
};

export default function MentionsLegales() {
  return (
    <>
      <Nav />
      <main
        className="section-pad"
        style={{ maxWidth: 720, margin: '0 auto', paddingTop: '120px', paddingBottom: '80px' }}
      >
        <div
          style={{
            background: '#FFF3CD',
            border: '1px solid #FBBF24',
            borderRadius: 6,
            padding: '12px 16px',
            marginBottom: '40px',
            fontSize: '13px',
            color: '#92400E',
          }}
        >
          <strong>Note&nbsp;:</strong> Mod&egrave;le &agrave; faire valider juridiquement avant publication.
        </div>

        <a
          href="/"
          style={{
            display: 'inline-block',
            marginBottom: '40px',
            color: 'var(--accent)',
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          &larr; Retour
        </a>

        <h1
          className="serif"
          style={{ fontSize: 'clamp(28px,4vw,42px)', marginBottom: '48px' }}
        >
          Mentions l&eacute;gales
        </h1>

        <section style={{ marginBottom: '40px' }}>
          <h2
            className="serif"
            style={{ fontSize: '22px', marginBottom: '16px' }}
          >
            1. &Eacute;diteur du site
          </h2>
          <p>
            <strong>Maxime Maret Carrelage S&agrave;rl</strong><br />
            Atelier&nbsp;: Route de Corbaraye 1, 1966 La Place (Ayent), Valais<br />
            T&eacute;l&eacute;phone&nbsp;:{' '}
            <a href="tel:+41787387983">+41 78 738 79 83</a><br />
            Email&nbsp;:{' '}
            <a href="mailto:maretrenovation@gmail.com">maretrenovation@gmail.com</a>
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2
            className="serif"
            style={{ fontSize: '22px', marginBottom: '16px' }}
          >
            2. Directeur de la publication
          </h2>
          <p>Maxime Maret.</p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2
            className="serif"
            style={{ fontSize: '22px', marginBottom: '16px' }}
          >
            3. H&eacute;bergement
          </h2>
          <p>
            &Agrave; compl&eacute;ter selon l&apos;h&eacute;bergeur retenu (Vercel, Netlify, OVH, Infomaniak&hellip;).
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2
            className="serif"
            style={{ fontSize: '22px', marginBottom: '16px' }}
          >
            4. Propri&eacute;t&eacute; intellectuelle
          </h2>
          <p>
            &copy; Maxime Maret Carrelage S&agrave;rl. Photos, textes, logo&nbsp;: reproduction interdite
            sans autorisation &eacute;crite.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2
            className="serif"
            style={{ fontSize: '22px', marginBottom: '16px' }}
          >
            5. Protection des donn&eacute;es (RGPD&nbsp;/ nLPD)
          </h2>
          <p>
            Le formulaire de contact collecte nom, e-mail, t&eacute;l&eacute;phone (optionnel) et message
            uniquement pour r&eacute;pondre &agrave; la demande. Donn&eacute;es transmises via{' '}
            <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer">
              Web3Forms
            </a>
            , conserv&eacute;es le temps n&eacute;cessaire au traitement de la demande puis supprim&eacute;es.
            Pas de cookies de suivi, pas d&apos;analytics tiers, pas de profilage. Droits d&apos;acc&egrave;s,
            de rectification et de suppression&nbsp;: &eacute;crire &agrave;{' '}
            <a href="mailto:maretrenovation@gmail.com">maretrenovation@gmail.com</a>.
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2
            className="serif"
            style={{ fontSize: '22px', marginBottom: '16px' }}
          >
            6. Cookies
          </h2>
          <p>Aucun cookie tiers. (Site statique sans tracking.)</p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2
            className="serif"
            style={{ fontSize: '22px', marginBottom: '16px' }}
          >
            7. Loi applicable
          </h2>
          <p>Droit suisse, for &agrave; Sion (Valais).</p>
        </section>

        <a
          href="/"
          style={{
            display: 'inline-block',
            marginTop: '16px',
            color: 'var(--accent)',
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          &larr; Retour
        </a>
      </main>
      <Footer />
    </>
  );
}
