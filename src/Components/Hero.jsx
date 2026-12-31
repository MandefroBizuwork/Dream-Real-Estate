// src/Components/Hero.jsx
import { useState } from 'react';
import { useLang } from '../i18n/LanguageContext';
import Heroimg from '../assets/hero.jpg';

const WHATSAPP_NUMBER = '251902339503';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const DISPLAY_PHONE = '+251 90 233 9503';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function Hero() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const copyPhoneNumber = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(DISPLAY_PHONE);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = DISPLAY_PHONE;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const scrollToProperties = (e) => {
    e.preventDefault();
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="hero-section position-relative text-white overflow-hidden min-vh-100 d-flex align-items-center"
      style={{
        backgroundImage: `url(${Heroimg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div
        aria-hidden="true"
        className="hero-overlay position-absolute top-0 start-0 w-100 h-100"
      />

      <div className="container position-relative py-5 pt-5 mt-4">
        <div className="row justify-content-center align-items-center">
          <div className="col-12 col-lg-9 text-center hero-text-shadow">
            <div className="d-flex justify-content-center mb-5 hero-anim-1">
              <div className="hero-speech-bubble" role="note">
                <span className="hero-speech-text">
                  {t.hero_eyebrow || 'Welcome to Dream Builders Real Estate'}
                </span>
                <span className="hero-speech-tail" aria-hidden="true" />
                <span className="hero-speech-tail-shadow" aria-hidden="true" />
              </div>
            </div>

            <h1 className="display-2 fw-bold mb-4 lh-sm hero-anim-3">
              {t.hero_title || 'Find Your Dream Home in CMC, Addis Ababa'}
            </h1>

            <p className="lead mb-2 mx-auto hero-anim-4 text-white-50" style={{ maxWidth: '640px' }}>
              {t.hero_subtitle}
            </p>
            <p className="mb-3 mx-auto hero-anim-4 text-white-50 opacity-75" style={{ maxWidth: '640px' }}>
              {t.hero_subtitle2}
            </p>

            <div className="d-flex justify-content-center mb-3 hero-anim-4">
              <button
                type="button"
                onClick={copyPhoneNumber}
                className="hero-callout btn border-0 rounded-pill d-inline-flex align-items-center gap-3 px-3 py-2 text-start"
                aria-label={`Copy phone number ${DISPLAY_PHONE}`}
                title="Click to copy phone number"
              >
                <span className="hero-callout-icon rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0" aria-hidden="true">
                  <PhoneIcon />
                </span>

                <span className="d-flex flex-column lh-1">
                  <span className="hero-callout-label fw-bold">ይደዉሉ፡</span>
                  <span className="hero-callout-number fw-bolder user-select-all">
                    {DISPLAY_PHONE}
                  </span>
                </span>

                <span className="hero-callout-copy rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0" aria-hidden="true">
                  {copied ? <CheckIcon /> : <CopyIcon />}
                </span>

                <span className="hero-callout-glow" aria-hidden="true" />
              </button>
            </div>

            <div className={`hero-copied-toast ${copied ? 'show' : ''}`} role="status" aria-live="polite">
              {copied ? 'Phone number copied!' : ''}
            </div>

            <div className="d-flex flex-wrap justify-content-center gap-3 hero-anim-5">
              <a
                href="/"
                onClick={scrollToProperties}
                className="btn btn-primary btn-lg rounded-pill px-4 shadow-sm hero-cta-btn"
              >
                Browse Properties
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success btn-lg rounded-pill px-4 shadow-sm hero-cta-btn d-inline-flex align-items-center gap-2"
                aria-label="Contact us on WhatsApp"
              >
                <WhatsAppIcon />
                Contact us
              </a>
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="hero-bottom-fade position-absolute bottom-0 start-0 w-100" style={{ pointerEvents: 'none' }} />

      <style>{`
        .hero-section { background-attachment: fixed; padding-top: 80px; }
        .hero-overlay {
          background: linear-gradient(180deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.72) 45%, rgba(0,0,0,0.80) 100%);
          z-index: 1;
        }
        .hero-text-shadow {
          text-shadow: 0 2px 8px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.6);
          position: relative;
          z-index: 2;
        }
        .hero-bottom-fade {
          height: 80px;
          background: linear-gradient(to top, rgba(0,0,0,0.35), transparent);
          z-index: 1;
        }
        .hero-speech-bubble {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.95rem 1.6rem;
          background: #ffffff;
          color: #111827;
          border-radius: 18px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          font-size: 0.82rem;
          line-height: 1.35;
          box-shadow: 8px 8px 0 rgba(0,0,0,0.28), 0 10px 26px rgba(0,0,0,0.35);
          animation: bubbleFloat 3.5s ease-in-out infinite;
          max-width: 92vw;
          text-align: center;
        }
        .hero-speech-text { position: relative; z-index: 2; color: #111827; text-shadow: none; }
        .hero-speech-tail {
          position: absolute; left: 34px; bottom: -19px; width: 34px; height: 22px;
          background: #ffffff;
          clip-path: path('M0 0 C6 12 18 20 34 22 C22 16 14 9 12 0 Z');
          z-index: 1;
        }
        .hero-speech-tail-shadow {
          position: absolute; left: 39px; bottom: -23px; width: 38px; height: 24px;
          background: rgba(0,0,0,0.28);
          clip-path: path('M0 0 C8 13 22 22 38 24 C24 17 15 10 12 0 Z');
          z-index: 0; filter: blur(1px);
        }
        @keyframes bubbleFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .hero-callout {
          position: relative;
          color: #3b2300;
          background: linear-gradient(135deg, #ffe5c4 0%, #ffd08a 55%, #ffbe63 100%);
          box-shadow: 0 10px 28px rgba(255,165,60,0.35), inset 0 1px 0 rgba(255,255,255,0.65), inset 0 0 0 1px rgba(255,255,255,0.35);
          overflow: hidden;
          animation: calloutPulse 2.8s ease-in-out infinite;
          cursor: pointer;
          appearance: none;
          -webkit-appearance: none;
          font: inherit;
        }
        .hero-callout:hover, .hero-callout:focus-visible {
          color: #2b1800; outline: 2px solid #fff; outline-offset: 2px;
        }
        .hero-callout:active { transform: scale(0.98); }
        .hero-callout-icon {
          width: 42px; height: 42px;
          background: linear-gradient(135deg, #ff9d2e, #ff7b00);
          color: #fff;
          box-shadow: 0 4px 14px rgba(255,123,0,0.5);
          animation: phoneRing 2.8s ease-in-out infinite;
        }
        .hero-callout-label { font-size: 0.78rem; letter-spacing: 0.02em; color: #7a4100; }
        .hero-callout-number { font-size: 1.1rem; letter-spacing: 0.01em; color: #2b1800; text-shadow: 0 1px 0 rgba(255,255,255,0.5); }
        .hero-callout-copy {
          width: 32px; height: 32px;
          background: rgba(255,255,255,0.75); color: #7a4100;
          box-shadow: 0 2px 8px rgba(122,65,0,0.15);
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .hero-callout:hover .hero-callout-copy { background: #fff; transform: scale(1.06); }
        .hero-callout-glow {
          position: absolute; inset: 0;
          background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.55) 50%, transparent 70%);
          transform: translateX(-100%);
          animation: calloutShimmer 3.2s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes calloutPulse {
          0%, 100% { box-shadow: 0 10px 28px rgba(255,165,60,0.35), inset 0 1px 0 rgba(255,255,255,0.65), inset 0 0 0 1px rgba(255,255,255,0.35); }
          50% { box-shadow: 0 14px 38px rgba(255,165,60,0.6), inset 0 1px 0 rgba(255,255,255,0.75), inset 0 0 0 1px rgba(255,255,255,0.45); }
        }
        @keyframes phoneRing {
          0%, 100% { transform: rotate(0deg); }
          10% { transform: rotate(-10deg); }
          20% { transform: rotate(10deg); }
          30% { transform: rotate(-8deg); }
          40% { transform: rotate(8deg); }
          50% { transform: rotate(0deg); }
        }
        @keyframes calloutShimmer {
          0% { transform: translateX(-100%); }
          55% { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
        .hero-copied-toast {
          min-height: 1.5rem; margin-bottom: 0.75rem;
          font-size: 0.9rem; font-weight: 600; color: #ffd98a;
          opacity: 0; transform: translateY(-4px);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .hero-copied-toast.show { opacity: 1; transform: translateY(0); }
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-anim-1 { animation: heroFadeUp 0.7s ease both 0.10s; }
        .hero-anim-2 { animation: heroFadeUp 0.7s ease both 0.25s; }
        .hero-anim-3 { animation: heroFadeUp 0.7s ease both 0.40s; }
        .hero-anim-4 { animation: heroFadeUp 0.7s ease both 0.55s; }
        .hero-anim-5 { animation: heroFadeUp 0.7s ease both 0.70s; }
        .hero-cta-btn { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .hero-cta-btn:hover { transform: translateY(-2px); }
        @media (prefers-reduced-motion: reduce) {
          .hero-speech-bubble, .hero-callout, .hero-callout-icon, .hero-callout-glow,
          .hero-anim-1, .hero-anim-2, .hero-anim-3, .hero-anim-4, .hero-anim-5 { animation: none !important; }
        }
        @media (max-width: 991.98px) { .hero-section { background-attachment: scroll !important; } }
        @media (max-width: 576px) {
          .hero-speech-bubble { padding: 0.75rem 1rem; font-size: 0.7rem; border-radius: 14px; }
          .hero-speech-tail { left: 22px; width: 28px; height: 18px; }
          .hero-speech-tail-shadow { left: 26px; width: 30px; height: 20px; }
        }
      `}</style>
    </section>
  );
}