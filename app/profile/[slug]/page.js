import { notFound } from 'next/navigation';
import QuickForm from '@/components/QuickForm';
import Bg from '@/components/Bg';
import { socialIcons } from '@/components/Icons';
import { team, getMember, agentSocial } from '@/lib/content';
import { media } from '@/lib/media';

export const generateStaticParams = () => team.map((m) => ({ slug: m.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const m = getMember((await params).slug);
  if (!m) return { title: 'Agent not found' };
  return {
    title: { absolute: m.name },
    description: `${m.name}, ${m.role} at Get Home Realty. ${m.bio[1]?.slice(0, 120) || ''}`,
    alternates: { canonical: `/profile/${m.slug}` },
  };
}

export default async function Profile({ params }) {
  const m = getMember((await params).slug);
  if (!m) notFound();
  const photo = media(`team-${m.slug}`);
  const info = 'text-[11px] uppercase text-[#8a8a8a]';
  return (
    <>
      <div className="relative h-[180px] overflow-hidden sm:h-auto sm:aspect-[1905/445]">
        <Bg src={media('profile-banner')} fallback="from-[#1d3a4a] via-[#0f2230] to-[#060d14]" />
      </div>
      <div className="wrap grid gap-6 pb-[60px] pt-[49px] md:grid-cols-[minmax(0,341px)_1fr] md:gap-0">
        <div className="md:pr-6">
          <div className="mx-auto -mt-[125px] max-w-[317px] text-center">
            <div className="relative z-10 bg-white p-[15px] shadow-sm">
              <div className="aspect-[287/261] overflow-hidden bg-[#e8e8e8]">
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photo} alt={m.name} className="h-full w-full object-cover object-top" />
                ) : (
                  <span className="flex h-full items-center justify-center text-6xl font-light text-[#b5b5b5]">{m.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}</span>
                )}
              </div>
            </div>
            <h1 className="mt-[15px] text-[14px] font-semibold uppercase leading-[17px] text-[#4a4a4a]">{m.name}</h1>
            <p className="text-[13px] text-[#64686a]">{m.role}</p>
          </div>
        </div>
        <div className="md:pl-3">
          <ul className="flex flex-wrap items-center gap-y-3 py-2 text-[15px] text-ink">
            <li className="pr-5">
              <p className={info}>Call</p>
              <a href={`tel:${m.phone.replace(/[^\d+]/g, '')}`} className="hover:text-brand">{m.phone}</a>
            </li>
            <li className="border-l border-ink/30 px-5">
              <p className={info}>Email</p>
              <a href={`mailto:${m.email}`} className="hover:text-brand">{m.email}</a>
            </li>
            <li className="border-l border-ink/30 px-5">
              <p className={info}>Follow me</p>
              <span className="-ml-2 flex gap-0 text-ink/80">
                {agentSocial(m).map(([k, href, own]) => {
                  const I = socialIcons[k];
                  return <a key={k} href={href} target="_blank" rel="noopener" aria-label={own ? `${m.name} on ${k}` : `Get Home Realty on ${k}`} className="flex h-8 w-8 items-center justify-center hover:text-brand"><I className="h-3.5 w-3.5" /></a>;
                })}
              </span>
            </li>
          </ul>
          <h2 className="mt-[35px] text-[25px] font-medium leading-[30px] text-brand">About Me</h2>
          <div className="mt-2 text-[14px] font-medium leading-[30px] text-[#212529]">
            {m.bio.map((p) => <p key={p} className="mb-[30px] last:mb-0">{p}</p>)}
          </div>
          <h2 className="mb-2 mt-[30px] text-[25px] font-medium leading-[30px] text-brand">Contact me</h2>
          <QuickForm
            form={`Agent contact: ${m.name}`}
            project={m.name}
            cols={2}
            fieldClass="h-[50px] w-full rounded-[3px] border border-[#ced4da] bg-white px-3 text-base outline-none focus:border-brand"
            fields={[
              { name: 'name', placeholder: 'Your name*', required: true, wrapClass: 'sm:col-start-1' },
              { name: 'phone', type: 'tel', placeholder: '(555)-555-5555', wrapClass: 'sm:col-start-1' },
              { name: 'email', type: 'email', placeholder: 'Email*', required: true, wrapClass: 'sm:col-start-1' },
              { name: 'message', type: 'textarea', placeholder: 'Message', rows: 6, className: '!h-[180px]', wrapClass: 'sm:col-start-2 sm:row-start-2 sm:row-span-3' },
            ]}
            defaultMessage={`Hi ${m.name}. I have come across your profile and I am interested in your services as a ${m.role}.`}
            iam={['Buyer & Seller', 'Seller', 'Buyer', 'Renter']}
            iamClass="order-first"
            consent
            submitLabel="SUBMIT"
            submitClass="btn-red h-[50px] w-[194px] rounded-[3px] text-[15px] font-semibold"
          />
        </div>
      </div>
    </>
  );
}
