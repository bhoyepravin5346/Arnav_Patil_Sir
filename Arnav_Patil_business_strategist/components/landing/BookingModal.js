'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import data from '@/data/landing.json';

const { booking } = data;

const fields = [
  { name: 'name', label: 'Full Name', type: 'text', autoComplete: 'name' },
  { name: 'phone', label: 'WhatsApp Number (10 digits)', type: 'tel', autoComplete: 'tel-national' },
  { name: 'business', label: 'Jewellery Business Name', type: 'text', autoComplete: 'organization' },
  { name: 'city', label: 'City', type: 'text', autoComplete: 'address-level2' },
];

const empty = { name: '', phone: '', business: '', city: '' };

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  useEffect(() => {
    const show = () => { setStatus({ type: 'idle', message: '' }); setOpen(true); };
    window.addEventListener('openBooking', show);
    return () => window.removeEventListener('openBooking', show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.phone.length !== 10) {
      setStatus({ type: 'error', message: 'Please enter a valid 10-digit WhatsApp number.' });
      return;
    }
    setStatus({ type: 'loading', message: '' });

    if (booking.leadEndpoint) {
      try {
        const res = await fetch(booking.leadEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error(res.statusText);
      } catch {
        setStatus({ type: 'error', message: 'Your details could not be sent. Please try again.' });
        return;
      }
    }

    if (booking.paymentUrl) {
      window.location.assign(booking.paymentUrl);
      return;
    }

    setStatus({
      type: 'info',
      message: booking.leadEndpoint
        ? 'Your details have been received. Our team will contact you about the payment.'
        : 'Online booking is not open yet. Your details have not been sent.',
    });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-night/80" onClick={() => setOpen(false)} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl"
      >
        <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-3 top-3 p-2 text-muted">
          <X size={20} />
        </button>
        <h2 id="booking-title" className="pr-8 text-xl font-bold text-ink">Fill in Your Details</h2>
        <p className="mt-1 text-sm text-muted">{booking.caption} • {booking.price}</p>

        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          {fields.map((f) => (
            <label key={f.name} className="block text-sm font-semibold text-ink">
              {f.label}
              <input
                {...f}
                label={undefined}
                required
                inputMode={f.type === 'tel' ? 'numeric' : undefined}
                value={form[f.name]}
                onChange={onChange}
                className="mt-1 w-full rounded-xl border border-ink/15 bg-page px-4 py-3 text-base font-normal outline-none focus:border-orange focus:ring-2 focus:ring-orange/30"
              />
            </label>
          ))}
          {status.message && (
            <p role="alert" className={`text-sm font-semibold ${status.type === 'error' ? 'text-red-700' : 'text-ink'}`}>
              {status.message}
            </p>
          )}
          <button type="submit" disabled={status.type === 'loading'} className="btn-orange w-full py-4 text-base font-extrabold disabled:opacity-60">
            {status.type === 'loading' ? 'Please wait…' : `Continue to Pay ${booking.price}`}
          </button>
        </form>
      </div>
    </div>
  );
}
