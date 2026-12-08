'use client';
import { useState } from 'react';

const FIELD = {
  name: { label: 'Full name', type: 'text', autoComplete: 'name' },
  email: { label: 'Email', type: 'email', autoComplete: 'email' },
  phone: { label: 'Phone', type: 'tel', autoComplete: 'tel' },
  address: { label: 'Property address', type: 'text', autoComplete: 'street-address' },
  city: { label: 'City / neighbourhood', type: 'text' },
  budget: { label: 'Price range', type: 'text' },
  message: { label: 'Message', type: 'textarea' },
};

export default function LeadForm({
  form,
  project,
  fields = ['name', 'email', 'phone', 'message'],
  submitLabel = 'Send',
  compact = false,
  dark = false,
  defaultMessage = '',
}) {
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    if (!data.consent && !compact) {
      setError('Please agree to be contacted.');
      return;
    }
    setState('sending');
    setError('');
    const params = new URLSearchParams(window.location.search);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          consent: compact ? true : data.consent === 'on',
          form,
          project,
          page: window.location.href,
          utm_source: params.get('utm_source') || undefined,
          utm_medium: params.get('utm_medium') || undefined,
          utm_campaign: params.get('utm_campaign') || undefined,
          gclid: params.get('gclid') || undefined,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong. Please call us instead.');
      setState('done');
      e.target.reset();
    } catch (err) {
      setState('idle');
      setError(err.message);
    }
  }

  if (state === 'done') {
    return (
      <div role="status" className={`rounded-md p-4 text-sm ${dark ? 'bg-white/10 text-white' : 'bg-green-50 text-green-800'}`}>
        Thank you. We received your details and will get back to you soon.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={compact ? 'flex flex-col gap-2 sm:flex-row' : 'grid gap-3 sm:grid-cols-2'} noValidate={false}>
      {/* Spam trap: humans never see or fill this field. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {fields.map((f) => {
        const def = FIELD[f];
        const id = `${form}-${f}`.replace(/\W+/g, '-');
        const wide = f === 'message' || f === 'address' || compact;
        return (
          <div key={f} className={wide && !compact ? 'sm:col-span-2' : compact ? 'flex-1' : ''}>
            <label htmlFor={id} className={compact ? 'sr-only' : 'label'}>{def.label}</label>
            {def.type === 'textarea' ? (
              <textarea id={id} name={f} rows={4} className="input" defaultValue={defaultMessage} />
            ) : (
              <input
                id={id}
                name={f}
                type={def.type}
                autoComplete={def.autoComplete}
                placeholder={compact ? def.label : undefined}
                required={f === 'email' && compact}
                className="input"
              />
            )}
          </div>
        );
      })}
      {!compact && (
        <label className="flex items-start gap-2 text-xs text-muted sm:col-span-2">
          <input type="checkbox" name="consent" className="mt-0.5 accent-brand" />
          <span>I agree to be contacted by Get Home Realty by phone, email or text about my enquiry. I can unsubscribe at any time.</span>
        </label>
      )}
      {error && <p role="alert" className={`text-sm ${dark ? 'text-red-300' : 'text-brand'} sm:col-span-2`}>{error}</p>}
      <div className={compact ? '' : 'sm:col-span-2'}>
        <button type="submit" disabled={state === 'sending'} className="btn-brand w-full sm:w-auto">
          {state === 'sending' ? 'Sending…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
