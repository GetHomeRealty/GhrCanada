import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { getSite } from '@/lib/content';
import { siteDefaults } from '@/lib/site';
import { SEO_BASE, HOME_TITLE, HOME_DESCRIPTION, seoPages, siteKeywords } from '@/lib/seo';
import { seoPageGroups } from '@/lib/admin/seo-pages';
import SeoPageForm from '@/components/admin/SeoPageForm';
import { PageHead, card } from '@/components/admin/ui';

export const metadata = { title: 'SEO' };

// The page's built-in title and description, as Google sees them without admin changes.
async function builtIn(p) {
  const mod = await p.load();
  const raw = mod.generateMetadata ? await mod.generateMetadata({ params: Promise.resolve({}), searchParams: Promise.resolve({}), ...(p.props || {}) }) : mod.metadata || {};
  const m = raw?.[SEO_BASE] || raw || {};
  const t = m.title;
  const title = !t ? HOME_TITLE : typeof t === 'string' ? `${t} | Get Home Realty` : t.absolute || t.default || HOME_TITLE;
  return { title, description: m.description || HOME_DESCRIPTION };
}

// Simple checks so someone without SEO knowledge sees what to fix.
function checks(title, description, saved) {
  const out = [];
  if (saved?.noindex) out.push(['Hidden from Google', 'grey']);
  if (title.length > 70) out.push(['Title too long', 'red']);
  else if (title.length < 30) out.push(['Title short', 'amber']);
  if (description.length > 180) out.push(['Description too long', 'red']);
  else if (description.length < 70) out.push(['Description short', 'amber']);
  return out;
}

const chip = {
  red: 'bg-[#fdecec] text-[#c0161d]', amber: 'bg-[#fff4dc] text-[#946200]', green: 'bg-[#e8f7ee] text-[#1e7a43]',
  blue: 'bg-[#eef3ff] text-[#2c56c8]', grey: 'bg-[#f1f1f4] text-[#5b6070]',
};
const Chip = ({ tone, children }) => <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${chip[tone]}`}>{children}</span>;

export default async function SeoAdmin() {
  await requireUser();
  const site = getSite();
  const saved = seoPages();
  const groups = await Promise.all(seoPageGroups.map(async ([name, pages]) => [name, await Promise.all(pages.map(async (p) => {
    const base = await builtIn(p);
    const s = saved[p.path] || {};
    const title = s.title || base.title;
    const description = s.description || base.description;
    return { ...p, base, saved: s, custom: Boolean(s.title || s.description || s.keywords), issues: checks(title, description, s) };
  }))]));
  const all = groups.flatMap(([, pages]) => pages);
  const stats = [
    ['Pages', all.length, 'blue', 'Website pages you can tune here'],
    ['Looking good', all.filter((p) => !p.issues.length).length, 'green', 'No length problems'],
    ['Need a look', all.filter((p) => p.issues.some(([, t]) => t === 'red' || t === 'amber')).length, 'amber', 'Title or description length'],
    ['Custom text', all.filter((p) => p.custom).length, 'red', 'Changed from the built-in text'],
  ];
  const statBg = { blue: 'from-[#f5f8ff] to-[#e3ebff] border-[#cddbfb] text-[#2340a8]', green: 'from-[#f3fcf6] to-[#daf5e4] border-[#bfe8cf] text-[#157a45]', amber: 'from-[#fffaf0] to-[#ffefcc] border-[#f8dfa3] text-[#b25f00]', red: 'from-[#fff5f5] to-[#ffe4e4] border-[#f9caca] text-[#c0161d]' };
  const kw = siteKeywords();
  const tools = [
    ['Google Search Console', site.seo?.google ? 'Connected' : 'Not connected', site.seo?.google ? 'green' : 'amber'],
    ['Bing Webmaster', site.seo?.bing ? 'Connected' : 'Not connected', site.seo?.bing ? 'green' : 'grey'],
    ['Website keywords', `${kw.length} keywords`, 'blue'],
  ];

  return (
    <>
      <PageHead title="SEO" sub="How each page shows in Google: search title, description, keywords, and whether Google may list it." />

      <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {stats.map(([label, n, tone, hint]) => (
          <div key={label} className={`rounded-2xl border bg-gradient-to-br p-4 sm:p-5 ${statBg[tone]}`}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5b6070] sm:text-[12px]">{label}</p>
            <p className="mt-2 text-[30px] font-bold leading-none sm:text-[34px]">{n}</p>
            <p className="mt-2 text-[12px] text-[#5b6070]">{hint}</p>
          </div>
        ))}
      </div>

      <section className={`${card} mb-6 p-5`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-[16px] font-semibold">Whole website</h2>
            <p className="mt-0.5 text-[13px] text-[#7a7f8c]">Keywords used on every page and the Google / Bing ownership codes live in Settings.</p>
          </div>
          <Link href="/admin/settings" className="rounded-lg border border-[#d9d9de] px-3 py-1.5 text-[13px] font-medium hover:bg-[#fafafa]">Edit in Settings →</Link>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {tools.map(([name, val, tone]) => (
            <span key={name} className="inline-flex items-center gap-2 rounded-lg border border-[#ececf0] bg-[#fafafb] px-3 py-1.5 text-[13px]">
              <span className="font-medium text-[#1f2430]">{name}</span><Chip tone={tone}>{val}</Chip>
            </span>
          ))}
          <a href="/sitemap.xml" target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-lg border border-[#ececf0] bg-[#fafafb] px-3 py-1.5 text-[13px] font-medium text-[#2c56c8] hover:bg-[#f1f4fb]">Sitemap ↗</a>
          <a href="/robots.txt" target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-lg border border-[#ececf0] bg-[#fafafb] px-3 py-1.5 text-[13px] font-medium text-[#2c56c8] hover:bg-[#f1f4fb]">robots.txt ↗</a>
        </div>
      </section>

      <div className="space-y-6">
        {groups.map(([name, pages]) => (
          <section key={name}>
            <h2 className="mb-2 px-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7a7f8c]">{name}</h2>
            <div className={`${card} divide-y divide-[#f0f0f3] overflow-hidden`}>
              {pages.map((p) => (
                <details key={p.path} className="group">
                  <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-3 transition hover:bg-[#fafafb] [&::-webkit-details-marker]:hidden">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#9a9eab] transition group-open:rotate-90" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-semibold text-[#14171f]">{p.label}</span>
                      <span className="block truncate text-[12px] text-[#7a7f8c]">{p.path}</span>
                    </span>
                    <span className="flex flex-wrap gap-1.5">
                      {p.custom && <Chip tone="blue">Custom</Chip>}
                      {p.issues.length ? p.issues.map(([t, tone]) => <Chip key={t} tone={tone}>{t}</Chip>) : <Chip tone="green">✓ Good</Chip>}
                    </span>
                  </summary>
                  <div className="border-t border-[#f0f0f3] bg-[#fcfcfd] px-4 py-5">
                    <SeoPageForm path={p.path} url={`${siteDefaults.url.replace(/^https?:\/\//, '')}${p.path === '/' ? '' : p.path}`} saved={p.saved} base={p.base} />
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="mt-6 text-[12px] text-[#9a9eab]">Blog posts have their own search title and description on each post&apos;s edit page. Changes show on the website at once; Google updates on its next visit (usually days).</p>
    </>
  );
}
