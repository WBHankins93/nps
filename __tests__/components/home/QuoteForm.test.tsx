import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import QuoteForm, { validate } from '@/components/home/QuoteForm';

describe('QuoteForm', () => {
  const fetchMock = vi.fn();
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('validates name and email', () => {
    expect(validate({ name: '', email: 'nope' })).toEqual({
      name: expect.any(String),
      email: expect.any(String),
    });
    expect(validate({ name: 'Ana', email: 'ana@example.com' })).toEqual({});
  });

  it('shows inline errors and does not send an incomplete form', async () => {
    const user = userEvent.setup();
    render(<QuoteForm />);
    await user.click(screen.getByRole('button', { name: /send request/i }));
    expect(screen.getByText(/enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/enter an email/i)).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('posts the fields the contact API expects and shows success', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
    const user = userEvent.setup();
    render(<QuoteForm />);
    await user.type(screen.getByLabelText('Name'), 'Ana Diaz');
    await user.type(screen.getByLabelText('Email'), 'ana@example.com');
    await user.selectOptions(screen.getByLabelText(/what do you need/i), 'repair');
    await user.click(screen.getByRole('button', { name: /send request/i }));

    expect(fetchMock).toHaveBeenCalledWith('/api/contact', expect.objectContaining({ method: 'POST' }));
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body).toMatchObject({ name: 'Ana Diaz', email: 'ana@example.com', service: 'repair' });
    expect(await screen.findByRole('status')).toHaveTextContent(/request sent/i);
  });

  it('keeps the form and offers the phone number when sending fails', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500 });
    const user = userEvent.setup();
    render(<QuoteForm />);
    await user.type(screen.getByLabelText('Name'), 'Ana Diaz');
    await user.type(screen.getByLabelText('Email'), 'ana@example.com');
    await user.click(screen.getByRole('button', { name: /send request/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/didn't send/i);
    expect(alert.querySelector('a[href="tel:+15044503496"]')).not.toBeNull();
    expect(screen.getByLabelText('Name')).toHaveValue('Ana Diaz');
  });
});
