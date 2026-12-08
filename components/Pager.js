import Link from 'next/link';

// Numbered pages (‹ 1 2 3 ›) like the current site's lists. Page 1 has no ?page.
export default function Pager({ page, pages, base, params = {} }) {
  if (pages <= 1) return null;
  // Keeps the other filters (params) in each page link.
  const href = (n) => {
    const p = new URLSearchParams(Object.entries(params).filter(([k, v]) => k !== 'page' && typeof v === 'string' && v));
    if (n > 1) p.set('page', String(n));
    return p.size ? `${base}?${p}` : base;
  };
  const cell = 'flex h-[38px] min-w-[38px] items-center justify-center border border-[#dee2e6] px-3 text-base';
  return (
    <nav aria-label="Pages" className="mt-6 flex justify-center">
      <ul className="flex flex-wrap justify-center -space-x-px">
        <li>{page > 1 ? <Link href={href(page - 1)} className={`${cell} rounded-l text-brand hover:bg-[#e9ecef]`} aria-label="Previous">‹</Link> : <span className={`${cell} rounded-l text-[#6c757d]`}>‹</span>}</li>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            {n === page ? (
              <span aria-current="page" className={`${cell} relative z-10 border-brand bg-brand text-white`}>{n}</span>
            ) : (
              <Link href={href(n)} className={`${cell} text-brand hover:bg-[#e9ecef]`}>{n}</Link>
            )}
          </li>
        ))}
        <li>{page < pages ? <Link href={href(page + 1)} className={`${cell} rounded-r text-brand hover:bg-[#e9ecef]`} aria-label="Next">›</Link> : <span className={`${cell} rounded-r text-[#6c757d]`}>›</span>}</li>
      </ul>
    </nav>
  );
}

export function pageOf(searchParams, total, per) {
  const pages = Math.max(1, Math.ceil(total / per));
  const n = Math.min(pages, Math.max(1, parseInt(searchParams?.page, 10) || 1));
  return { page: n, pages, start: (n - 1) * per };
}

// Page metadata for a paginated list. Page 1 keeps the given title, description and
// address; later pages say "Page N" and point to themselves, so each page in search
// results is distinct. `sep` is what goes before the brand part of the title.
export function pagedMeta(searchParams, { title, description, path }) {
  const n = Math.max(1, parseInt(searchParams?.page, 10) || 1);
  if (n === 1) return { title: { absolute: title }, description, alternates: { canonical: path } };
  const [head, ...brand] = title.split(' | ');
  return {
    title: { absolute: [`${head} - Page ${n}`, ...brand].join(' | ') },
    description: `Page ${n}. ${description}`,
    alternates: { canonical: `${path}?page=${n}` },
  };
}
