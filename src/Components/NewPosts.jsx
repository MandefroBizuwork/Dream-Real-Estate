// src/Components/NewPosts.jsx
import { useState } from 'react';
import { useLang } from '../i18n/LanguageContext';
import Ad1 from '../assets/ad1.jpeg';
import Ad2 from '../assets/ad2.png';
import Ad3 from '../assets/ad3.jpg';
import Video1 from '../assets/./Videos/v1.mp4';
import Video2 from '../assets/./Videos/v2.mp4';
import Video3 from '../assets/./Videos/v3.mp4';
import Video4 from '../assets/./Videos/v4.mp4';
import Video5 from '../assets/./Videos/v5.mp4';

const PHONE = '+251902339503';
const DISPLAY_PHONE = '+251 90 233 9503';
const WHATSAPP_NUMBER = '251902339503';

const ads = [
  { id: 'ad-1', image: Ad1, description: 'Dream Builders Real Estate in CMC Addis Ababa' },
  { id: 'ad-2', image: Ad2, description: 'Dream Builders Real Estate in CMC Addis Ababa' },
  { id: 'ad-3', image: Ad3, description: 'Dream Builders Real Estate in CMC Addis Ababa' },
];

const videos = [
  { id: 'video-1', src: Video1, title: 'Modern Bedroom - CMC Apartment' },
  { id: 'video-2', src: Video2, title: 'Top View - Dream Builders Village' },
  { id: 'video-3', src: Video3, title: 'Side View - Apartment Building' },
  { id: 'video-4', src: Video4, title: 'Luxury Salon - 2 Bedroom Apartment' },
  { id: 'video-5', src: Video5, title: 'Luxury Salon - 3 Bedroom Apartment' },
];

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28" aria-hidden="true">
    <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function NewPosts() {
  const { t } = useLang();
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <>
      <section className="py-5 bg-light shadow-sm" id="news">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-0">
              {t.newposts_title || 'Latest News'}
            </h2>
            <div
              className="mx-auto mt-3 rounded-pill"
              style={{ width: 64, height: 4, background: 'var(--bs-primary)', opacity: 0.75 }}
              aria-hidden="true"
            />
          </div>

          <div className="row g-4">
            {ads.map((p) => (
              <div className="col-12 col-md-6 col-lg-4" key={p.id}>
                <article className="card border-0 shadow-lg h-100 overflow-hidden newpost-card">
                  <div className="position-relative overflow-hidden" style={{ aspectRatio: '4 / 3', background: 'white' }}>
                    <img
                      src={p.image}
                      alt={p.description || t.newposts_title || 'Announcement'}
                      loading="lazy"
                      className="w-100 h-100"
                      style={{ objectFit: 'contain', transition: 'transform 0.4s ease' }}
                    />
                  </div>
                  <div className="card-body d-flex flex-column gap-3 p-4">
                    {p.description && (
                      <p className="text-secondary mb-0 small">{p.description}</p>
                    )}
                    <div className="d-flex gap-2 mt-auto">
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                          t.newposts_wa_message || "Hello Dream Builders Real Estate, I'm interested in this listing."
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-success btn-sm flex-fill d-inline-flex align-items-center justify-content-center gap-2"
                      >
                        <WhatsAppIcon />
                        <span className="d-sm-inline">WhatsApp</span>
                      </a>
                      <a
                        href={`tel:${PHONE}`}
                        className="btn btn-primary btn-sm flex-fill d-inline-flex align-items-center justify-content-center gap-2"
                        aria-label={`Call ${DISPLAY_PHONE}`}
                      >
                        <PhoneIcon />
                        <span>{DISPLAY_PHONE}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-white" id="videos">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-0">
              {t.videos_title || 'Property Videos'}
            </h2>
            <div
              className="mx-auto mt-3 rounded-pill"
              style={{ width: 64, height: 4, background: 'var(--bs-primary)', opacity: 0.75 }}
              aria-hidden="true"
            />
          </div>

          <div className="row g-4">
            {videos.map((v) => (
              <div className="col-12 col-md-6 col-lg-4" key={v.id}>
                <div className="video-card card border-0 shadow-lg h-100 overflow-hidden rounded-4">
                  <div className="position-relative overflow-hidden bg-dark" style={{ aspectRatio: '16 / 9' }}>
                    <video
                      src={v.src}
                      className="w-100 h-100 d-block"
                      style={{ objectFit: 'cover' }}
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={v.title}
                    />
                    <button
                      type="button"
                      className="video-play-btn position-absolute top-50 start-50 translate-middle rounded-circle d-inline-flex align-items-center justify-content-center border-0"
                      onClick={() => setActiveVideo(v)}
                      aria-label={`Play ${v.title}`}
                    >
                      <PlayIcon />
                    </button>
                  </div>
                  <div className="card-body d-flex align-items-center justify-content-between p-3">
                    <span className="fw-semibold text-dark small">{v.title}</span>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm rounded-pill px-3"
                      onClick={() => setActiveVideo(v)}
                    >
                      Watch
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeVideo && (
        <div
          className="video-modal-backdrop position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="video-modal-content position-relative w-100"
            style={{ maxWidth: 920 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="video-modal-close position-absolute top-0 end-0 m-2 rounded-circle d-inline-flex align-items-center justify-content-center border-0"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              <CloseIcon />
            </button>
            <video
              src={activeVideo.src}
              className="w-100 rounded-4 shadow-lg d-block bg-black"
              style={{ maxHeight: '80vh' }}
              controls
              autoPlay
              playsInline
            />
          </div>
        </div>
      )}

      <style>{`
        .newpost-card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .newpost-card:hover { transform: translateY(-4px); box-shadow: 0 16px 36px rgba(0, 0, 0, 0.10) !important; }
        .newpost-card:hover img { transform: scale(1.04); }
        .video-card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .video-card:hover { transform: translateY(-4px); box-shadow: 0 16px 36px rgba(0, 0, 0, 0.14) !important; }
        .video-play-btn {
          width: 64px; height: 64px; background: rgba(255, 255, 255, 0.92); color: #0b1f3a;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .video-play-btn:hover, .video-play-btn:focus-visible {
          transform: translate(-50%, -50%) scale(1.08); background: #f5b942; color: #0b1f3a; outline: none;
        }
        .video-modal-backdrop {
          background: rgba(0, 0, 0, 0.82); backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px); z-index: 2000;
        }
        .video-modal-close {
          width: 40px; height: 40px; background: rgba(255, 255, 255, 0.92);
          color: #111827; z-index: 2; transition: background 0.2s ease, transform 0.2s ease;
        }
        .video-modal-close:hover { background: #f5b942; transform: scale(1.06); }
        @media (max-width: 575.98px) { .video-play-btn { width: 52px; height: 52px; } }
      `}</style>
    </>
  );
}