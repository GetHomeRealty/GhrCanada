'use client';
import { useState } from 'react';
import QuickForm from './QuickForm';

const n5 = ['1', '2', '3', '4', '5', '5+'];
const fields = [
  { name: 'address', label: 'Address', placeholder: 'Address', span: 2, required: true },
  { name: 'type', label: 'Type of home', type: 'select', placeholder: 'Type of home', options: ['FreeHold Townhouse', 'Condo Townhouse', 'Condo/Apartment', 'Semi-Detached', 'Detached', 'Other'] },
  { name: 'bedrooms', label: 'Bedrooms', type: 'select', placeholder: 'Number of Bedrooms', options: n5 },
  { name: 'basement', label: 'Basement', type: 'select', placeholder: 'Type of Basement', options: ['Finished', 'Partially Finished', 'Finished Walkout', 'Unfinished walkout', 'Others', 'None'] },
  { name: 'listing_status', label: 'Listing status', type: 'select', placeholder: 'Listing status', options: ['Not Currently Listed', 'For Sale by Owner', 'Listed with Agent'] },
  { name: 'parking', label: 'Parking', type: 'select', placeholder: 'Type of Parking', options: ['Attached', 'Built-in', 'Detached', 'Carport', 'None of the above'] },
  { name: 'garage', label: 'Garage spaces', type: 'select', placeholder: 'Garage Spaces', options: n5 },
  { name: 'name', placeholder: 'Full Name', span: 2, required: true },
  { name: 'phone', type: 'tel', placeholder: '(555) 555-5555', span: 2, required: true },
  { name: 'email', type: 'email', placeholder: 'Email', span: 2, required: true },
];

// "Free Home Evaluation": home details on the left, a map of the address on the right.
export default function HomeValueForm({ defaultPlace = 'Mississauga, ON' }) {
  const [place, setPlace] = useState(defaultPlace);
  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-12">
      <div>
        <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-muted">Step 1</p>
        <h2 className="mb-6 mt-2 font-modern text-[clamp(1.6rem,2.6vw,2.2rem)] font-light tracking-tight text-[#111]">Your home details</h2>
        <QuickForm
          form="Home evaluation"
          cols={2}
          fieldClass="h-12 w-full rounded-full border border-[#111]/15 bg-white shadow-[0_1px_2px_rgba(17,17,17,.06)] px-5 text-[15px] text-[#111] outline-none transition placeholder:text-[#111]/45 focus:border-[#111]/30 focus:bg-white"
          fields={fields}
          onAddress={(v) => v.trim() && setPlace(v)}
          submitLabel="Continue"
          submitClass="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-8 text-[15px] font-medium text-white shadow-sm transition hover:bg-brand-dark disabled:opacity-60"
        />
      </div>
      <div>
        <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-muted">On the map</p>
        <h2 className="mb-6 mt-2 font-modern text-[clamp(1.6rem,2.6vw,2.2rem)] font-light tracking-tight text-[#111]">Your home&apos;s location</h2>
        <iframe
          title="Map of your home"
          className="h-[360px] w-full rounded-2xl border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(place)}&output=embed`}
        />
        <p className="mt-4 text-[14px] text-muted">Type your address on the left to update the map.</p>
      </div>
    </div>
  );
}
