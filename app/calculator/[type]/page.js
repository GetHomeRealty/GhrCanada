import { notFound } from 'next/navigation';
import Link from 'next/link';
import PageBanner from '@/components/PageBanner';
import Calculator from '@/components/Calculators';
import QuickForm from '@/components/QuickForm';
import { keywordsFor, applySeo } from '@/lib/seo';

// Banner titles and search titles from the current calculator pages.
const CALCS = {
  'mortgage-calculator': { kind: 'mortgage', title: 'Canadian Mortgage Calculator', nav: 'Mortgage Calculator', meta: 'Best Mortgage Calculator for Canada | Get Home Realty', desc: 'Estimate your mortgage payments with Get Home Realty. Plan your budget with Get Home Realty and explore financing options for your dream home.' },
  'land-transfer-tax-calculator': { kind: 'ltt', title: 'Canadian Land Transfer Tax Calculator', nav: 'Land Transfer Tax Calculator', meta: 'Best Land Transfer Tax Calculator for Canada | Get Home Realty', desc: 'Estimate your land transfer tax with the Land Transfer Tax Calculator. Calculate property transfer costs and plan your budget with Get Home Realty.' },
  'cmhc-calculator': { kind: 'cmhc', title: 'CMHC Calculator', nav: 'CMHC Calculator', meta: 'CMHC (Canada Mortgage and Housing Corporation) Calculator', desc: 'Estimate your mortgage insurance costs with Get Home Realty. Calculate CMHC fees and plan your budget for a well-informed homebuying decision.' },
  'mac-calculator': { kind: 'mac', title: 'Mortgage Affordability Calculator', nav: 'Mortgage Affordability Calculator', meta: 'Free Mortgage Affordability Calculator | Easy to Use tool', desc: 'Calculate your mortgage affordability with a MAC Calculator. Determine your budget, and monthly payments, with Get Home Realty and explore financing options.' },
};

export const generateStaticParams = () => Object.keys(CALCS).map((type) => ({ type }));
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { type } = await params;
  const c = CALCS[type];
  return c ? applySeo(`/calculator/${type}`, { title: { absolute: c.meta }, description: c.desc, keywords: keywordsFor('calculators'), alternates: { canonical: `/calculator/${type}` } }) : {};
}

export default async function CalcPage({ params }) {
  const { type } = await params;
  const c = CALCS[type];
  if (!c) notFound();
  return (
    <>
      <PageBanner kicker="Calculators" title={c.title} image="/images/tile-map-search.webp" position="50% 50%" />
      <div className="wrap grid gap-6 pb-[50px] pt-10 lg:grid-cols-[1fr_431px]">
        <div className="lg:max-w-[885px]">
          <Calculator kind={c.kind} />
          <nav aria-label="Other calculators" className="mt-10 flex flex-wrap gap-3">
            {Object.entries(CALCS).filter(([k]) => k !== type).map(([k, v]) => (
              <Link key={k} href={`/calculator/${k}`} className="btn-ghost">{v.nav}</Link>
            ))}
          </nav>
        </div>
        <aside className="h-fit">
          <div className="flex aspect-[431/254] items-center justify-center bg-[radial-gradient(circle,#ffffff_0%,#e2e2e2_100%)] px-10 text-center">
            <p className="text-[22px] font-semibold leading-[30px] text-[#1c3a5e]">Book a free consultation and get the special offer of the day</p>
          </div>
          <div className="mt-3">
            <QuickForm
              form={`Calculator consultation: ${c.nav}`}
              gap="gap-[10px]"
              fields={[
                { name: 'name', placeholder: 'Full name', required: true },
                { name: 'email', type: 'email', placeholder: 'Email', required: true },
                { name: 'phone', type: 'tel', placeholder: '(555) 555-5555' },
              ]}
              submitLabel="GET A FREE CONSULTATION"
              submitClass="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-8 text-[15px] font-medium text-white shadow-sm transition hover:bg-brand-dark disabled:opacity-60 w-full"
            />
          </div>
        </aside>
      </div>
    </>
  );
}
