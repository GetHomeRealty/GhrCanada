import { notFound } from 'next/navigation';
import SideForm from '@/components/SideForm';
import Bg from '@/components/Bg';
import { Pin, Bed, Area, socialIcons } from '@/components/Icons';
import { getPrecon, getPreconProject, getSite } from '@/lib/content';
import { money } from '@/lib/format';
import { media } from '@/lib/media';
import { keywordsFor, JsonLd, breadcrumbLd, clipText, fitsWithBrand } from '@/lib/seo';
import { siteDefaults } from '@/lib/site';

export const generateStaticParams = () => getPrecon().map((p) => ({ slug: p.slug }));
export const dynamicParams = true; // projects added in the admin render on first visit

const twins = (p) => getPrecon().filter((o) => o.slug !== p.slug && o.name === p.name && o.city === p.city);
const cleanName = (n) => String(n || '').trim().replace(/\.+$/, '');
// "Single Family Home" -> "single family homes", "Townhouse" -> "townhomes", "Condo / Apt" -> "condos"
const homesOf = (type) => ({ 'single family home': 'single family homes', townhouse: 'townhomes', 'condo / apt': 'condos' })[String(type || '').toLowerCase()] || `${String(type || 'new').toLowerCase()} homes`;

export async function generateMetadata({ params }) {
  const p = getPreconProject((await params).slug);
  if (!p) return { title: 'Project not found' };
  return {
    // "Project, City". Projects that share a name and city (e.g. townhouses and detached
    // homes in one community) get the home type, then the project code, so every title is
    // different. Long titles drop the brand suffix so search results show the project name.
    title: (() => {
      const t = `${cleanName(p.name)}${twins(p).length ? ` ${twins(p).some((o) => o.type === p.type) ? `${p.type} ${p.code.toUpperCase()}` : p.type}` : ''}, ${p.city}`;
      return fitsWithBrand(t) ? t : { absolute: t };
    })(),
    // Street included so projects with the same name still read differently.
    description: clipText(`${cleanName(p.name)} by ${p.builder} at ${p.area}, ${p.city}${twins(p).some((o) => o.type === p.type) ? ` (${p.code.toUpperCase()})` : ''}: ${homesOf(p.type)}, ${p.rooms} bedrooms, from ${money(p.from)}. Floor plans and pricing.`),
    keywords: keywordsFor('precon', [p.name, `${p.name} ${p.city}`, p.builder && `${p.builder} new homes`, `pre-construction ${p.city}`, `new ${String(p.type || 'homes').toLowerCase()} ${p.city}`].filter(Boolean).join(',')),
    alternates: { canonical: `/featured-pre-construction-details/${p.slug}` },
    ...(media(`precon-${p.code}`) ? { openGraph: { images: [{ url: media(`precon-${p.code}`), alt: `${p.name} by ${p.builder}` }] } } : {}),
  };
}

const priceText = (p) => (p.to ? `Sales from ${money(p.from)} to over ${money(p.to)}` : `Sales from ${money(p.from)}`);

function Rows({ rows }) {
  return (
    <dl className="grid gap-x-8 sm:grid-cols-2">
      {rows.map(([k, v]) => (
        <div key={k} className="py-0.5 text-[15px]"><dt className="inline">{k}:</dt> <dd className="inline font-semibold">{v}</dd></div>
      ))}
    </dl>
  );
}

const Block = ({ id, title, children }) => (
  <section id={id} className="mt-[50px] scroll-mt-[150px]">
    <h2 className="mb-[15px] text-[22px] font-semibold leading-[26px] text-[#212529]">{title}</h2>
    {children}
  </section>
);

