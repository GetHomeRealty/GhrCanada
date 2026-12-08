'use client';
import { useState } from 'react';
import Link from 'next/link';
import { sendLead } from '@/lib/lead-client';

// Forms for the three full-screen lead pages. Same fields, order and wording
// as the current site: variant = 'reports' | 'exclusive' | 'just-listed'.
const REPORTS = [
  'Top 10 Reasons To Consider Relocating',
  'Tips For A Smooth Move',
  'Return On Renovations Guide',
  'Renting Versus Buying',
  "Maximizing Your Home's Value 15 Tips To Boost",
  'Guide To Finding The Perfect Home',
  'Considering Selling Your Home Without A Realtor?',
  '10 Questions To Consider When Choosing A Realtor',
  '8 Common Mistakes To Avoid When Selling Your Home',
  '10 Valuable Secrets For Home Buying Success',
];
const PRICES = [100, 125, 150, 200, 225, 250, 300, 325, 350, 400, 425, 450, 500, 525, 550, 600, 625, 650, 700, 725, 750, 800, 825, 850, 900, 925, 950]
  .map((k) => `$${k},000`)
  .concat('$1 million +');
const SELECTS = [
  ['own_rent', 'Currently Own or Rent', ['Currently Rent', 'Currently Own']],
  ['purchase', 'I am looking to purchase', ['next 30 days', '30-90 days', 'Next 3-6 months', 'Next 6-9 Months', 'Next 9-12 Months', 'Next 12-18 Months']],
  ['min_price', 'Minimum purchase price', PRICES],
  ['max_price', 'Maximum Purchase Price', PRICES],
];
const CONSENT = 'You hereby consent to receive calls or texts messages from www.gethomerealty.ca. You may unsubscribe at any time by clicking the UNSUBSCRIBE link in the email or by replying "UNSUBSCRIBE" to the text message.';

const input = 'h-[45px] w-full rounded border border-[#b2b2b2] bg-white px-3 text-base outline-none focus:border-[#f80505]';
const h5 = 'text-left text-[17px] font-semibold';
const label = 'mb-1 block text-left text-[14px] text-black';

function Contact({ labels = false }) {
  const f = [['name', 'text', 'Name', 'name'], ['email', 'email', 'Email', 'email'], ['phone', 'tel', 'Phone', 'tel']];
  return f.map(([name, type, text, auto]) => (
    <div key={name}>
      {labels && <label htmlFor={`lf-${name}`} className={label}>{text}<span className="text-[#dc3545]">*</span></label>}
      <input id={`lf-${name}`} name={name} type={type} required placeholder={`${text}*`} aria-label={text} autoComplete={auto} className={input} />
    </div>
  ));
}

