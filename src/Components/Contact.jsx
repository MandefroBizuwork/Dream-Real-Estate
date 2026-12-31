// src/Components/Contact.jsx
import { useLang } from '../i18n/LanguageContext';

const EMAIL = 'dreambuilderstsion@gmail.com';
const PHONE = '+251902339503';
const PHONE_DISPLAY = '090 233 9503';
const WHATSAPP_NUMBER = '251902339503';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=+CMC+Addis+Ababa+Ethiopia+';
const MAP_EMBED_URL = 'https://www.google.com/maps?q=+CMC,+Addis+Ababa,+Ethiopia&output=embed';

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="20" height="20" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="20" height="20" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);
const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="20" height="20" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="20" height="20" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export default function Contact() {
  const { t } = useLang();

  const items = [
    { icon: <PhoneIcon />, label: t.contact_call_label || 'Call us', value: PHONE_DISPLAY, href: `tel:${PHONE}`, accent: 'primary' },
    { icon: <MailIcon />, label: t.contact_email_label || 'Email', value: EMAIL, href: `mailto:${EMAIL}`, accent: 'info' },
    { icon: <WhatsAppIcon />, label: t.contact_whatsapp_label || 'WhatsApp', value: t.contact_whatsapp_value || 'Chat with Tsion Dream Builders', href: `https://wa.me/${WHATSAPP_NUMBER}`, external: true, accent: 'success' },
    { icon: <PinIcon />, label: t.contact_office_label || 'Office', value: t.contact_office_value || 'Addis Ababa, CMC, Dreamer Building, 3rd Floor', href: MAPS_URL, external: true, accent: 'danger' },
    { icon: <ClockIcon />, label: t.contact_hours_label || 'Working Hours', value: t.contact_hours_value || 'Mon – Sat · 8:30 AM – 6:00 PM', href: undefined, accent: 'warning' },
  ];

  return (
    <section className="py-5 bg-light" id="contact">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-2">
            {t.contact_title || "Let's Find Your Perfect Property"}
          </h2>
          <div
            className="mx-auto mt-3 rounded-pill"
            style={{ width: 64, height: 4, background: 'var(--bs-primary)', opacity: 0.75 }}
            aria-hidden="true"
          />
          <p className="text-secondary m-3 mx-auto" style={{ maxWidth: 560 }}>
            {t.contact_lead || 'Reach out — our team is here to help you find the home of your dreams.'}
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5">
            <div className="d-flex flex-column gap-3 h-100">
              {items.map((item, i) => {
                const CardTag = item.href ? 'a' : 'div';
                const commonProps = item.href
                  ? { href: item.href, ...(item.external && { target: '_blank', rel: 'noopener noreferrer' }) }
                  : {};
                return (
                  <CardTag
                    key={i}
                    {...commonProps}
                    className={`card border-0 shadow-sm h-100 text-decoration-none contact-card ${item.href ? '' : 'contact-card--static'}`}
                  >
                    <div className="card-body d-flex align-items-center gap-3">
                      <div
                        className={`d-flex align-items-center justify-content-center rounded-3 flex-shrink-0 bg-${item.accent} text-white`}
                        style={{ width: 48, height: 48 }}
                      >
                        {item.icon}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <small className="d-block text-secondary text-uppercase fw-semibold" style={{ fontSize: '0.7rem', letterSpacing: '0.06em' }}>
                          {item.label}
                        </small>
                        <span className="d-block fw-semibold text-dark text-truncate">{item.value}</span>
                      </div>
                    </div>
                  </CardTag>
                );
              })}
            </div>
          </div>

          <div className="col-lg-7">
            <div className="card border-0 shadow-sm h-100 overflow-hidden position-relative">
              <iframe
                title={t.contact_map_title || 'Dream Builders Real Estate location map in CMC Addis Ababa'}
                src={MAP_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 460, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark btn-sm position-absolute bottom-0 end-0 m-3 d-inline-flex align-items-center gap-2 shadow"
              >
                <PinIcon />
                <span>{t.contact_map_open || 'Open in Google Maps'}</span>
                <ExternalIcon />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .contact-card:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(0,0,0,0.10) !important; }
        .contact-card--static:hover { transform: none; box-shadow: 0 .125rem .25rem rgba(0,0,0,.075) !important; }
      `}</style>
    </section>
  );
}