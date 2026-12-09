import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import StructuredData from '@/components/StructuredData';

function schemas() {
  const { container } = render(<StructuredData />);
  return [...container.querySelectorAll('script[type="application/ld+json"]')].map(
    (s) => JSON.parse(s.innerHTML),
  );
}

describe('StructuredData', () => {
  it('emits only LocalBusiness and Organization schema', () => {
    expect(schemas().map((s) => s['@type'])).toEqual(['LocalBusiness', 'Organization']);
  });

  it('carries no rating or review markup', () => {
    const json = JSON.stringify(schemas());
    expect(json).not.toContain('aggregateRating');
    expect(json).not.toContain('"Review"');
  });

  it('uses one Mon to Sat hours spec with no expiry', () => {
    const [business] = schemas();
    expect(business.openingHoursSpecification).toEqual([
      expect.objectContaining({
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '17:00',
      }),
    ]);
    expect(JSON.stringify(business)).not.toMatch(/validFrom|validThrough/);
  });

  it('has a valid service-area address with no street or addressArea', () => {
    const [business] = schemas();
    expect(business.address).toEqual({
      '@type': 'PostalAddress',
      addressLocality: 'New Orleans',
      addressRegion: 'LA',
      addressCountry: 'US',
    });
  });

  it('uses the real phone number', () => {
    const [business, org] = schemas();
    expect(business.telephone).toBe('+15044503496');
    expect(org.contactPoint.telephone).toBe('+15044503496');
  });
});
