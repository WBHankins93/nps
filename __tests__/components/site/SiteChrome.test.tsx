import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { BUSINESS } from '@/lib/business';

describe('SiteHeader', () => {
  it('links home, keeps the phone one tap away and offers a quote', () => {
    render(<SiteHeader />);
    expect(screen.getByRole('link', { name: /nola pool solutions home/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: BUSINESS.phone.display })).toHaveAttribute('href', BUSINESS.phone.href);
    expect(screen.getByRole('link', { name: `Call ${BUSINESS.phone.display}` })).toHaveAttribute('href', BUSINESS.phone.href);
    expect(screen.getByRole('link', { name: /get a free quote/i })).toHaveAttribute('href', '/#quote');
  });

  it('has a skip link to the main content', () => {
    render(<SiteHeader />);
    expect(screen.getByRole('link', { name: /skip to content/i })).toHaveAttribute('href', '#main');
  });

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup();
    render(<SiteHeader />);
    const toggle = screen.getByRole('button', { name: /open menu/i });
    const panel = document.getElementById('mobile-nav')!;
    expect(panel).toHaveAttribute('hidden');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(panel).not.toHaveAttribute('hidden');
    await user.keyboard('{Escape}');
    expect(panel).toHaveAttribute('hidden');
  });
});

describe('SiteFooter', () => {
  it('shows the business facts from lib/business.ts', () => {
    render(<SiteFooter />);
    expect(screen.getByRole('link', { name: BUSINESS.phone.display })).toHaveAttribute('href', BUSINESS.phone.href);
    expect(screen.getByRole('link', { name: BUSINESS.email })).toHaveAttribute('href', `mailto:${BUSINESS.email}`);
    expect(screen.getByText(BUSINESS.hours.display)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /customer portal/i })).toHaveAttribute('href', BUSINESS.customerPortalUrl);
  });
});
