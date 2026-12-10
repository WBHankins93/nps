import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import HomePage from '@/app/page';
import { FAQS } from '@/components/home/Faq';
import { BUSINESS } from '@/lib/business';

describe('Home page', () => {
  it('has exactly one H1 carrying the location keyword', () => {
    render(<HomePage />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(/new orleans/i);
  });

  it('has the SEO outline: at least five H2 sections', () => {
    render(<HomePage />);
    const h2s = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(h2s.length).toBeGreaterThanOrEqual(5);
    expect(h2s).toEqual(expect.arrayContaining(['Where we work', 'Questions we hear a lot', 'Get a free quote']));
  });

  it('carries 500+ words of real content', () => {
    const { container } = render(<HomePage />);
    const words = (container.textContent ?? '').split(/\s+/).filter(Boolean);
    expect(words.length).toBeGreaterThanOrEqual(500);
  });

  it('uses the E.164 phone link everywhere', () => {
    const { container } = render(<HomePage />);
    const tels = [...container.querySelectorAll('a[href^="tel:"]')].map((a) => a.getAttribute('href'));
    expect(tels.length).toBeGreaterThan(0);
    expect(new Set(tels)).toEqual(new Set([BUSINESS.phone.href]));
  });

  it('shows the confirmed hours and service areas', () => {
    const { container } = render(<HomePage />);
    const text = container.textContent ?? '';
    expect(text).toContain(BUSINESS.hours.display);
    for (const area of BUSINESS.serviceAreas) expect(text).toContain(area);
  });

  it('follows the copy rules: no unconfirmed claims, placeholders or em dashes', () => {
    const { container } = render(<HomePage />);
    const text = container.textContent ?? '';
    expect(text).not.toMatch(/westbank/i);
    expect(text).not.toMatch(/\bTBD\b/);
    expect(text).not.toMatch(/one business day/i);
    expect(text).not.toMatch(/by appointment/i);
    expect(text).not.toContain('—');
  });

  it('server-renders every FAQ answer and matching FAQPage JSON-LD', () => {
    const { container } = render(<HomePage />);
    for (const f of FAQS) expect(container.textContent).toContain(f.a);
    const ld = [...container.querySelectorAll('script[type="application/ld+json"]')]
      .map((s) => JSON.parse(s.textContent ?? '{}'))
      .find((d) => d['@type'] === 'FAQPage');
    expect(ld.mainEntity).toHaveLength(FAQS.length);
    expect(ld.mainEntity[0].acceptedAnswer.text).toBe(FAQS[0].a);
  });

  it('gives every gallery photo descriptive alt text', () => {
    const { container } = render(<HomePage />);
    const galleryImgs = container.querySelectorAll('#work .gallery img');
    expect(galleryImgs.length).toBe(8);
    galleryImgs.forEach((img) => expect(img.getAttribute('alt')?.length).toBeGreaterThan(10));
  });
});
