import { BEDROOM_DATA } from '../Components/Data/bedroomData';
import PropertyCard from '../Components/PropertyCard';
import PropertySchema from '../Components/PropertySchema';
import { useLang } from '../i18n/LanguageContext';

const allProperties = Object.values(BEDROOM_DATA || {}).flatMap(
  (group) => group?.properties || []
);

export default function Properties() {
  const { t } = useLang();

  return (
    <>
      <PropertySchema properties={allProperties} />
      <section className="py-5 bg-light shadow-sm" id="properties">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-0">
              Apartments for Sale in CMC, Yetebaberut — Addis Ababa
            </h2>
            <p className="text-secondary mt-2">
              Modern 1, 2 &amp; 3-bedroom apartments near CMC Africa Convention. Up to 30% discount.
            </p>
            <div
              className="mx-auto mt-3 rounded-pill"
              style={{ width: 64, height: 4, background: 'var(--bs-primary)', opacity: 0.75 }}
              aria-hidden="true"
            />
          </div>

          {allProperties.length > 0 ? (
            <div className="row g-4">
              {allProperties.map((p) => (
                <div className="col-12 col-md-6 col-lg-4" key={p.id}>
                  <PropertyCard property={p} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <p className="text-secondary mb-0">
                {t.properties_empty || 'No properties available.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}