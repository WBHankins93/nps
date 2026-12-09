/**
 * Structured Data (JSON-LD) for SEO
 * LocalBusiness + Organization schema, built from lib/business.ts so the
 * markup and the visible page can't drift apart.
 *
 * Deliberately absent (see SEO_REMEDIATION.md P0-1):
 * - aggregateRating: self-serving ratings on a LocalBusiness page aren't
 *   eligible for stars, and the old 50-review claim didn't match Google (3).
 * - Review markup for on-page testimonials, for the same reason.
 */

import { BUSINESS } from '@/lib/business';

export default function StructuredData() {
  const siteUrl = BUSINESS.url;
  const geo = {
    "@type": "GeoCoordinates",
    "latitude": BUSINESS.geo.latitude,
    "longitude": BUSINESS.geo.longitude,
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}#organization`,
    "name": BUSINESS.name,
    "image": `${siteUrl}/logo.png`,
    "logo": `${siteUrl}/logo.png`,
    "url": siteUrl,
    "telephone": BUSINESS.phone.e164,
    "email": BUSINESS.email,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": BUSINESS.locality,
      "addressRegion": BUSINESS.region,
      "addressCountry": BUSINESS.country,
    },
    "geo": geo,
    "areaServed": BUSINESS.serviceAreas.map((name) => ({ "@type": "City", "name": name })),
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": BUSINESS.hours.days,
        "opens": BUSINESS.hours.opens,
        "closes": BUSINESS.hours.closes,
      },
    ],
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": geo,
      "geoRadius": {
        "@type": "Distance",
        "value": String(BUSINESS.geo.radiusMiles),
        "unitCode": "SMI",
      },
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Pool Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Pool Maintenance",
            "description": "Weekly or bi-weekly pool maintenance including chemistry testing, cleaning, and equipment inspection",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Equipment Repair",
            "description": "Professional pool equipment repair and diagnostics for pumps, filters, heaters, and automation systems",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Pool Renovation",
            "description": "Expert guidance and consultation for pool renovation projects including resurfacing, tile replacement, and upgrades",
          },
        },
      ],
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": BUSINESS.name,
    "url": siteUrl,
    "logo": `${siteUrl}/logo.png`,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": BUSINESS.phone.e164,
      "contactType": "customer service",
      "email": BUSINESS.email,
      "areaServed": "US",
      "availableLanguage": "English",
    },
    // Add social profiles here only once they exist and are active.
    "sameAs": [] as string[],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
    </>
  );
}
