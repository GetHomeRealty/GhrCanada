export const money = (n) =>
  n == null || Number.isNaN(n)
    ? '—'
    : new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(n);

export const slugify = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const priceLabel = (listing) =>
  listing.transaction === 'Lease' ? `${money(listing.price)}/month` : money(listing.price);
