import QuickForm, { formSubmit } from '@/components/QuickForm';
import PageBanner from '@/components/PageBanner';
import { Team } from '@/components/home/Modern';
import { Phone, Mail, WhatsApp, Pin } from '@/components/Icons';
import { getSite, getFullAddress } from '@/lib/content';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('contact', {
  title: { absolute: 'Contact Real Estate Agent in GTA | Get Home Realty' },
  description: 'Get in touch with Get Home Realty for all your real estate needs in Mississauga. Whether buying or selling, Get Home Realty is ready to provide personalized service.',
  alternates: { canonical: '/contact' },
});


// Contact page in the homepage style: photo banner, contact cards beside the
// enquiry form, the agents row and the office map.
export default function Contact() {
  const site = getSite();
  const fullAddress = getFullAddress();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Get Home Realty, ${fullAddress}`)}`;
  const ways = [
    { icon: Phone, label: 'Call us', value: site.phone, href: site.phoneHref },
    { icon: WhatsApp, label: 'WhatsApp', value: site.mobile, href: site.whatsapp },
    { icon: Mail, label: 'Email', value: site.emailLabel, href: `mailto:${site.email}` },
    { icon: Pin, label: 'Office', value: fullAddress, href: mapsUrl, external: true },
  ];
  return (
    <>
      <PageBanner kicker="Contact" title="Get in touch">
        <p className="mx-auto mt-4 max-w-[620px] text-[16px] leading-7 text-white/80 md:text-[17px]">
          Buying, selling or investing? Tell us what you need and we will connect you with the right agent.
        </p>
      </PageBanner>

      <section className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-[400px_1fr] lg:gap-14">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-muted">Reach us directly</p>
          <h2 className="mt-3 font-modern text-[clamp(1.8rem,3vw,2.6rem)] font-light leading-[1.1] tracking-tight text-[#111]">We are here to help</h2>
          <ul className="mt-8 grid gap-3">
            {ways.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})} className="group flex items-center gap-4 rounded-2xl bg-[#f4f2ee] p-4 transition hover:bg-[#111] hover:text-white">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-white"><Icon className="h-5 w-5" /></span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-muted group-hover:text-white/60">{label}</span>
                    <span className="mt-0.5 block text-[15px] font-medium text-[#111] group-hover:text-white">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#111]/10 bg-white p-6 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.25)] md:p-9">
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-brand">Send a message</p>
          <h2 className="mb-6 mt-2 font-modern text-[28px] font-light tracking-tight text-[#111]">How can we help?</h2>
          <QuickForm
            form="Contact"
            cols={2}
            fields={[
              { name: 'name', placeholder: 'Name', required: true },
              { name: 'email', type: 'email', placeholder: 'Email address', required: true },
              { name: 'phone', type: 'tel', placeholder: '(555) 555-5555', span: 2 },
              { name: 'message', type: 'textarea', placeholder: 'Message', rows: 5, span: 2 },
            ]}
            consent
            iam={['Buyer & Seller', 'Seller', 'Buyer', 'Renter', 'Staging Service']}
            iamLabel="I am a"
            iamClass="order-first [&_legend]:mb-3 [&_legend]:text-[11px] [&_legend]:font-medium [&_legend]:uppercase [&_legend]:tracking-[0.18em] [&_legend]:text-muted [&>div]:gap-2 [&_label]:rounded-full [&_label]:border [&_label]:border-[#111]/15 [&_label]:px-4 [&_label]:py-2 [&_label]:text-[14px] [&_label]:text-[#111] [&_label]:transition [&_label:hover]:border-[#111]/40 [&_label:has(:checked)]:border-brand [&_label:has(:checked)]:bg-brand [&_label:has(:checked)]:text-white [&_label:has(:focus-visible)]:ring-2 [&_label:has(:focus-visible)]:ring-brand/40 [&_input]:sr-only"
            submitLabel="Send message"
            submitClass={formSubmit}
          />
        </div>
      </section>

      <div className="border-t border-[#111]/10">
        <Team />
      </div>

      <iframe
        title={`Map: ${fullAddress}`}
        className="block h-[415px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?q=${encodeURIComponent(`Get Home Realty, ${fullAddress}`)}&output=embed`}
      />
    </>
  );
}
