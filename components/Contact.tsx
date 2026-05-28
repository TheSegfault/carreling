'use client'

import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [form, setForm] = useState({ nom: '', email: '', tel: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errs: Record<string, string> = {};
    if (!form.nom.trim()) errs.nom = "Merci d’indiquer votre nom";
    if (!form.email.trim()) errs.email = "Merci d’indiquer votre email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Email invalide";
    if (!form.message.trim()) errs.message = "Parlez-nous un peu de votre projet";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';
    const isRealKey = key.length > 0 && key !== 'your-web3forms-access-key-here';

    if (!isRealKey) {
      console.warn('[Contact] Web3Forms key not configured — skipping POST, showing success screen for demo.');
      setSent(true);
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key,
          name: form.nom,
          email: form.email,
          phone: form.tel,
          message: form.message,
          botcheck: '',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
      } else {
        setSubmitError("Envoi impossible pour l’instant. Appelez-nous au +41 78 738 79 83.");
      }
    } catch {
      setSubmitError("Erreur réseau. Appelez-nous au +41 78 738 79 83.");
    } finally {
      setSubmitting(false);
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
            Un projet de r&eacute;novation, une salle de bain &agrave; refaire, un sol &agrave; poser&nbsp;?
            D&eacute;crivez votre besoin en quelques lignes, je reviens vers vous sous 48&nbsp;h.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-block">
              <div className="contact-block-label">T&eacute;l&eacute;phone</div>
              <div className="contact-block-value">
                <a href="tel:+41787387983">+41 78 738 79 83</a>
              </div>
              <div className="contact-block-sub">Lun &ndash; Ven &middot; 7h30 &ndash; 18h</div>
            </div>
            <div className="contact-block">
              <div className="contact-block-label">Email</div>
              <div className="contact-block-value">
                <a href="mailto:maretrenovation@gmail.com">maretrenovation@gmail.com</a>
              </div>
              <div className="contact-block-sub">R&eacute;ponse sous 48&nbsp;h ouvr&eacute;es</div>
            </div>
            <div className="contact-block">
              <div className="contact-block-label">Atelier</div>
              <div className="contact-block-value">Route de Corbaraye 1</div>
              <div className="contact-block-sub">1966 La Place (Ayent) &middot; Valais</div>
            </div>
            <div className="contact-block">
              <div className="contact-block-label">Zone d&apos;intervention</div>
              <div className="contact-block-value">Tout le Valais</div>
              <div className="contact-block-sub">Sion, Sierre, Martigny, Crans-Montana, Verbier, vall&eacute;es</div>
            </div>

            <a
              href="https://wa.me/41787387983"
              className="whatsapp-link"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                marginTop: '28px',
                color: 'var(--accent-soft)',
                fontSize: '14px',
                fontWeight: 500,
              }}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.117 1.524 5.843L0 24l6.29-1.502A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.005-1.371l-.359-.214-3.732.891.919-3.641-.235-.374A9.818 9.818 0 1112 21.818z" />
              </svg>
              WhatsApp
            </a>

            <div style={{ marginTop: '32px' }}>
              <div style={{
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--accent-soft)',
                marginBottom: '10px',
              }}>
                Atelier
              </div>
              <iframe
                src="https://maps.google.com/maps?q=Route+de+Corbaraye+1+1966+Ayent+Valais&hl=fr&output=embed"
                title="Atelier — Route de Corbaraye 1, Ayent"
                width="100%"
                height={260}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, borderRadius: 8, display: 'block' }}
              />
            </div>
          </div>

          <form className="form" onSubmit={handleSubmit} noValidate>
            {sent ? (
              <div className="form-success">
                <div className="form-success-mark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <path d="M5 12.5l5 5 9-11" />
                  </svg>
                </div>
                <h3 className="form-success-title">Message re&ccedil;u, merci.</h3>
                <p className="form-success-text">
                  Je reviens vers vous personnellement dans les 48 heures pour discuter de votre projet.
                </p>
              </div>
            ) : (
              <>
                <div className="form-grid">
                  <div className={`field ${errors.nom ? 'error' : ''}`}>
                    <label htmlFor="nom">Nom complet</label>
                    <input
                      id="nom"
                      type="text"
                      placeholder="Pr&eacute;nom Nom"
                      value={form.nom}
                      onChange={update('nom')}
                    />
                    {errors.nom && <div className="field-error">{errors.nom}</div>}
                  </div>
                  <div className={`field ${errors.email ? 'error' : ''}`}>
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="nom@exemple.ch"
                      value={form.email}
                      onChange={update('email')}
                    />
                    {errors.email && <div className="field-error">{errors.email}</div>}
                  </div>
                  <div className="field full">
                    <label htmlFor="tel">T&eacute;l&eacute;phone (facultatif)</label>
                    <input
                      id="tel"
                      type="tel"
                      placeholder="+41 ··· ··· ·· ··"
                      value={form.tel}
                      onChange={update('tel')}
                    />
                  </div>
                  <div className={`field full ${errors.message ? 'error' : ''}`}>
                    <label htmlFor="message">Votre projet</label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Type de pi&egrave;ce, surface approximative, d&eacute;lai souhait&eacute;&hellip;"
                      value={form.message}
                      onChange={update('message')}
                    />
                    {errors.message && <div className="field-error">{errors.message}</div>}
                  </div>
                </div>
                <div className="form-actions">
                  <p className="form-note">
                    En envoyant ce message, vous acceptez d&apos;&ecirc;tre recontact&eacute;
                    par Maxime Maret Carrelage S&agrave;rl au sujet de votre projet.
                  </p>
                  <button type="submit" className="btn-submit" disabled={submitting}>
                    {submitting ? 'Envoi…' : 'Envoyer le message'}
                    <span style={{ display: 'inline-block', transition: 'transform 0.2s' }}>&#8594;</span>
                  </button>
                </div>
                {submitError && (
                  <p style={{ color: '#E89B6E', fontSize: '13px', marginTop: '12px' }}>
                    {submitError}
                  </p>
                )}
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
