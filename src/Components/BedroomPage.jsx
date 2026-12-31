// src/pages/BedroomPage.jsx
import { useEffect, useMemo, useState } from 'react';
import { BEDROOM_DATA } from './Data/bedroomData';

/* ── Icons ── */
const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const AreaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
    <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z" />
  </svg>
);

const ParkingIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
  </svg>
);

const SpaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
    <path d="M12 3c-1.5 2.5-4 4.5-4 7.5 0 2.5 1.8 4.5 4 4.5s4-2 4-4.5c0-3-2.5-5-4-7.5zm0 15c-3.5 0-6-2-8-5 1 3.5 3.5 6 8 7 4.5-1 7-3.5 8-7-2 3-4.5 5-8 5z" />
  </svg>
);

const GymIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
    <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29l-1.43-1.43z" />
  </svg>
);

const PoolIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
    <path d="M2 18c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1v-2c-1.5 0-1.5 1-3 1s-1.5-1-3-1-1.5 1-3 1-1.5-1-3-1-1.5 1-3 1-1.5-1-3-1-1.5 1-3 1v2zm5-10h10l-1.5-4h-7L7 8zm-2 2v2h14v-2H5z" />
  </svg>
);

const GreenAreaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
    <path d="M12 2C8.5 2 5 5 5 9c0 2.5 1.5 4.5 3.5 5.5V19c0 .55.45 1 1 1h5c.55 0 1-.45 1-1v-4.5C17.5 13.5 19 11.5 19 9c0-4-3.5-7-7-7zm-1 17h2v2h-2v-2z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

const facilityIcons = {
  Spa: <SpaIcon />,
  'Gym Center': <GymIcon />,
  Pool: <PoolIcon />,
  'Green Area': <GreenAreaIcon />,
};

