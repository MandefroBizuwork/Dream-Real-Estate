// src/Components/About.jsx
import { useLang } from '../i18n/LanguageContext';

const WHATSAPP = 'https://wa.me/251902339503';

export default function About() {
  const { t } = useLang();

  return (
    <section className="py-5 py-lg-6 bg-white position-relative overflow-hidden" id="about">
      <div
        aria-hidden="true"
        className="position-absolute top-0 start-0 translate-middle"
        style={{
          width: 420, height: 420,
          background: 'radial-gradient(circle, rgba(13,110,253,0.12), transparent 70%)',
          borderRadius: '50%', zIndex: 0, pointerEvents: 'none',
        }}
      />

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-0">{t.about_section_title || 'About Us'}</h2>
          <div
            className="mx-auto mt-3 rounded-pill"
            style={{ width: 64, height: 4, background: 'var(--bs-primary)', opacity: 0.75 }}
            aria-hidden="true"
          />
        </div>

        <div className="row g-4 g-lg-5 align-items-stretch">
          <div className="col-lg-6 d-flex">
            <div className="position-relative w-100 rounded-4 overflow-hidden shadow-lg about-media">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80"
                alt={t.about_img_alt || 'Dream Builders Real Estate apartment building in CMC Addis Ababa'}
                loading="lazy"
                className="w-100 h-100 d-block"
                style={{ objectFit: 'cover', minHeight: 420 }}
              />
              <div className="position-absolute top-0 start-0 bg-primary text-white rounded-4 shadow-lg px-4 py-3 text-center about-badge">
                <strong className="d-block fs-3 fw-bold lh-1">
                  {t.about_badge_number || '5+'}
                </strong>
                <span className="d-block text-uppercase fw-semibold" style={{ fontSize: '0.7rem', letterSpacing: '0.08em' }}>
                  {t.about_badge_label || 'Years Experience'}
                </span>
              </div>
            </div>
          </div>

          <div className="col-lg-6 d-flex">
            <div className="about-content-card w-100 h-100 d-flex flex-column justify-content-center bg-white rounded-4 shadow-lg p-4 p-lg-5">
              <h2 className="fw-bold mb-4">{t.about_title}</h2>
              <p className="text-secondary fs-6 lh-lg mb-4">{t.about_p1}</p>
              <div>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm px-4 d-inline-flex align-items-center gap-2 shadow-sm"
                >
                  Contact us
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .about-media, .about-content-card { min-height: 520px; }
        }
        .about-badge { margin: 1rem; }
        @media (max-width: 991.98px) {
          .about-media { min-height: 300px; }
          .about-content-card { min-height: auto; }
        }
      `}</style>
    </section>
  );
}