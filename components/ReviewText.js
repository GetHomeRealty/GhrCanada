'use client';
import { useState } from 'react';

// Long reviews show the first ~300 characters with "Show More", like the current site.
export default function ReviewText({ text, limit = 300 }) {
  const [open, setOpen] = useState(false);
  const long = text.length > limit;
  const short = long ? `${text.slice(0, text.lastIndexOf(' ', limit))}...` : text;
  return (
    <p className="whitespace-pre-line text-[15px] leading-[30px] text-[#626b78]">
      {open || !long ? text : short}
      {long && (
        <>
          {' '}
          <button type="button" onClick={() => setOpen(!open)} className="font-medium text-brand hover:underline">
            {open ? 'Show Less' : 'Show More'}
          </button>
        </>
      )}
    </p>
  );
}
