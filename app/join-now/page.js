import PageBanner from '@/components/PageBanner';
import QuickForm from '@/components/QuickForm';
import { media, mediaSize } from '@/lib/media';

export const metadata = {
  title: { absolute: 'Join Us' },
  description: 'Join the Get Home Realty team: personalized mentoring, sales training, competitive commission, in-house mortgage and lawyer services, lead generation and admin support.',
  alternates: { canonical: '/join-now' },
};

// Line icons standing in for the current site's PNG icons. To use the
// originals, save them as public/images/join-<key>.png (e.g. join-mentoring.png).
const paths = {
  mentoring: 'M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM5 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM19 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM7 21v-3a5 5 0 0 1 10 0v3M1 21v-2a4 4 0 0 1 4-4M23 21v-2a4 4 0 0 0-4-4M4 21h16',
  training: 'M3 21 21 3M14 3h7v7M5 9l4 4M9 5l4 4M15 15l4 4M3 13l8 8',
  commission: 'M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21v-4a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4M2 10l3 3 3-3M22 10l-3 3-3-3M5 13V8M19 13V8',
  mortgage: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01M15 9l6-6M18 3h3v3',
  precon: 'M3 21h18M5 21V9h6v12M13 21V5h6v16M7 12h2M7 15h2M7 18h2M15 8h2M15 11h2M15 14h2M15 17h2M4 9l4-5 4 5',
  branding: 'M12 3a4 4 0 0 1 4 4c0 2.5-4 6-4 6s-4-3.5-4-6a4 4 0 0 1 4-4zM12 8h.01M6 21v-2a6 6 0 0 1 12 0v2M3 14l3 2M21 14l-3 2',
  admin: 'M9 4h6v3H9zM6 5H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-1M8 11h8M8 14h8M8 17h5',
  staging: 'M3 12h18v5H3zM5 17v3M19 17v3M6 12V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M12 3l7 3H5z',
};

const blocks = [
  ['mentoring', 'Personalized mentoring', ['Our mentoring program is top notch and is tailor made to your needs. You will have an opportunity to learn the business and business secrets from experienced Realtors as well get leading edge support on all aspects of Real Estate.']],
  ['training', 'Advanced sales training', ['Top tier sales training weekly sessions to help you excel in your career including but not restricted to: Goal setting, Prospecting, Negotiations, Surviving market ups and downs, Listing presentation, Buyer representation, MLS training and more!']],
  ['commission', 'Highly Competitive commission rates', ['Our package is highly competitive. We believe in successful partnership and thus the best and flexible commission package is offered. We guarantee par excellence.']],
  ['mortgage', 'Inhouse Mortgage and Lawyer Services', ["We offer services of highly esteemed professionals and success oriented specialists to handle all tough situations and market scenario's , ensuring smooth transition and win for all."]],
  ['precon', 'Pre-Construction Support', null, ['Exclusive, VIP, and Platinum Access to Pre-Construction projects.', 'Email campaign and marketing support to existing and new client base.']],
  ['branding', 'Branding & Lead Generation', null, [
    'Get Home Realty brokerage will be conducting extensive branding and marketing campaigns for lead generation.',
    'Based on the locations, leads will be distributed to the agents.',
    'Get Home Realty brokerage will advertise all your listings on all social media platforms and on our website for better reach.',
    'Get Home Realty brokerage will conduct an annual event to recognize your hard work with Awards and celebrations.',
  ]],
  ['admin', 'Admin Support', ['Get Home Realty brokerage will provide the below list of Administration services for all our agents to reduce the documentation work and more focus on clients.'], ['Documentation Support', 'Offer Support', 'Listing Support', 'Accounts / Invoicing', 'After office hours support']],
  ['staging', 'Staging Services', ["At Get Home Realty Brokerage, we offer staging services to all our agents for their sale listings. Our professional staging transforms properties, making them more appealing to potential buyers and helping them sell faster and at higher prices. With our expert staging, your listings will stand out in the market, showcasing each home's full potential."]],
];

function Icon({ k }) {
  const src = media(`join-${k}`);
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" {...mediaSize(src)} className="mx-auto h-[91px] w-auto" />;
  }
  return (
    <svg viewBox="0 0 24 24" className="mx-auto h-[91px] w-[91px] p-3 text-ink" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[k]} />
    </svg>
  );
}

export default function Join() {
  return (
    <>
      <PageBanner title="JOIN THE “GET HOME REALTY” TEAM TODAY!" />
      <div className="wrap grid gap-6 py-[50px] lg:grid-cols-[1fr_431px]">
        <div className="lg:max-w-[885px]">
          <div className="text-base leading-6 text-black">
            <p className="mb-4">If you&apos;re ready to experience the Get Home Realty difference and embark on a rewarding real estate journey, we invite you to join our team. Whether you&apos;re a seasoned professional or just starting your career, we offer the resources, support, and opportunities you need to thrive in this dynamic industry.</p>
            <p className="mb-4">Where tradition meets innovation, and dreams find their home. Let us be your trusted partner in achieving your real estate aspirations.</p>
          </div>
          <ul className="mt-[30px] grid gap-x-6 gap-y-[30px] sm:grid-cols-2">
            {blocks.map(([k, title, paras, list]) => (
              <li key={k} className="bg-[#f7f7f5] px-6 py-[30px] text-base leading-6 text-black sm:px-[50px]">
                <Icon k={k} />
                <h2 className="mb-2 mt-[45px] text-xl font-medium leading-6">{title}</h2>
                {paras?.map((p) => <p key={p} className="mb-4">{p}</p>)}
                {list && <ul className="mb-4 list-disc pl-5">{list.map((x) => <li key={x}>{x}</li>)}</ul>}
              </li>
            ))}
          </ul>
        </div>
        <aside className="h-fit bg-white p-[30px] shadow-[0_0_15px_rgba(0,0,0,0.12)] lg:sticky lg:top-[150px]">
          <h2 className="font-serif text-[27px] font-medium leading-8 text-black">Get Started Today!</h2>
          <p className="mb-[15px] mt-2 text-lg text-black">Talk to Our Agent Success Team</p>
          <QuickForm
            form="Join us (agent recruiting)"
            fieldClass="h-[54px] w-full rounded-[5px] border border-[#d5d5d5] bg-white px-3 text-base outline-none focus:border-brand"
            fields={[
              { name: 'first_name', placeholder: 'First name', required: true },
              { name: 'last_name', placeholder: 'Last name' },
              { name: 'email', type: 'email', placeholder: 'Email', required: true },
              { name: 'phone', type: 'tel', placeholder: '(555) 555-5555' },
              { name: 'message', type: 'textarea', placeholder: 'Message', rows: 3, className: '!h-[100px]' },
            ]}
            submitLabel="SUBMIT"
            submitClass="h-[54px] w-full rounded-[5px] bg-brand-dark text-[17px] font-medium text-white hover:bg-brand"
          />
        </aside>
      </div>
    </>
  );
}
