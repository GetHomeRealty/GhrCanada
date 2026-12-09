import Link from 'next/link';

// Shown wherever MLS® listings will appear, until the PropTx feed is connected
// (see LISTINGS_LIVE in lib/listings.js).
// modern (default): rounded warm panel and pill buttons; modern={false} keeps the classic look.
export default function ListingsComingSoon({ className = '', modern = true }) {
  const btn = modern ? 'rounded-full px-6 h-11' : 'h-[42px] px-6';
  return (
    <div className={`mx-auto max-w-[760px] px-6 py-10 text-center ${modern ? 'rounded-2xl bg-[#f4f2ee]' : 'bg-soft'} ${className}`}>
      <h3 className={modern ? "font-modern text-[26px] font-light tracking-tight text-[#111]" : "text-[22px] font-semibold text-[#111]"}>MLS® search coming soon</h3>
      <p className="mt-3 text-[15px] leading-6 text-ink/80">
        We are connecting live MLS® listings to our new website. Until then, tell us what you are looking for and an agent will send you matching homes.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/new-listing-alert" className={`inline-flex items-center bg-brand text-[14px] font-medium text-white transition hover:bg-brand-dark ${btn}`}>Get new listing alerts</Link>
        <Link href="/contact" className={`inline-flex items-center border text-[14px] font-medium transition ${modern ? 'border-[#111]/20 bg-white text-[#111] hover:border-[#111]' : 'border-brand text-brand hover:bg-brand hover:text-white'} ${btn}`}>Contact an agent</Link>
      </div>
    </div>
  );
}