function Select({ name, text, options, required }) {
  return (
    <div>
      <label htmlFor={`lf-${name}`} className={label}>{text}{required && <span className="text-[#dc3545]"> *</span>}</label>
      <select id={`lf-${name}`} name={name} required={required} defaultValue="" className={input}>
        <option value="">Please Select</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

function IAm({ star = false, className = '' }) {
  return (
    <fieldset className={className}>
      <legend className={`${h5} mb-2 px-1`}>I am a:{star && <span className="text-[#dc3545]">*</span>}</legend>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {['Buyer', 'Seller', 'Renter', 'Investor'].map((o, i) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name="iam" value={o} defaultChecked={i === 0} className="peer sr-only" />
            <span className="block rounded border border-[#f80505] p-2.5 text-center transition peer-checked:bg-[#f80505] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#f80505]/40">{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function LandingForm({ variant, form }) {
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const [picked, setPicked] = useState([]);

  async function onSubmit(e) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (variant === 'reports' && !picked.length) return setError('*Select atleast one report');
    const details = { 'I am a': fd.iam };
    if (variant === 'reports') details.Reports = picked.join('; ');
    if (variant === 'exclusive') {
      details['Best time to contact me'] = fd.time;
      for (const [name, text] of SELECTS) if (fd[name]) details[text] = fd[name];
      details['Working with an agent'] = fd.agent;
    }
    setState('sending');
    setError('');
    try {
      await sendLead({ name: fd.name, email: fd.email, phone: fd.phone, message: fd.message, details, form, website: fd.website, consent: true });
      setState('done');
    } catch (err) {
      setState('idle');
      setError(err.message);
    }
  }

  if (state === 'done') {
    return <p role="status" className="rounded bg-green-50 p-4 text-green-800">Thank you. We received your details and will get back to you soon.</p>;
  }

  const toggle = (r) => setPicked((p) => (p.includes(r) ? p.filter((x) => x !== r) : [...p, r]));
  const submit = (text) => (
    <button type="submit" disabled={state === 'sending'} className="h-[50px] w-full rounded bg-[#f80505] text-[18px] text-white transition hover:bg-[#d40404] disabled:opacity-60">
      {state === 'sending' ? 'Sending…' : text}
    </button>
  );
  const consent = <p className="px-2.5 py-4 text-center text-[13px] leading-[1.4] text-[#8d8d8d]">{CONSENT}</p>;
  const trap = <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />;
  const alert = error && <p role="alert" className="pb-2 text-left text-sm text-[#dc3545]">{error}</p>;

  if (variant === 'reports') {
    return (
      <form onSubmit={onSubmit}>
        {trap}
        <div className="grid gap-4 sm:grid-cols-3"><Contact /></div>
        <h2 className={`${h5} pt-[15px]`}>Reports</h2>
        <p className="text-left text-[14px]">
          <button type="button" onClick={() => setPicked(picked.length === REPORTS.length ? [] : REPORTS)} className="text-[#0d6efd] underline">Click here to select all</button>
        </p>
        <div className="grid grid-flow-col grid-rows-10 text-left sm:grid-rows-5">
          {REPORTS.map((r) => (
            <label key={r} className="flex cursor-pointer items-center gap-2 pt-2.5 text-[14px]">
              <input type="checkbox" checked={picked.includes(r)} onChange={() => toggle(r)} className="h-4 w-4 accent-[#f80505]" />{r}
            </label>
          ))}
        </div>
        <IAm className="pt-5" />
        {consent}
        {alert}
        {submit('Get Free Report')}
      </form>
    );
  }

  if (variant === 'exclusive') {
    return (
      <form onSubmit={onSubmit}>
        {trap}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Contact labels />
          <Select name="time" text="Best time to contact me" options={['Morning', 'Afternoon', 'Evening', 'Anytime']} required />
        </div>
        <h2 className={`${h5} my-[15px]`}>Additional Information</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SELECTS.map(([name, text, options]) => <Select key={name} name={name} text={text} options={options} />)}
        </div>
        <fieldset className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 text-left">
          <legend className="float-left text-[17px] font-medium">Are you working with an agent?</legend>
          {['Yes', 'No'].map((o, i) => (
            <label key={o} className="flex cursor-pointer items-center gap-2">
              <input type="radio" name="agent" value={o} defaultChecked={i === 0} className="h-4 w-4 accent-[#f80505]" />{o}
            </label>
          ))}
        </fieldset>
        <IAm star className="clear-both pt-5" />
        <label htmlFor="lf-message" className={`${label} pt-[15px]`}>Special requirements for your home or neighbourhood:</label>
        <textarea id="lf-message" name="message" rows={3} placeholder="Special requirements for your home or neighbourhood:" className={`${input} h-auto py-2`} />
        {consent}
        {alert}
        {submit('Submit')}
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      {trap}
      <div className="grid gap-4 sm:grid-cols-3"><Contact /></div>
      <IAm className="pt-5" />
      <label className="flex items-center justify-center gap-2 py-5 text-[16px]">
        <input type="checkbox" required defaultChecked className="h-4 w-4 accent-[#0d6efd]" />
        <span>I agree to the <Link href="/terms-and-conditions" className="text-[#0d6efd]">Terms and Conditions</Link></span>
      </label>
      {alert}
      {submit('Free Instant Access')}
      <p className="pt-5 text-[14px] leading-6 text-[#8d8d8d]">We will not share or sell your information.<br />We take your privacy seriously.</p>
    </form>
  );
}
