// src/Components/Services.jsx
import { useLang } from '../i18n/LanguageContext';
import bgImage from '../assets/1.png';
import Serv_imag1 from '../assets/serv_imag1.png';
import Serv_imag2 from '../assets/serv_imag2.png';
import Serv_imag3 from '../assets/serv_imag3.png';

const services = [
  { id: '1', card_image: Serv_imag1, card_footer: 'Modern Finishing' },
  { id: '2', card_image: Serv_imag2, card_footer: 'Experienced Builder' },
  { id: '3', card_image: Serv_imag3, card_footer: 'Vibrant Design' },
];

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export default function Services() {
  const { t } = useLang();

  return (
    <section
      id="services"
      className="position-relative text-white overflow-hidden services-section"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div
        aria-hidden="true"
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background: 'linear-gradient(rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.72) 45%, rgba(0,0,0,0.8) 100%)',
        }}
      />

      <div className="container position-relative py-5 py-lg-6">
        <div
          className="text-center mb-5"
          style={{ textShadow: '0 2px 8px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.6)' }}
        >
          <span
            className="badge bg-primary text-white px-3 py-2 rounded-pill fw-semibold text-uppercase mb-3"
            style={{ letterSpacing: '0.06em', fontSize: '0.75rem' }}
          >
            {t.services_eyebrow || 'Why Choose Us'}
          </span>

          <h2 className="display-5 fw-bold mb-3">
            {t.services_title || 'Why Dream Builders Real Estate'}
          </h2>

          <p
            className="lead mb-0 mx-auto"
            style={{
              maxWidth: 720,
              color: 'rgba(255,255,255,0.95)',
            }}
          >
            {t.services_subtitle ||
              'Our property features on-site shops, providing you with the ease of daily life. For those seeking an active lifestyle, our gym, swimming pool, and playground offer endless opportunities for recreation and relaxation.'}
          </p>
        </div>

        <div className="row g-4 shadow-lg">
          {services.map((s) => (
            <div className="col-12 col-md-6 col-lg-4" key={s.id}>
              <article className="card border-0 shadow-lg h-100 overflow-hidden service-card bg-dark bg-opacity-50">
                <div className="position-relative overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
                  <img
                    src={s.card_image}
                    alt={`${s.card_footer} - Dream Builders Real Estate CMC Addis Ababa`}
                    loading="lazy"
                    className="w-100 h-100 service-card-img"
                    style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
                  />
                </div>

                <div className="card-body d-flex align-items-center gap-3 p-4">
                  <span
                    className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0 bg-primary text-white"
                    style={{ width: 34, height: 34 }}
                  >
                    <CheckIcon />
                  </span>
                  <h3 className="h6 fw-semibold text-white mb-0">{s.card_footer}</h3>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .service-card {
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .service-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 48px rgba(0, 0, 0, 0.45) !important;
        }
        .service-card:hover .service-card-img { transform: scale(1.06); }
        @media (min-width: 992px) { .py-lg-6 { padding-block: 6rem; } }
        @media (max-width: 991.98px) { .services-section { background-attachment: scroll !important; } }
      `}</style>
    </section>
  );
}