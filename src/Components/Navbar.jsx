// src/Components/Navbar.jsx
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';
import Logo from '../assets/Logo.jpg';

const links = [
  { key: 'nav_home', to: '/' },
  {
    key: 'nav_apartment',
    to: '/apartment',
    children: [
      { key: 'nav_apartment_sub_1', to: '/one-bedroom', beds: 1 },
      { key: 'nav_apartment_sub_2', to: '/two-bedroom', beds: 2 },
      { key: 'nav_apartment_sub_3', to: '/three-bedroom', beds: 3 },
    ],
  },
  { key: 'nav_properties', section: 'properties' },
  { key: 'nav_news', section: 'news' },
  { key: 'nav_about', section: 'about' },
  { key: 'nav_contact', section: 'contact' },
];

const WHATSAPP_NUMBER = '251902339503';

const topContacts = {
  location: 'Addis Ababa, Ethiopia',
  phoneDisplay: '+251 90 233 9503',
  phoneHref: 'tel:+251902339503',
  socials: [
    {
      label: 'WhatsApp',
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      ),
    },
    {
      label: 'Facebook',
      href: 'https://facebook.com',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
          <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
        </svg>
      ),
    },
    {
      label: 'Instagram',
      href: 'https://instagram.com',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
  ],
};

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneSmallIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState(null);
  const { t } = useLang();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 992) {
        setOpen(false);
        setOpenSub(null);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!openSub) return;
    const onDocClick = (e) => {
      if (!e.target.closest('.navbar__item--has-sub')) setOpenSub(null);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [openSub]);

  const closeAll = () => {
    setOpen(false);
    setOpenSub(null);
  };

  const toggleSub = (e, key) => {
    e.preventDefault();
    e.stopPropagation();
    setOpenSub((cur) => (cur === key ? null : key));
  };

  const handleSectionClick = (e, section) => {
    e.preventDefault();
    closeAll();

    if (location.pathname === '/') {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollTo: section } });
    }
  };

  return (
    <header
      className={`navbar-modern position-fixed top-0 start-0 w-100 ${
        scrolled ? 'navbar-modern--scrolled' : 'navbar-modern--top'
      }`}
      style={{ zIndex: 1030 }}
    >
      {/* ── Top Utility Bar ── */}
      <div className="top-bar">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-between top-bar-row">
            <div className="d-flex align-items-center gap-2 gap-sm-4 top-bar-left">
              <span className="top-bar-item d-inline-flex align-items-center gap-1 gap-sm-2">
                <MapPinIcon />
                <span>{topContacts.location}</span>
              </span>
              <a
                href={topContacts.phoneHref}
                className="top-bar-item top-bar-link d-inline-flex align-items-center gap-1 gap-sm-2 text-decoration-none"
              >
                <PhoneSmallIcon />
                <span>{topContacts.phoneDisplay}</span>
              </a>
            </div>

            <div className="d-flex align-items-center gap-2 gap-sm-3 top-bar-right">
              {topContacts.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="top-bar-social d-inline-flex align-items-center justify-content-center"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <hr style={{ color: 'white', margin: '0' }} />

      {/* ── Main Navbar ── */}
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container nav-main-row">
          <Link
            to="/"
            className="navbar-brand d-flex align-items-center gap-2"
            onClick={closeAll}
          >
            <img
              src={Logo}
              alt="Dream Builders Real Estate Logo"
              width="44"
              height="44"
              className="rounded-circle border border-2 border-white shadow-sm"
            />
            <span className="d-flex flex-column lh-1 navbar-brand-text">
              <strong className="fs-6 fw-bold">{t.logo_brand}</strong>
              <small style={{ fontSize: '0.72rem' }}>{t.logo_sub}</small>
            </span>
          </Link>

          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            aria-label={t.menu_toggle}
            aria-expanded={open}
            aria-controls="mainNav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className={`collapse navbar-collapse ${open ? 'show' : ''}`} id="mainNav">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
              {links.map((l) =>
                l.children ? (
                  <li
                    key={l.key}
                    className="nav-item dropdown navbar__item--has-sub position-relative"
                  >
                    <button
                      type="button"
                      className={`nav-link navbar-link navbar-dropdown-btn d-flex align-items-center gap-1 ${
                        openSub === l.key ? 'show active' : ''
                      }`}
                      aria-expanded={openSub === l.key}
                      onClick={(e) => toggleSub(e, l.key)}
                    >
                      {t[l.key]}
                      <span
                        className={`dropdown-caret ${openSub === l.key ? 'rotate' : ''}`}
                        aria-hidden="true"
                      >
                        ▾
                      </span>
                    </button>

                    <ul
                      className={`dropdown-menu dropdown-menu-end navbar-submenu border-0 ${
                        openSub === l.key ? 'show' : ''
                      }`}
                    >
                      {l.children.map((c) => (
                        <li key={c.key}>
                          <Link
                            to={c.to}
                            onClick={closeAll}
                            className="dropdown-item navbar-sublink"
                          >
                            {t[c.key]}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : l.to ? (
                  <li key={l.key} className="nav-item">
                    <Link
                      to={l.to}
                      onClick={closeAll}
                      className="nav-link navbar-link"
                    >
                      {t[l.key]}
                    </Link>
                  </li>
                ) : (
                  <li key={l.key} className="nav-item">
                    <a
                      href="/"
                      onClick={(e) => handleSectionClick(e, l.section)}
                      className="nav-link navbar-link"
                    >
                      {t[l.key]}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </nav>

      <style>{`
        :root {
          --navy-1: #0b1f3a;
          --navy-2: #163a6b;
          --gold: #f5b942;
          --gold-soft: #ffd98a;
        }

        .navbar-modern {
          display: block;
          isolation: isolate;
          border: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
          line-height: 1;
          transition: background 0.3s ease, box-shadow 0.3s ease;
        }

        .navbar-modern--top {
          background: linear-gradient(
            135deg,
            rgba(11, 31, 58, 0.88) 0%,
            rgba(65, 66, 65, 0.84) 55%,
            rgba(109, 84, 58, 0.88) 100%
          ) !important;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .navbar-modern--scrolled {
          background: linear-gradient(
            135deg,
            #6d543a 0%,
            #414241 55%,
            #0b1f3a 100%
          ) !important;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
        }

        .navbar-modern .top-bar,
        .navbar-modern .navbar {
          background: transparent !important;
          border: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
          --bs-navbar-padding-y: 0;
          --bs-navbar-brand-padding-y: 0;
        }

        .top-bar {
          font-size: 0.78rem;
          line-height: 1.2;
        }
        .top-bar .container {
          padding-top: 0.35rem;
          padding-bottom: 0.35rem;
          margin: 0 auto;
        }
        .top-bar-row {
          margin: 0 !important;
        }
        .top-bar-item {
          color: #ffffff;
          font-weight: 600;
          letter-spacing: 0.02em;
          white-space: nowrap;
        }
        .top-bar-item svg {
          color: var(--gold);
          flex-shrink: 0;
        }
        .top-bar-link:hover {
          color: var(--gold-soft);
        }
        .top-bar-social {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          color: #ffffff;
          background: rgba(255, 255, 255, 0.16);
          transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
        }
        .top-bar-social:hover,
        .top-bar-social:focus-visible {
          background: var(--gold);
          color: #0b1f3a;
          transform: translateY(-2px);
        }

        .nav-main-row {
          padding-top: 0rem;
          padding-bottom: 0.4rem;
          margin: 0 auto;
        }

        .navbar-modern .navbar-brand-text strong {
          color: #ffffff !important;
        }
        .navbar-modern .navbar-brand-text small {
          color: var(--gold-soft) !important;
          opacity: 0.95;
        }

        /* ── Nav links + Apartment button (reset Bootstrap button styles) ── */
        .navbar-modern .navbar-link,
        .navbar-modern .navbar-dropdown-btn {
          color: #ffffff !important;
          background: transparent !important;
          border: 0 !important;
          box-shadow: none !important;
          outline: none !important;
          font-weight: 600;
          letter-spacing: 0.01em;
          position: relative;
          transition: color 0.25s ease;
          appearance: none;
          -webkit-appearance: none;
          padding: 0.5rem 0.75rem;
        }

        .navbar-modern .navbar-dropdown-btn:focus,
        .navbar-modern .navbar-dropdown-btn:active,
        .navbar-modern .navbar-dropdown-btn:focus-visible {
          background: transparent !important;
          color: #ffffff !important;
          box-shadow: none !important;
          outline: none !important;
        }

        .navbar-modern .navbar-link:hover,
        .navbar-modern .navbar-link:focus-visible,
        .navbar-modern .navbar-link.active,
        .navbar-modern .navbar-dropdown-btn:hover,
        .navbar-modern .navbar-dropdown-btn.active {
          color: var(--gold) !important;
          background: transparent !important;
        }

        /* Gold underline accent */
        .navbar-modern .navbar-link::after,
        .navbar-modern .navbar-dropdown-btn::after {
          content: '';
          position: absolute;
          left: 0.5rem;
          right: 0.5rem;
          bottom: 0.15rem;
          height: 2px;
          border-radius: 2px;
          background: linear-gradient(90deg, var(--gold), var(--gold-soft));
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
        }
        .navbar-modern .navbar-link:hover::after,
        .navbar-modern .navbar-link.active::after,
        .navbar-modern .navbar-dropdown-btn:hover::after,
        .navbar-modern .navbar-dropdown-btn.active::after {
          transform: scaleX(1);
        }

        .dropdown-caret {
          display: inline-block;
          font-size: 0.75em;
          transition: transform 0.2s ease;
        }
        .dropdown-caret.rotate {
          transform: rotate(180deg);
        }

        /* ── Dropdown submenu ── */
        .navbar-modern .navbar-submenu {
          display: none;
          background: #0b1f3a !important;
          border: 0 !important;
          border-radius: 0.9rem;
          padding: 0.4rem;
          margin-top: 0.4rem;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
          position: absolute;
          top: 100%;
          right: 0;
          min-width: 180px;
        }
        .navbar-modern .navbar-submenu.show {
          display: block;
        }

        .navbar-modern .navbar-sublink {
          color: #fff !important;
          border-radius: 0.6rem;
          font-weight: 500;
          padding: 0.5rem 0.75rem;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .navbar-modern .navbar-sublink:hover,
        .navbar-modern .navbar-sublink:focus {
          background: rgba(245, 185, 66, 0.15);
          color: var(--gold-soft) !important;
        }

        /* ── Mobile & Tablet ── */
        @media (max-width: 991.98px) {
          .navbar-modern,
          .navbar-modern--top,
          .navbar-modern--scrolled {
            background: linear-gradient(
              135deg,
              #6d543a 0%,
              #414241 55%,
              #0b1f3a 100%
            ) !important;
          }

          .top-bar {
            font-size: 0.7rem;
          }
          .top-bar .container {
            padding-top: 0.25rem;
            padding-bottom: 0.25rem;
          }
          .top-bar-row {
            gap: 0.25rem 0.5rem;
          }
          .top-bar-social {
            width: 22px;
            height: 22px;
          }

          .nav-main-row {
            padding-top: 0.25rem;
            padding-bottom: 0.25rem;
          }

          .navbar-modern .navbar-collapse {
            background: #0b1f3a;
            border: 0 !important;
            border-radius: 0 0 0.9rem 0.9rem;
            margin-top: 0 !important;
            padding: 0.75rem;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
          }
          .navbar-modern .navbar-link,
          .navbar-modern .navbar-dropdown-btn {
            padding: 0.55rem 0.75rem;
            width: 100%;
            text-align: left;
          }
          .navbar-modern .navbar-link::after,
          .navbar-modern .navbar-dropdown-btn::after {
            display: none;
          }
          .navbar-modern .navbar-submenu {
            position: static;
            background: transparent !important;
            border: 0 !important;
            box-shadow: none;
            padding-left: 0.75rem;
          }
        }

        @media (max-width: 575.98px) {
          .top-bar {
            font-size: 0.66rem;
          }
          .top-bar-item {
            letter-spacing: 0;
          }
          .top-bar-row {
            justify-content: center !important;
            text-align: center;
          }
        }
      `}</style>
    </header>
  );
}