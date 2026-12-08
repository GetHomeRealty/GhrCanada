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
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <h2 className="mb-6 text-[19px] font-medium text-[#4b5a6a]">Your Home Details</h2>
        <QuickForm
          form="Home evaluation"
          cols={2}
          fieldClass="h-[47px] w-full bg-[#efefef] p-2.5 text-[15px] text-[#888796] outline-none placeholder:text-[#888796] focus:ring-1 focus:ring-brand"
          fields={fields}
          onAddress={(v) => v.trim() && setPlace(v)}
          submitLabel="Continue"
          submitClass="btn-red h-[47px] w-[192px] text-[15px] font-medium"
        />
      </div>
      <div>
        <h2 className="mb-6 text-[19px] font-medium text-[#4b5a6a]">Your Home&apos;s Location</h2>
        <iframe
          title="Map of your home"
          className="h-[337px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(place)}&output=embed`}
        />
        <p className="mt-[15px] text-[15px] font-medium text-[#002753]">📍 Type your address on the left to update the map.</p>
      </div>
    </div>
  );
}
