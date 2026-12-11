import PageBanner from '@/components/PageBanner';
import QuickForm from '@/components/QuickForm';
import NumbersSpeak from '@/components/NumbersSpeak';
import Bg from '@/components/Bg';
import { media } from '@/lib/media';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('franchise', {
  title: 'Real Estate Franchise Opportunity',
  description: 'Own a GET HOME REALTY real estate franchise: proven business model, comprehensive support, brand recognition and innovative technology.',
  alternates: { canonical: '/franchise' },
});

const why = [
  ['Proven Success:', 'With years of experience and a solid reputation in the real estate market, GET HOME REALTY has established itself as a trusted brokerage firm. Joining our franchise network means stepping into a proven business model backed by a successful track record.'],
  ['Comprehensive Support:', 'From initial setup to ongoing operations, we provide comprehensive support every step of the way. Our dedicated team offers training, marketing assistance, technology support, and operational guidance to ensure your success as a franchise owner.'],
  ['Brand Recognition:', "As a GET HOME REALTY franchisee, you benefit from the brand recognition and reputation we've built over the years. Leverage our established brand presence to attract clients and grow your business in your local market."],
  ['Innovative Technology:', 'Stay ahead of the competition with our cutting-edge technology solutions. From advanced CRM systems to digital marketing tools, we equip our franchisees with the latest technology to streamline operations and enhance client experiences.'],
  ['Community of Experts:', 'Join a community of like-minded professionals and industry experts who share your passion for real estate. Collaborate, learn, and grow together as part of the GET HOME REALTY family.'],
  ['Investment Details:', 'Investment requirements vary based on the type of franchise opportunity and location. Contact us today to learn more about available territories, investment details, and the application process.'],
  ['Join Us Today!', 'Don’t miss out on the opportunity to become part of the GET HOME REALTY success story. Take the first step towards owning your own real estate brokerage franchise and building a prosperous future in the industry. Contact us now to explore franchise opportunities and start your journey with GET HOME REALTY!'],
];

const H = ({ children }) => <h2 className="mb-[15px] mt-6 text-[19px] font-semibold leading-[23px] text-black first:mt-6">{children}</h2>;

export default function Franchise() {
  return (
    <>
      <PageBanner kicker="Franchise" image="/images/franchise.webp" position="50% 40%" capitalize lines={['Are you driven by the spirit of Entrepreneurship?', 'Seize the opportunity to own your very own GET HOME REALTY Real Estate franchise today']} />
      <div className="wrap pb-[50px] pt-[50px]">
        <div className="grid gap-6 lg:grid-cols-[1fr_431px]">
          <div className="text-base leading-[30px] text-[#212529] lg:max-w-[885px]">
            <H>Welcome to GET HOME REALTY Franchise Opportunities!</H>
            <p className="mb-4">Are you passionate about real estate and ready to embark on an exciting Entrepreneurial journey? Look no further! GET HOME REALTY offers lucrative franchise opportunities for aspiring individuals like you to join our dynamic network and thrive in the booming real estate industry.</p>
            <H>WHY CHOOSE GET HOME REALTY</H>
            {why.map(([b, t]) => <p key={b} className="mb-4"><strong>{b}</strong> {t}</p>)}
            <H>Embark on your Entrepreneurial journey today by reaching out to us.</H>
            <p className="mb-4">At Get Home Realty, we wholeheartedly believe in the power of collective growth. If you&apos;re ready to dive into the world of successful realty entrepreneurship, we extend a warm invitation for you to co-create your own success narrative alongside us.</p>
            <p className="mb-4">As a Get Home Realty Franchise Partner, you&apos;ll seamlessly integrate into a tight-knit team that supports one another through thick and thin. Our fundamental values of honesty, integrity, and trust underpin every interaction with our clients, partners, and realtors.</p>
            <p className="mb-4">By joining us as a franchise owner, you&apos;ll gain immediate access to international platforms and receive robust support from a globally recognized brand, propelling your success to unprecedented heights. Let&apos;s embark on this transformative journey together and elevate your Entrepreneurial aspirations to the maximum. Contact us today to take the first step towards your thriving future.</p>
          </div>
          <aside>
            <div className="py-2.5">
              <div className="relative aspect-[431/300] overflow-hidden">
                <Bg src={media('franchise')} alt="Franchise" fallback="from-[#3b3f48] to-[#15171b]" />
              </div>
            </div>
            <div className="p-[30px] shadow-[0_0_10px_rgba(0,0,0,0.1)]">
              <h2 className="mb-[15px] text-xl font-semibold uppercase leading-6 text-[#4b5a6a]">Get a franchise today!</h2>
              <QuickForm
                form="Franchise enquiry"
                fields={[
                  { name: 'name', placeholder: 'Full name', required: true },
                  { name: 'email', type: 'email', placeholder: 'Email', required: true },
                  { name: 'phone', type: 'tel', placeholder: '(555) 555-5555' },
                  { name: 'message', type: 'textarea', placeholder: 'Message', rows: 4, className: '!h-[108px]' },
                ]}
              />
            </div>
          </aside>
        </div>
        <div className="mt-4">
          <NumbersSpeak />
        </div>
      </div>
    </>
  );
}