export default function BedroomPage({ beds = 1 }) {
  const config = BEDROOM_DATA[beds] || BEDROOM_DATA[1];
  const [statusFilter, setStatusFilter] = useState('all');
  const [active, setActive] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [beds]);

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [active]);

  const list = useMemo(() => {
    return config.properties.filter((p) =>
      statusFilter === 'all' ? true : p.status === statusFilter
    );
  }, [config, statusFilter]);

  const sample = config.properties[0] || {};
  const unitCount = config.properties?.length || 0;

  const facilityList = [
    ...(sample.facilities || ['Spa', 'Gym Center', 'Pool', 'Green Area']),
    sample.parking ? `${sample.parking}` : 'Parking Space',
  ];

  return (
    <main>
      {/* ── Hero ── */}
      <section
        className="position-relative text-white bedroom-hero overflow-hidden mt-5 pt-5"
        style={{
          backgroundImage: `url(${config.heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          aria-hidden="true"
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            background: 'linear-gradient(135deg, rgba(0,0,0,0.78), rgba(0,0,0,0.42))',
          }}
        />

        <div className="container position-relative py-5">
          <div className="row">
            <div
              className="col-lg-8"
              style={{
                textShadow: '0 2px 10px rgba(0,0,0,0.55), 0 1px 2px rgba(0,0,0,0.6)',
              }}
            >
              <h1
                className="display-4 fw-bold mb-3 hero-anim-2"
                style={{
                  color: '#ffffff',
                  textShadow: '0 3px 12px rgba(0,0,0,0.75), 0 2px 4px rgba(0,0,0,0.85)',
                }}
              >
                {config.title} for Sale in CMC, Addis Ababa
              </h1>

              <p
                className="lead mb-4 hero-anim-3"
                style={{
                  maxWidth: 680,
                  color: 'rgba(255,255,255,0.92)',
                }}
              >
                {config.subtitle ||
                  'Discover our curated selection of luxury homes designed for modern living near CMC Africa Convention, Yetebaberut.'}
              </p>

              <div className="d-flex flex-wrap gap-3 align-items-center hero-anim-4">
                <span className="badge hero-count-badge px-3 py-2 rounded-pill fw-semibold">
                  ✦ {unitCount} {unitCount === 1 ? 'Unit' : 'Units'} available
                </span>

               <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('bedroom-listings')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn btn-primary btn-sm px-4 shadow-sm hero-cta-btn"
              >
                Browse all
              </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Facility Section ── */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold mb-0">Facilities</h2>
            <div
              className="mx-auto mt-3 rounded-pill"
              style={{ width: 64, height: 4, background: 'var(--bs-primary)', opacity: 0.75 }}
              aria-hidden="true"
            />
          </div>

          <div className="row g-4 justify-content-center shadow-lg">
            <div className="col-md-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="row row-cols-2 g-3">
                    {facilityList.map((facility) => (
                      <div key={facility} className="col d-flex align-items-center gap-2">
                        <span className="text-warning flex-shrink-0">
                          {facility.includes('Parking') ? (
                            <ParkingIcon />
                          ) : (
                            facilityIcons[facility] || <SpaIcon />
                          )}
                        </span>
                        <span className="text-secondary small">{facility}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Listings ── */}
      <section id="bedroom-listings" className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-0">{config.title} for Sale</h2>
          </div>

          {list.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-secondary mb-0">No listings match this filter.</p>
            </div>
          ) : (
            <div className="row g-4">
              {list.map((p) => (
                <div className="col-12 col-md-6 col-lg-4" key={p.id}>
                  <article
                    className="card border-0 shadow-sm h-100 overflow-hidden bedroom-card"
                    role="button"
                    tabIndex={0}
                    onClick={() => setActive(p)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActive(p);
                      }
                    }}
                  >
                    <div
                      className="position-relative overflow-hidden"
                      style={{ aspectRatio: '4 / 3', background: '#f1f3f5' }}
                    >
                      <img
                        src={p.image}
                        alt={`${p.title} - ${p.location || 'CMC, Addis Ababa'}`}
                        loading="lazy"
                        className="w-100 h-100 bedroom-card-img"
                        style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
                      />
                      <div className="position-absolute top-0 start-0 p-3 d-flex flex-column gap-2">
                        {p.status && (
                          <span className="badge bg-primary text-white px-2 py-1 rounded-pill small fw-semibold">
                            {p.status}
                          </span>
                        )}
                      </div>
                      {p.purpose && (
                        <span
                          className="position-absolute top-0 end-0 m-3 badge bg-warning text-dark px-2 py-1 rounded-pill small fw-bold"
                          aria-label="Purpose"
                        >
                          {p.purpose}
                        </span>
                      )}
                    </div>

                    <div className="card-body d-flex flex-column p-4">
                      <h3 className="h5 fw-bold mb-2 text-dark">{p.title}</h3>

                      {p.location && (
                        <p className="text-secondary small d-flex align-items-center gap-1 mb-3">
                          <PinIcon />
                          <span>{p.location}</span>
                        </p>
                      )}

                      <h6 className="fw-bold text-dark mb-2" style={{ fontSize: '0.9rem' }}>
                        Unit Detail
                      </h6>
                      <div className="row row-cols-2 g-2 mb-3">
                        <div className="col d-flex align-items-center gap-2">
                          <span className="text-warning flex-shrink-0">
                            <AreaIcon />
                          </span>
                          <span className="text-secondary small text-truncate">{p.area}</span>
                        </div>
                      </div>

                      <div className="mt-auto pt-3 border-top d-flex flex-column gap-2">
                        <strong className="text-dark">Price: {p.price}</strong>

                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-outline-primary btn-sm flex-fill d-inline-flex align-items-center justify-content-center"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActive(p);
                            }}
                          >
                            Detail
                          </button>

                          <a
                            href={`https://wa.me/251902339503?text=${encodeURIComponent(
                              `Hello, I would like to reserve the "${p.title}" at ${p.location} listed for ${p.price}. Please share the next steps.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-success btn-sm flex-fill d-inline-flex align-items-center justify-content-center gap-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <WhatsAppIcon />
                            <span>Reserve Now</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Modal ── */}
      {active && (
        <div
          className="modal d-block"
          tabIndex="-1"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          style={{ background: 'rgba(0,0,0,0.55)' }}
          onClick={() => setActive(null)}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content border-0 shadow-lg overflow-hidden">
              <button
                type="button"
                className="btn-close position-absolute top-0 end-0 m-3 bg-white p-2 rounded-circle shadow-sm"
                aria-label="Close"
                style={{ zIndex: 10 }}
                onClick={() => setActive(null)}
              />
              <div className="row g-0">
                <div className="col-md-5">
                  <img
                    src={active.image}
                    alt={`${active.title} in ${active.location || 'CMC, Addis Ababa'}`}
                    className="w-100 h-100"
                    style={{ objectFit: 'cover', minHeight: 300 }}
                  />
                </div>
                <div className="col-md-7">
                  <div className="modal-body p-4">
                    <h3 className="fw-bold mb-2">{active.title}</h3>
                    <p className="text-secondary small mb-3">{active.location}</p>
                    <span className="badge bg-primary fs-6 px-3 py-2 mb-3">
                      {active.price}
                    </span>
                    <p className="text-secondary small mb-4">{active.desc}</p>

                    <h6 className="fw-bold mb-2" style={{ fontSize: '0.9rem' }}>
                      Unit Detail
                    </h6>
                    <div className="row row-cols-2 g-2 mb-4">
                      <div className="col d-flex align-items-center gap-2">
                        <span className="text-warning flex-shrink-0">
                          <AreaIcon />
                        </span>
                        <span className="text-secondary small">{active.area}</span>
                      </div>
                      <div className="col d-flex align-items-center gap-2">
                        <span className="text-warning flex-shrink-0">115,000 ETB</span>
                        <span className="text-secondary small text-truncate">per m²</span>
                      </div>
                    </div>

                    <h6 className="fw-bold mb-2" style={{ fontSize: '0.9rem' }}>
                      Facility
                    </h6>
                    <div className="row row-cols-2 g-2 mb-4">
                      {[
                        ...(active.facilities || []),
                        active.parking ? active.parking : 'Parking Space',
                      ].map((facility, idx) => (
                        <div key={`${facility}-${idx}`} className="col d-flex align-items-center gap-2">
                          <span className="text-warning flex-shrink-0">
                            {facility.includes('Parking') ? (
                              <ParkingIcon />
                            ) : (
                              facilityIcons[facility] || <SpaIcon />
                            )}
                          </span>
                          <span className="text-secondary small">{facility}</span>
                        </div>
                      ))}
                    </div>

                    <div className="d-flex gap-2">
                      <a href="tel:+251902339503" className="btn btn-primary flex-fill">
                        Call Now
                      </a>
                      <a
                        href={`https://wa.me/251902339503?text=${encodeURIComponent(
                          `Hi, I'm interested in ${active.title}`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-success flex-fill"
                      >
                        Reserve now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .hero-count-badge {
          background: rgba(255,255,255,0.92);
          color: #1a1a1a;
          box-shadow: 0 4px 16px rgba(0,0,0,0.25);
          font-size: 0.85rem;
        }
        .bedroom-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          cursor: pointer;
        }
        .bedroom-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.10) !important;
        }
        .bedroom-card:hover .bedroom-card-img {
          transform: scale(1.04);
        }
        @media (max-width: 991.98px) {
          .bedroom-hero {
            background-attachment: scroll !important;
          }
        }
      `}</style>
    </main>
  );
}