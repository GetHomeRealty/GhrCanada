// Plain GET form: works without JavaScript and gives shareable search URLs.
const field = 'h-11 w-full rounded-full border border-[#111]/15 bg-white px-4 text-[14px] text-[#111] outline-none transition focus:border-[#111]/40';
const lab = 'mb-1.5 block pl-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted';

export default function SearchBar({ q = {}, action = '/properties' }) {
  return (
    <form action={action} method="get" className="grid gap-4 rounded-2xl border border-[#111]/10 bg-white p-5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.18)] sm:grid-cols-2 lg:grid-cols-6">
      <div className="lg:col-span-2">
        <label htmlFor="s-place" className={lab}>City or address</label>
        <input id="s-place" name="place" defaultValue={q.place || ''} placeholder="e.g. Mississauga" className={field} />
      </div>
      <div>
        <label htmlFor="s-tx" className={lab}>Buy or rent</label>
        <select id="s-tx" name="transaction" defaultValue={q.transaction || ''} className={field}>
          <option value="">Any</option>
          <option value="Sale">For sale</option>
          <option value="Lease">For rent</option>
        </select>
      </div>
      <div>
        <label htmlFor="s-type" className={lab}>Type</label>
        <select id="s-type" name="property_type" defaultValue={q.property_type || ''} className={field}>
          <option value="">Any</option>
          <option>Residential</option>
          <option>Condo</option>
          <option>Commercial</option>
        </select>
      </div>
      <div>
        <label htmlFor="s-beds" className={lab}>Beds</label>
        <select id="s-beds" name="beds" defaultValue={q.beds || ''} className={field}>
          <option value="">Any</option>
          {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+</option>)}
        </select>
      </div>
      <div className="flex items-end">
        <button className="inline-flex h-11 w-full items-center justify-center rounded-full bg-brand text-[14px] font-medium text-white shadow-sm transition hover:bg-brand-dark">Search</button>
      </div>
    </form>
  );
}
