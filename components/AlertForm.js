'use client';
import { useState } from 'react';
import { sendLead } from '@/lib/lead-client';

// White location bar with the blue GET UPDATE button, as on the current
// site's alert screens. After a location is entered it asks who to send
// the updates to, then files the request as a lead.
export default function AlertForm({ form }) {
  const [address, setAddress] = useState('');
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const field = 'h-[50px] w-full rounded-[3px] bg-white px-3 text-[14px] font-medium text-[#212529] outline-none placeholder:text-[#64686a]';
  const button = 'h-[50px] w-full shrink-0 rounded-[3px] bg-[#00529f] text-[13px] font-bold uppercase text-white transition hover:bg-[#003f7a] disabled:opacity-60 sm:h-[65px] sm:w-[239px] sm:text-[14px]';

  async function onSubmit(e) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (!address) return setAddress(fd.address.trim());
    setState('sending');
    setError('');
    try {
      await sendLead({ name: fd.name, email: fd.email, phone: fd.phone, details: { 'Preferred location': address }, form, website: fd.website, consent: true });
      setState('done');
    } catch (err) {
      setState('idle');
      setError(err.message);
    }
  }

  if (state === 'done') {
    return <p role="status" className="mt-[25px] rounded-[3px] bg-white p-5 font-semibold text-[#00529f]">Thank you. We will send updates for {address}.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="mt-[25px]">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {!address ? (
        <div className="flex flex-col gap-1 rounded-[3px] bg-white p-[5px] sm:flex-row">
          <input name="address" required placeholder="Type your preferred location" aria-label="Preferred location" className={`${field} sm:h-[65px]`} />
          <button type="submit" className={button}>Get Update</button>
        </div>
      ) : (
        <>
          <p className="mb-2 text-[14px] font-semibold">
            Updates for {address}. <button type="button" onClick={() => setAddress('')} className="underline">Change</button>
          </p>
          <div className="grid gap-1 rounded-[3px] bg-white p-[5px] sm:grid-cols-3">
            <input name="name" required placeholder="Name*" aria-label="Name" autoComplete="name" className={`${field} border border-[#ced4da]`} />
            <input name="email" type="email" required placeholder="Email*" aria-label="Email" autoComplete="email" className={`${field} border border-[#ced4da]`} />
            <input name="phone" type="tel" required placeholder="Phone*" aria-label="Phone" autoComplete="tel" className={`${field} border border-[#ced4da]`} />
            <button type="submit" disabled={state === 'sending'} className={`${button} sm:col-span-3 sm:!h-[50px] sm:!w-full`}>{state === 'sending' ? 'Sending…' : 'Get Update'}</button>
          </div>
        </>
      )}
      {error && <p role="alert" className="mt-2 text-sm font-semibold">{error}</p>}
    </form>
  );
}
