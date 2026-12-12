import { useEffect } from 'react';
import { BUSINESS } from '../data/business';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  schemaType?: 'LocalBusiness' | 'WebPage' | 'Service';
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({ title, description, path, schemaType = 'LocalBusiness' }: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:site_name', BUSINESS.name);
    upsertMeta('property', 'og:url', `${window.location.origin}${path}`);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${window.location.origin}${path}`);

    const ldJsonId = 'abbu-localbusiness-jsonld';
    let script = document.getElementById(ldJsonId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = ldJsonId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': schemaType === 'LocalBusiness' ? ['AutoRepair', 'LocalBusiness'] : schemaType,
      name: BUSINESS.name,
      alternateName: BUSINESS.shortName,
      telephone: BUSINESS.phoneDisplay,
      url: window.location.origin,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${BUSINESS.address.houseNo}, ${BUSINESS.address.landmark}, ${BUSINESS.address.street}`,
        addressLocality: BUSINESS.address.city,
        addressRegion: BUSINESS.address.state,
        postalCode: BUSINESS.address.postalCode,
        addressCountry: 'IN',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '20:30',
        },
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: BUSINESS.rating.score,
        bestRating: BUSINESS.rating.outOf,
        reviewCount: BUSINESS.rating.reviewCount,
      },
    };

    script.textContent = JSON.stringify(structuredData);
  }, [title, description, path, schemaType]);

  return null;
}
