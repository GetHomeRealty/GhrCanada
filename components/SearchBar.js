// Plain GET form: works without JavaScript and gives shareable search URLs.
export default function SearchBar({ q = {} }) {
  return (
    <form action="/properties" method="get" className="grid gap-3 rounded-lg bg-white p-4 shadow-xl sm:grid-cols-2 lg:grid-cols-6">
      <div className="lg:col-span-2">
        <label htmlFor="s-place" className="label">City or address</label>
        <input id="s-place" name="place" defaultValue={q.place || ''} placeholder="e.g. Mississauga" className="input" />
      </div>
      <div>
        <label htmlFor="s-tx" className="label">Buy or rent</label>
        <select id="s-tx" name="transaction" defaultValue={q.transaction || ''} className="input">
          <option value="">Any</option>
          <option value="Sale">For sale</option>
          <option value="Lease">For rent</option>
        </select>
      </div>
      <div>
        <label htmlFor="s-type" className="label">Type</label>
        <select id="s-type" name="property_type" defaultValue={q.property_type || ''} className="input">
          <option value="">Any</option>
          <option>Residential</option>
          <option>Condo</option>
          <option>Commercial</option>
        </select>
      </div>
      <div>
        <label htmlFor="s-beds" className="label">Beds</label>
        <select id="s-beds" name="beds" defaultValue={q.beds || ''} className="input">
          <option value="">Any</option>
          {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+</option>)}
        </select>
      </div>
      <div className="flex items-end">
        <button className="btn-brand w-full">Search</button>
      </div>
    </form>
  );
}
