// src/Components/Footer.jsx
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';
import Logo from '../assets/Logo.jpg';

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionClick = (e, section) => {
    e.preventDefault();
    if (location.pathname === '/') {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollTo: section } });
    }
  };

  const quickLinks = [
    { to: '/', label: t.nav_home },
    { section: 'properties', label: t.nav_properties },
    { section: 'services', label: t.nav_services },
    { section: 'about', label: t.nav_about },
    { section: 'contact', label: t.nav_contact },
  ];

  return (
    <footer className="bg-dark text-white-50 pt-5">
      <div className="container">
        <div className="row g-4 g-lg-5 pb-4">
          <div className="col-12 col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <img
                src={Logo}
                alt="Dream Builders Real Estate Logo"
                width="44"
                height="44"
                className="rounded-circle border border-2 border-white shadow-sm"
              />
              <span className="d-flex flex-column lh-1">
                <strong className="text-white fs-6">{t.footer_brand}</strong>
                <small className="text-white-50" style={{ fontSize: '0.72rem' }}>
                  {t.footer_sub}
                </small>
              </span>
            </div>
            <p className="small lh-lg mb-0">{t.footer_about}</p>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <h4 className="text-white fw-semibold fs-6 text-uppercase mb-3" style={{ letterSpacing: '0.06em', fontSize: '0.8rem' }}>
              {t.footer_quick_links}
            </h4>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              {quickLinks.map((l, i) => (
                <li key={i}>
                  {l.to ? (
                    <Link to={l.to} className="text-decoration-none text-white-50 footer-link">
                      {l.label}
                    </Link>
                  ) : (
                    <a
                      href="/"
                      onClick={(e) => handleSectionClick(e, l.section)}
                      className="text-decoration-none text-white-50 footer-link"
                    >
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-md-4 col-lg-3">
            <h4 className="text-white fw-semibold fs-6 text-uppercase mb-3" style={{ letterSpacing: '0.06em', fontSize: '0.8rem' }}>
              {t.footer_properties_for_sale}
            </h4>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li>
                <Link to="/one-bedroom" className="text-decoration-none text-white-50 footer-link small">
                  1-Bedroom Apartments — CMC
                </Link>
              </li>
              <li>
                <Link to="/two-bedroom" className="text-decoration-none text-white-50 footer-link small">
                  2-Bedroom Apartments — CMC
                </Link>
              </li>
              <li>
                <Link to="/three-bedroom" className="text-decoration-none text-white-50 footer-link small">
                  3-Bedroom Apartments — CMC
                </Link>
              </li>
              <li className="text-white-50 small">{t.footer_prop_4}</li>
              <li className="text-white-50 small">{t.footer_prop_5}</li>
            </ul>
          </div>

          <div className="col-12 col-md-4 col-lg-3">
            <h4 className="text-white fw-semibold fs-6 text-uppercase mb-3" style={{ letterSpacing: '0.06em', fontSize: '0.8rem' }}>
              {t.footer_contact}
            </h4>

            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
              <li className="d-flex align-items-start gap-2">
                <span className="text-primary flex-shrink-0 mt-1"><PinIcon /></span>
                <div>
                  <small className="d-block text-white-50 text-uppercase fw-semibold" style={{ fontSize: '0.68rem', letterSpacing: '0.05em' }}>
                    Site Location
                  </small>
                  <span className="text-white-50 small">{t.footer_address}</span>
                </div>
              </li>

              <li className="d-flex align-items-start gap-2">
                <span className="text-primary flex-shrink-0 mt-1"><PhoneIcon /></span>
                <div>
                  <small className="d-block text-white-50 text-uppercase fw-semibold" style={{ fontSize: '0.68rem', letterSpacing: '0.05em' }}>
                    {t.footer_phone_label}
                  </small>
                  <a href="tel:+251902339503" className="text-decoration-none text-white fw-semibold small footer-link">
                    090 233 9503
                  </a>
                </div>
              </li>

              <li className="d-flex align-items-start gap-2">
                <span className="text-primary flex-shrink-0 mt-1"><MailIcon /></span>
                <div className="min-w-0">
                  <small className="d-block text-white-50 text-uppercase fw-semibold" style={{ fontSize: '0.68rem', letterSpacing: '0.05em' }}>
                    {t.footer_email_label}
                  </small>
                  <a href="mailto:dreambuilderstsion@gmail.com" className="text-decoration-none text-white fw-semibold small footer-link text-break">
                    dreambuilderstsion@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-top border-secondary border-opacity-25 py-3">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small text-white-50">
            <span>© {year}.</span>
            <span className="text-white-50" style={{ opacity: 0.6 }}>All rights reserved.</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-link { transition: color 0.2s ease, padding-left 0.2s ease; }
        .footer-link:hover { color: #fff !important; padding-left: 4px; }
      `}</style>
    </footer>
  );
}