export default async function Project({ params }) {
  const site = getSite();
  const p = getPreconProject((await params).slug);
  if (!p) notFound();
  // Renderings: public/images/precon-<code>.jpg, precon-<code>-2.jpg, precon-<code>-3.jpg
  const found = [media(`precon-${p.code}`), media(`precon-${p.code}-2`), media(`precon-${p.code}-3`)].filter(Boolean);
  // Projects with fewer than three renderings repeat them, like the current site's slider.
  const imgs = [0, 1, 2].map((i) => (found.length ? found[i % found.length] : null));
  const share = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${site.url}/featured-pre-construction-details/${p.slug}`)}`;
  const url = siteDefaults.url;
  // Floor plans uploaded in the admin (plan1..plan6 = { title, file }); slots without a file are skipped.
  const plans = [1, 2, 3, 4, 5, 6].map((n) => p[`plan${n}`]).filter((pl) => pl?.file);
  return (
    <>
      <JsonLd data={[
        {
          '@context': 'https://schema.org',
          '@type': 'Residence',
          name: p.name,
          url: `${url}/featured-pre-construction-details/${p.slug}`,
          ...(found[0] ? { image: found.map((src) => `${url}${src}`) } : {}),
          address: { '@type': 'PostalAddress', streetAddress: p.area, addressLocality: p.city, addressRegion: 'ON', addressCountry: 'CA' },
          description: `${p.type} by ${p.builder} in ${p.city}. ${priceText(p)}.`,
        },
        breadcrumbLd(url, [['Pre-Construction', '/pre-construction'], [p.name, `/featured-pre-construction-details/${p.slug}`]]),
      ]} />
      <div className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto">
        {imgs.map((src, i) => (
          <div key={i} className="relative aspect-[635/549] w-full shrink-0 snap-start md:w-1/3">
            <Bg src={src} alt={`${p.name} rendering ${i + 1}`} fallback={['from-[#9fb3c8] to-[#4b5d70]', 'from-[#b9a48f] to-[#5e4c3c]', 'from-[#8fa5b9] to-[#3e5163]'][i]} />
          </div>
        ))}
      </div>
      <nav className="bg-black px-[15px] pb-2.5 pt-[26px] text-[13px] font-semibold uppercase text-white">
        <a href="#overview" className="mr-6 inline-block border-b-2 border-white pb-1">Overview</a>
        <a href="#plans" className="inline-block pb-1 hover:border-b-2 hover:border-white">Plans &amp; Pricing</a>
      </nav>
      <div id="overview" className="grid pb-[50px] pt-[30px] lg:grid-cols-[2fr_1fr]">
        <div className="min-w-0 px-3">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-[28px] font-medium leading-tight text-[#212529]">{p.name}</h1>
              <p className="mt-1 flex items-center gap-1 text-[14px] text-[#555]"><Pin className="h-3.5 w-3.5" />{p.address}</p>
              <div className="mt-2 flex gap-1.5">
                {['facebook', 'linkedin', 'instagram'].map((k) => {
                  const I = socialIcons[k];
                  return <a key={k} href={k === 'facebook' ? share : site.social[k]} target="_blank" rel="noopener" aria-label={`Share on ${k}`} className="flex h-6 w-6 items-center justify-center border border-ink/40 text-ink/70 hover:text-brand"><I className="h-3 w-3" /></a>;
                })}
              </div>
            </div>
            <p className="text-[20px] font-medium text-[#212529]">{priceText(p)}</p>
          </div>

          <ul className="mt-[30px] flex flex-wrap gap-x-8 gap-y-2 border border-[#dfe2e5] p-[15px] text-[14px] text-[#333]">
            <li className="flex items-center gap-2"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M12 3 2 11h3v10h6v-6h2v6h6V11h3z" /></svg>{p.type}</li>
            <li className="flex items-center gap-2"><Bed className="h-4 w-4" />{p.rooms.replace('-', ' - ')} Bedrooms</li>
            {p.year && <li>Est. Compl. {p.year}</li>}
            {p.sqft && <li className="flex items-center gap-2"><Area className="h-4 w-4" />{p.sqft} SqFt</li>}
          </ul>

          <Block title={`${p.name} Details`}>
            <Rows rows={[
              ['Building Type', p.type], ['Ownership', p.type === 'Condo / Apt' ? 'Condo' : 'Freehold'], ['Estimated Completion Year', p.year || '—'],
              ['Builder(s)', p.builder], ['Bedrooms', p.rooms], ['Size', p.sqft ? `${p.sqft} SqFt` : 'Ask us'],
            ]} />
          </Block>
          <Block title="Pricing & Fees">
            <Rows rows={[['Sale Prices - Available Units', p.to ? `From ${money(p.from)} to over ${money(p.to)}` : `From ${money(p.from)}`]]} />
            <p className="mt-2 text-sm text-muted">Prices and availability change often and are subject to change without notice.</p>
          </Block>
          <Block title={`${p.name} Summary`}>
            <p className="text-base">Source: {p.area}</p>
          </Block>
          <Block title="Sales Center">
            <p className="text-base">By Appointment Only</p>
          </Block>
          <Block id="plans" title="Floor Plans & Pricing">
            {plans.length > 0 && (
              <ul className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {plans.map((pl, i) => {
                  const pdf = /\.pdf$/i.test(pl.file);
                  const name = pl.title || `Floor plan ${i + 1}`;
                  return (
                    <li key={pl.file}>
                      <a href={pl.file} target="_blank" rel="noopener" className="group block border border-[#dfe2e5] transition hover:border-brand">
                        <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#f7f7f9]">
                          {pdf ? (
                            <span className="flex flex-col items-center gap-2 text-[#c0161d]">
                              <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" /><path d="M14 3v5h5" /></svg>
                              <span className="text-[13px] font-semibold uppercase tracking-wide">PDF floor plan</span>
                            </span>
                          ) : (
                            <img src={pl.file} alt={`${name}, ${p.name} floor plan`} loading="lazy" className="h-full w-full object-contain p-2 transition group-hover:scale-[1.03]" />
                          )}
                        </div>
                        <p className="flex items-center justify-between gap-2 border-t border-[#dfe2e5] px-3 py-2.5 text-[14px] font-semibold text-[#212529]">
                          <span>{name}</span>
                          <span className="shrink-0 text-[12px] font-medium text-brand">{pdf ? 'Download' : 'View'} ↗</span>
                        </p>
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
            <p className="text-base">{plans.length ? `For the latest price list and availability at ${p.name}, use the form and an agent will send them to you.` : `Floor plans and the latest price list for ${p.name} are available on request. Use the form to ask and an agent will send them to you.`}</p>
          </Block>
        </div>
        <aside className="h-fit px-3 lg:sticky lg:top-[150px]">
          <SideForm
            title="Ask about this property"
            className="border border-[#dfe2e5] p-[30px]"
            titleClass="text-[23px] font-semibold leading-7 text-[#3e3e3e]"
            form="Pre-construction enquiry"
            project={`${p.name} (${p.city})`}
            defaultMessage={`I would like to know more information regarding the property ${p.name}, ${p.city}.`}
          />
        </aside>
      </div>
    </>
  );
}
