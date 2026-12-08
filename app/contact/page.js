import QuickForm from '@/components/QuickForm';
import TeamSection from '@/components/home/TeamSection';
import { media } from '@/lib/media';
import { LogoMark } from '@/components/Logo';
import { Phone, Mail, WhatsApp } from '@/components/Icons';
import { site, fullAddress } from '@/lib/site';

export const metadata = {
  title: { absolute: 'Contact Real Estate Agent in GTA | Get Home Realty' },
  description: 'Get in touch with Get Home Realty for all your real estate needs in Mississauga. Whether buying or selling, Get Home Realty is ready to provide personalized service.',
  alternates: { canonical: '/contact' },
};

// Layout of the current Contact page: red "Get In Touch" band, round logo,
// phone/mobile/email row, the enquiry form, the black team band and a map.
export default function Contact() {
  return (
    <>
      <section className="bg-gradient-to-r from-coal via-coal-soft to-coal px-4 pb-[92px] pt-14 text-center text-white md:py-[75px]">
        <h1 className="text-[28px] font-semibold leading-[38px] md:text-[32px]">Get In Touch</h1>
        <p className="mt-2 text-[17px] font-semibold capitalize md:text-[20px]">
          Want to find out how Get Home Realty can solve your specific problems to your all real estate needs. Let&apos;s talk!!!
        </p>
      </section>

      <section className="wrap relative pb-12 text-center">
        {media('contact-logo') ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={media('contact-logo')} alt={site.name} width={140} height={140} className="relative z-10 mx-auto -mt-[70px] h-[140px] w-[140px]" />
        ) : (
          <div className="relative z-10 mx-auto -mt-[50px] flex h-[140px] w-[140px] items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white shadow-md">
            <div className="shrink-0 scale-[0.5] xl:scale-[0.45]"><LogoMark /></div>
          </div>
        )}
        <h2 className="mt-2.5 text-[25px] font-medium leading-[30px] text-[#393939]">Get Home Realty</h2>
        <ul className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[16px] font-semibold text-black">
          <li><a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-brand"><Phone className="h-4 w-4" />{site.phone}</a></li>
          <li><a href={site.whatsapp} className="flex items-center gap-1.5 hover:text-brand"><WhatsApp className="h-4 w-4" />{site.mobile}</a></li>
          <li><a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-brand"><Mail className="h-4 w-4" />{site.emailLabel}</a></li>
        </ul>
        <div className="mx-auto mt-[50px] max-w-[954px] text-left">
          <QuickForm
            form="Contact"
            cols={3}
            gap="gap-x-[23px] gap-y-[30px]"
            fieldClass="h-[51px] w-full border border-[#ced4da] bg-white px-3 text-base outline-none focus:border-brand"
            fields={[
              { name: 'name', placeholder: 'Name', required: true },
              { name: 'email', type: 'email', placeholder: 'Email Address', required: true },
              { name: 'phone', type: 'tel', placeholder: '(555) 555-5555' },
              { name: 'message', type: 'textarea', placeholder: 'Message', rows: 5, span: 3, wrapClass: '-mb-[30px]' },
            ]}
            consent
            iam={['Buyer & Seller', 'Seller', 'Buyer', 'Renter', 'Staging Service']}
            iamLabel="I AM A"
            iamClass="[&_legend]:float-left [&_legend]:mr-6 [&_legend]:mb-0 [&_legend]:font-bold [&_legend]:text-[#393939] [&_label]:text-[17px] [&_label]:font-normal [&_label]:text-[#393939]"
            submitLabel="SUBMIT"
            submitClass="btn-red h-[40px] w-[150px] rounded-[3px] text-[15px] font-semibold"
          />
        </div>
      </section>

      <TeamSection className="pb-[150px] pt-[50px]" />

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
