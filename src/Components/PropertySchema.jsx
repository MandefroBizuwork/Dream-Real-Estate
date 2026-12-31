// src/Components/PropertySchema.jsx
import { useEffect } from 'react';

export default function PropertySchema({ properties = [] }) {
  useEffect(() => {
    const existing = document.getElementById('property-schema');
    if (existing) existing.remove();

    if (!properties.length) return;

    const schema = {
      '@context': 'https://schema.org',
      '@graph': properties.map((p) => ({
        '@type': 'Apartment',
        name: p.title,
        description: p.desc,
        image: p.image,
        numberOfRooms: p.beds,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: parseFloat(String(p.area).replace(/[^\d.]/g, '')) || undefined,
          unitCode: 'MTK',
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: p.location || 'CMC, Yetebaberut',
          addressLocality: 'Addis Ababa',
          addressCountry: 'ET',
        },
        offers: {
          '@type': 'Offer',
          price: p.price,
          priceCurrency: 'ETB',
          availability: 'https://schema.org/InStock',
          url: 'https://dreamersrealestate.netlify.app/',
        },
      })),
    };

    const script = document.createElement('script');
    script.id = 'property-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById('property-schema');
      if (el) el.remove();
    };
  }, [properties]);

  return null;
}