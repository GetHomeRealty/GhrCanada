'use client';
import { useState } from 'react';

const TYPES = {
  'Buyer & Seller': ['First Time Home Buyer', 'Foreclosure Home Buyer', 'Affordable Home Buyer', 'Pre-development Home Buyer', 'Pre-construction Condo Buyer', 'Apartment/Condo Buyer', 'Luxury Home Buyer', 'Commercial Buyer', 'First Time Home Seller', 'Undecided Home Seller', 'Future Home Seller'],
  Seller: ['First Time Home Seller', 'Undecided Home Seller', 'Future Home Seller'],
  Buyer: ['First Time Home Buyer', 'Foreclosure Home Buyer', 'Affordable Home Buyer', 'Pre-development Home Buyer', 'Pre-construction Condo Buyer', 'Apartment/Condo Buyer', 'Luxury Home Buyer', 'Commercial Buyer'],
  Renter: ['Apartment/Condo Renter', 'House Renter', 'Basement Renter', 'Commercial Lease'],
};

const field = 'h-[54px] w-full rounded-full border border-[#111]/15 bg-white px-5 text-[15px] outline-none focus:border-brand';

// The "I AM A" strip under the hero: one-line free consultation request.
export default function IAmBar() {
  const [role, setRole] = useState('Buyer & Seller');
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (!d.name && !d.email && !d.phone) return setError('Please enter your name, phone or email.');
    setState('sending');
    setError('');
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...d, form: `Free consultation: ${role}${d.kind ? ` (${d.kind})` : ''}`, page: location.href, consent: true }),
    }).catch(() => null);
    if (res?.ok) setState('done');
    else { setState('idle'); setError('Could not send. Please call us instead.'); }
  }

  return (
    <section className="bg-[#f4f2ee] pb-[28px] pt-[28px]" aria-label="Free consultation">
      <div className="px-3">
        <fieldset className="mx-auto grid max-w-[340px] grid-cols-2 gap-x-6 gap-y-2 text-[15px] leading-[22px] sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-y-1">
          <legend className="sr-only">I am a</legend>
          <span className="col-span-2 text-center font-head text-[17px] font-bold uppercase">I am a</span>
          {Object.keys(TYPES).map((r) => (
            <label key={r} className="flex min-h-[40px] cursor-pointer items-center gap-2 sm:min-h-[32px]">
              <input type="radio" name="role" checked={role === r} onChange={() => setRole(r)} className="h-[18px] w-[18px] shrink-0 accent-brand" />
              {r}
            </label>
          ))}
        </fieldset>
        {state === 'done' ? (
          <p role="status" className="mt-3 text-center text-sm font-semibold text-green-700">Thanks for sharing your details. We will get back to you soon!</p>
        ) : (
          <form onSubmit={submit} className="mt-7 grid gap-[15px] sm:grid-cols-2 lg:grid-cols-5">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <label className="sr-only" htmlFor="iam-kind">What type of {role} are you?</label>
            <select id="iam-kind" name="kind" defaultValue="" key={role} className={field}>
              <option value="">What type of {role} are you?</option>
              {TYPES[role].map((t) => <option key={t}>{t}</option>)}
            </select>
            <input name="name" aria-label="Full name" placeholder="Full name" autoComplete="name" className={field} />
            <input name="phone" aria-label="Phone" placeholder="(555) 555-5555" type="tel" autoComplete="tel" className={field} />
            <input name="email" aria-label="Email" placeholder="Email" type="email" autoComplete="email" className={field} />
            <button disabled={state === 'sending'} className="h-[54px] rounded-full bg-brand px-5 text-[14px] font-semibold text-white shadow-sm transition hover:bg-brand-dark">
              {state === 'sending' ? 'Sending…' : 'Get a free consultation'}
            </button>
            {error && <p role="alert" className="text-sm text-brand sm:col-span-2 lg:col-span-5">{error}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
