// src/Components/PropertyCard.jsx
import { useEffect, useState } from 'react';
import { useLang } from '../i18n/LanguageContext';

const PHONE = '+251902339503';
const DISPLAY_PHONE = '+251 90 233 9503';
const WHATSAPP_NUMBER = '251902339503';

export function formatPrice(price) {
  return `ETB ${price.toLocaleString('en-US')}`;
}

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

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

const facilityIcons = {
  Spa: <SpaIcon />,
  'Gym Center': <GymIcon />,
  Pool: <PoolIcon />,
  'Green Area': <GreenAreaIcon />,
};

export default function PropertyCard({ property }) {
  const { t } = useLang();
  const [showDetail, setShowDetail] = useState(false);

  const {
    title,
    type,
    status,
    location,
    price,
    area,
    image,
    purpose,
    parking,
    facilities,
    desc,
  } = property;

  const waText = encodeURIComponent(
    `${t.modal_wa_message_prefix || "Hello, I'm interested in"} ${title}. ${
      t.modal_wa_message_suffix || 'Could you share more details?'
    }`
  );

  const reserveText = encodeURIComponent(
    `Hello, I would like to reserve the "${title}" at ${location} listed for ${formatPrice(
      price
    )}. Please share the next steps.`
  );

  const facilityList = [
    ...(facilities || ['Spa', 'Gym Center', 'Pool', 'Green Area']),
    parking ? parking : 'Parking Space',
  ];

  useEffect(() => {
    document.body.style.overflow = showDetail ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showDetail]);

  return (
    <>
      <article className="card border-0 shadow-lg h-100 overflow-hidden property-card">
        <div
          className="position-relative overflow-hidden"
          style={{ aspectRatio: '4 / 3', background: 'white' }}
        >
          <img
            src={image}
            alt={`${title} - ${type || 'Apartment'} for sale in ${location || 'CMC, Addis Ababa'}`}
            loading="lazy"
            className="w-100 h-100 property-card-img"
            style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
          />

          <div className="position-absolute top-0 start-0 p-3 d-flex flex-column gap-2">
            {status && (
              <span className="badge bg-primary text-white px-2 py-1 rounded-pill small fw-semibold">
                {status}
              </span>
            )}
          </div>

          {purpose && (
            <span
              className="position-absolute top-0 end-0 m-3 badge bg-warning text-dark px-2 py-1 rounded-pill small fw-bold"
              aria-label="Purpose"
            >
              {purpose}
            </span>
          )}
        </div>

        <div className="card-body d-flex flex-column p-4">
          {type && (
            <span
              className="text-primary text-uppercase fw-semibold small mb-1"
              style={{ letterSpacing: '0.06em', fontSize: '0.7rem' }}
            >
              {type}
            </span>
          )}

          <h3 className="h5 fw-bold mb-2 text-dark">{title}</h3>

          {location && (
            <p className="text-secondary small d-flex align-items-center gap-1 mb-2">
              <PinIcon />
              <span>{location}</span>
            </p>
          )}

          {area && (
            <p className="text-secondary small d-flex align-items-center gap-2 mb-3">
              <span className="text-warning flex-shrink-0">
                <AreaIcon />
              </span>
              <span>
                <strong className="text-dark">Area:</strong> {area}
              </span>
            </p>
          )}

          <div className="mt-auto pt-3 border-top d-flex flex-column gap-2">
            <strong className="text-dark">Price: {formatPrice(price)}</strong>

            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-outline-primary btn-sm flex-fill d-inline-flex align-items-center justify-content-center"
                onClick={() => setShowDetail(true)}
              >
                Detail
              </button>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${reserveText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success btn-sm flex-fill d-inline-flex align-items-center justify-content-center gap-2"
              >
                <WhatsAppIcon />
                <span>Reserve Now</span>
              </a>
            </div>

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

      {showDetail && (
        <div
          className="modal d-block"
          tabIndex="-1"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          style={{ background: 'rgba(0,0,0,0.55)', zIndex: 1055 }}
          onClick={() => setShowDetail(false)}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content border-0 shadow-lg overflow-hidden">
              <button
                type="button"
                className="btn-close position-absolute top-0 end-0 m-3 bg-white p-2 rounded-circle shadow-sm"
                aria-label="Close"
                style={{ zIndex: 10 }}
                onClick={() => setShowDetail(false)}
              />
              <div className="row g-0">
                <div className="col-md-5">
                  <img
                    src={image}
                    alt={`${title} in ${location || 'CMC, Addis Ababa'}`}
                    className="w-100 h-100"
                    style={{ objectFit: 'cover', minHeight: 300 }}
                  />
                </div>
                <div className="col-md-7">
                  <div className="modal-body p-4">
                    <h3 className="fw-bold mb-2">{title}</h3>
                    {location && <p className="text-secondary small mb-3">{location}</p>}
                    <span className="badge bg-primary fs-6 px-3 py-2 mb-3">
                      {formatPrice(price)}
                    </span>
                    {desc && <p className="text-secondary small mb-4">{desc}</p>}

                    <h6 className="fw-bold mb-2" style={{ fontSize: '0.9rem' }}>Unit Detail</h6>
                    <div className="row row-cols-2 g-2 mb-4">
                      {area && (
                        <div className="col d-flex align-items-center gap-2">
                          <span className="text-warning flex-shrink-0"><AreaIcon /></span>
                          <span className="text-secondary small">
                            <strong className="text-dark">Area:</strong> {area}
                          </span>
                        </div>
                      )}
                      <div className="col d-flex align-items-center gap-2">
                        <span className="text-warning flex-shrink-0">115,000 ETB</span>
                        <span className="text-secondary small text-truncate">per m²</span>
                      </div>
                    </div>

                    <h6 className="fw-bold mb-2" style={{ fontSize: '0.9rem' }}>Facility</h6>
                    <div className="row row-cols-2 g-2 mb-4">
                      {facilityList.map((facility, idx) => (
                        <div key={`${facility}-${idx}`} className="col d-flex align-items-center gap-2">
                          <span className="text-warning flex-shrink-0">
                            {String(facility).toLowerCase().includes('parking') ? (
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
                      <a href={`tel:${PHONE}`} className="btn btn-primary flex-fill d-inline-flex align-items-center justify-content-center gap-2">
                        <PhoneIcon />
                        <span>{DISPLAY_PHONE}</span>
                      </a>
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-success flex-fill d-inline-flex align-items-center justify-content-center gap-2"
                      >
                        <WhatsAppIcon />
                        <span>Reserve now</span>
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
        .property-card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .property-card:hover { transform: translateY(-4px); box-shadow: 0 16px 36px rgba(0,0,0,0.10) !important; }
        .property-card:hover .property-card-img { transform: scale(1.04); }
      `}</style>
    </>
  );
}