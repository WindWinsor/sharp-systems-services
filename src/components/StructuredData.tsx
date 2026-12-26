import { BUSINESS_INFO, SERVICE_CATEGORIES } from '../data/business';

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: BUSINESS_INFO.name,
  description:
    'IT infrastructure company in Nashik providing networking, servers and computers, storage and backup, IT security, CCTV and web development for industrial and corporate organisations.',
  foundingDate: BUSINESS_INFO.established,
  telephone: '+919890160087',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Plot No. 4, Indrayani, Ganesh Nagar, Mumbai-Agra Highway, Opposite Bal Bharti, Rajiv Nagar',
    addressLocality: 'Nashik',
    addressRegion: 'Maharashtra',
    postalCode: '422009',
    addressCountry: 'IN',
  },
  areaServed: { '@type': 'City', name: 'Nashik' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'IT infrastructure services',
    itemListElement: SERVICE_CATEGORIES.map((category) => ({
      '@type': 'OfferCatalog',
      name: category.title,
      itemListElement: category.services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
        },
      })),
    })),
  },
};

/** Schema.org data generated from the service list, so the two never drift apart. */
export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, '\\u003c') }}
    />
  );
}
