/**
 * Business facts: the single source of truth for schema, page copy and metadata.
 * Values come from SEO_REMEDIATION.md section 1. Change them here, nowhere else.
 */

export const BUSINESS = {
  name: 'NOLA Pool Solutions',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://nolapoolsolutions.com',
  phone: {
    display: '(504) 450-3496',
    e164: '+15044503496',
    href: 'tel:+15044503496',
  },
  email: 'nolapoolsolutions@gmail.com',
  // Service-area business: no street address, on the site or in schema.
  locality: 'New Orleans',
  region: 'LA',
  country: 'US',
  regionLabel: 'Greater New Orleans',
  serviceAreas: ['New Orleans', 'Metairie', 'Kenner', 'Covington', 'Mandeville'],
  geo: { latitude: 29.9511, longitude: -90.0715, radiusMiles: 50 },
  hours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '08:00',
    closes: '17:00',
    display: 'Mon to Sat, 8am to 5pm',
  },
  trustClaim: 'Licensed, insured, trusted by 500+ NOLA families',
  familiesServed: '500+',
  // Google rating as confirmed in SEO_REMEDIATION section 1 (Dec 2026). Update it when it changes.
  googleReviews: {
    rating: '5.0',
    url:
      process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL ||
      'https://www.google.com/maps/search/?api=1&query=NOLA+Pool+Solutions+New+Orleans',
  },
  customerPortalUrl: 'https://getskimmer.com/Account/Login/',
} as const;
