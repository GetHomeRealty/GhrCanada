'use client';
import { useEffect, useRef, useState } from 'react';

const field = 'w-full rounded-[6px] border border-[#d9dde3] bg-white px-4 text-[15px] outline-none transition focus:border-brand';

// "Write a review" on /testimonials. Sends to /api/reviews; the review is held for
// approval in the admin and only then appears on the site.
export default function ReviewForm({ agents = [] }) {
  const box = useRef(null);
  const [stars, setStars] = useState(5);
  const [hover, setHover] = useState(0);
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');

  // Links to /testimonials#submit open the form.
  useEffect(() => {
    const open = () => {
      if (location.hash === '#submit' && box.current) {
        box.current.open = true;
        box.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState('sending');
    setError('');
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...d, stars }),
    }).catch(() => null);
    if (res?.ok) return setState('done');
    setState('idle');
    setError((await res?.json().catch(() => null))?.error || 'Something went wrong. Please try again.');
  }

  return (
    <details ref={box} id="submit" className="group mx-auto mt-[30px] max-w-[885px] scroll-mt-40 text-center">
      <summary className="btn-red mx-auto inline-flex h-[47px] cursor-pointer list-none items-center px-8 text-[17px] font-medium group-open:hidden">Write a Review</summary>
      <section className="rounded-[10px] bg-[#f8f8f8] p-6 text-left md:p-[30px]">
        {state === 'done' ? (
          <div role="status" className="py-6 text-center">
            <p className="text-[40px] leading-none text-[#f5b301]">★★★★★</p>
            <h2 className="mt-4 text-xl font-semibold text-[#111]">Thank you for your review!</h2>
            <p className="mx-auto mt-2 max-w-[480px] text-[15px] leading-relaxed text-muted">
              It has been sent to our team and will appear on the website once it is approved.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
            <h2 className="text-xl font-semibold text-[#4b5a6a] sm:col-span-2">Submit Your Review</h2>
            <div className="sm:col-span-2">
              <p className="mb-1.5 text-[14px] font-medium text-[#333]">Your rating</p>
              <div className="flex gap-1" role="radiogroup" aria-label="Rating" onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={stars === n}
                    aria-label={`${n} star${n > 1 ? 's' : ''}`}
                    onClick={() => setStars(n)}
                    onMouseEnter={() => setHover(n)}
                    className={`text-[34px] leading-none transition hover:scale-110 ${(hover || stars) >= n ? 'text-[#f5b301]' : 'text-[#d6d8dd]'}`}
                  >★</button>
                ))}
              </div>
            </div>
            <input name="name" required maxLength={80} placeholder="Full name *" className={`${field} h-12`} />
            <input name="email" type="email" required placeholder="Email * (not published)" className={`${field} h-12`} />
            <input name="agent" list="review-agents" maxLength={120} placeholder="Agent you worked with" className={`${field} h-12 sm:col-span-2`} />
            {agents.length > 0 && <datalist id="review-agents">{agents.map((a) => <option key={a} value={a} />)}</datalist>}
            <textarea name="text" required minLength={20} maxLength={3000} rows={5} placeholder="Your review *" className={`${field} py-3 sm:col-span-2`} />
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            {error && <p role="alert" className="text-[14px] text-brand sm:col-span-2">{error}</p>}
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button disabled={state === 'sending'} className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-8 text-[15px] font-medium text-white shadow-sm transition hover:bg-brand-dark disabled:opacity-60">
                {state === 'sending' ? 'Sending…' : 'Submit review'}
              </button>
              <p className="text-[13px] text-muted">Reviews are checked by our team before they appear on the site.</p>
            </div>
          </form>
        )}
      </section>
    </details>
  );
}
