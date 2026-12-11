import Link from 'next/link';
import { applySeo } from '@/lib/seo';

// Numbered pages (‹ 1 2 3 ›) like the current site's lists. Page 1 has no ?page.
export default function Pager({ page, pages, base, params = {} }) {
  if (pages <= 1) return null;
  // Keeps the other filters (params) in each page link.
  const href = (n) => {
    const p = new URLSearchParams(Object.entries(params).filter(([k, v]) => k !== 'page' && typeof v === 'string' && v));
    if (n > 1) p.set('page', String(n));
    return p.size ? `${base}?${p}` : base;
  };
  const cell = 'flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-[14px] font-medium transition';
  return (
    <nav aria-label="Pages" className="mt-6 flex justify-center">
      <ul className="flex flex-wrap justify-center gap-1.5">
        <li>{page > 1 ? <Link href={href(page - 1)} className={`${cell} border border-[#111]/15 text-[#111] hover:border-[#111]`} aria-label="Previous">‹</Link> : <span className={`${cell} border border-[#111]/10 text-[#111]/30`}>‹</span>}</li>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            {n === page ? (
              <span aria-current="page" className={`${cell} bg-[#111] text-white`}>{n}</span>
            ) : (
              <Link href={href(n)} className={`${cell} text-[#111] hover:bg-[#f4f2ee]`}>{n}</Link>
            )}
          </li>
        ))}
        <li>{page < pages ? <Link href={href(page + 1)} className={`${cell} border border-[#111]/15 text-[#111] hover:border-[#111]`} aria-label="Next">›</Link> : <span className={`${cell} border border-[#111]/10 text-[#111]/30`}>›</span>}</li>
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
export function pagedMeta(searchParams, { title, description, path, keywords }) {
  const n = Math.max(1, parseInt(searchParams?.page, 10) || 1);
  if (n === 1) return applySeo(path, { title: { absolute: title }, description, keywords, alternates: { canonical: path } });
  const [head, ...brand] = title.split(' | ');
  return applySeo(path, {
    title: { absolute: [`${head} - Page ${n}`, ...brand].join(' | ') },
    description: `Page ${n}. ${description}`,
    keywords,
    alternates: { canonical: `${path}?page=${n}` },
  }, { robotsOnly: true });
}
