/* global React */
const { useState } = React;

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nom: "", email: "", tel: "", message: "" });
  const [errors, setErrors] = useState({});

  const update = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.nom.trim()) errs.nom = "Merci d'indiquer votre nom";
    if (!form.email.trim()) errs.email = "Merci d'indiquer votre email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Email invalide";
    if (!form.message.trim()) errs.message = "Parlez-nous un peu de votre projet";
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSent(true);
    }
  };

  return (
    <section className="contact section-pad" id="contact">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="tag-line">Contact · Devis gratuit</div>
            <h2 className="section-title">
              Parlons<br /><em>de votre projet.</em>
            </h2>
          </div>
          <p className="section-lede">
            Un projet de rénovation, une salle de bain à refaire, un sol à poser ?
            Décrivez votre besoin en quelques lignes, je reviens vers vous sous 48 h.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-block">
              <div className="contact-block-label">Téléphone</div>
              <div className="contact-block-value">
                <a href="tel:+41787387983">+41 78 738 79 83</a>
              </div>
              <div className="contact-block-sub">Lun – Ven · 7h30 – 18h</div>
            </div>
            <div className="contact-block">
              <div className="contact-block-label">Email</div>
              <div className="contact-block-value">
                <a href="mailto:maretrenovation@gmail.com">maretrenovation@gmail.com</a>
              </div>
              <div className="contact-block-sub">Réponse sous 48 h ouvrées</div>
            </div>
            <div className="contact-block">
              <div className="contact-block-label">Atelier</div>
              <div className="contact-block-value">Route de Corbaraye 1</div>
              <div className="contact-block-sub">1966 La Place (Ayent) · Valais</div>
            </div>
            <div className="contact-block">
              <div className="contact-block-label">Zone d'intervention</div>
              <div className="contact-block-value">Tout le Valais</div>
              <div className="contact-block-sub">Sion, Sierre, Martigny, Crans-Montana, Verbier, vallées</div>
            </div>
          </div>

          <form className="form" onSubmit={submit} noValidate>
            {sent ? (
              <div className="form-success">
                <div className="form-success-mark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <path d="M5 12.5l5 5 9-11"/>
                  </svg>
                </div>
                <h3 className="form-success-title">Message reçu, merci.</h3>
                <p className="form-success-text">
                  Je reviens vers vous personnellement dans les 48 heures pour discuter de votre projet.
                </p>
              </div>
            ) : (
              <>
                <div className="form-grid">
                  <div className={`field ${errors.nom ? 'error' : ''}`}>
                    <label htmlFor="nom">Nom complet</label>
                    <input id="nom" type="text" placeholder="Prénom Nom" value={form.nom} onChange={update("nom")} />
                    {errors.nom && <div className="field-error">{errors.nom}</div>}
                  </div>
                  <div className={`field ${errors.email ? 'error' : ''}`}>
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" placeholder="nom@exemple.ch" value={form.email} onChange={update("email")} />
                    {errors.email && <div className="field-error">{errors.email}</div>}
                  </div>
                  <div className="field full">
                    <label htmlFor="tel">Téléphone (facultatif)</label>
                    <input id="tel" type="tel" placeholder="+41 ··· ··· ·· ··" value={form.tel} onChange={update("tel")} />
                  </div>
                  <div className={`field full ${errors.message ? 'error' : ''}`}>
                    <label htmlFor="message">Votre projet</label>
                    <textarea id="message" rows="4"
                              placeholder="Type de pièce, surface approximative, délai souhaité…"
                              value={form.message} onChange={update("message")}></textarea>
                    {errors.message && <div className="field-error">{errors.message}</div>}
                  </div>
                </div>
                <div className="form-actions">
                  <p className="form-note">
                    En envoyant ce message, vous acceptez d'être recontacté
                    par Maxime Maret Carrelage Sàrl au sujet de votre projet.
                  </p>
                  <button type="submit" className="btn-submit">
                    Envoyer le message
                    <span style={{display: 'inline-block', transition: 'transform 0.2s'}}>→</span>
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>© {new Date().getFullYear()} Maxime Maret Carrelage Sàrl · Tous droits réservés</div>
        <div style={{display: 'flex', gap: '24px'}}>
          <a href="#top">Retour en haut</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Contact, Footer });
