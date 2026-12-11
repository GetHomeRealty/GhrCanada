import PageBanner from '@/components/PageBanner';
import QuickForm from '@/components/QuickForm';
import Bg from '@/components/Bg';
import { media } from '@/lib/media';
import { getSite } from '@/lib/content';
import { withKeywords } from '@/lib/seo';

export const generateMetadata = withKeywords('careers', {
  title: 'Real Estate Careers in Mississauga',
  description: 'Build your career with Get Home Realty. We are hiring photographers, content writers, video editors, office admin, an office accountant and a brand marketing associate.',
  alternates: { canonical: '/careers' },
});

const roles = ['Professional Photographers', 'Content Writers / Blogs Writers', 'Video Editors', 'Office Admin', 'Office Accountant', 'Brand Marketing Associate'];

export default function Careers() {
  const site = getSite();
  return (
    <>
      <PageBanner kicker="Careers" title="Build your career with Get Home Realty" image="/images/why-join.webp" position="50% 30%" />
      <div className="wrap py-[50px] text-base leading-[30px] text-[#212529]">
        <p className="mb-4">Welcome to Get Home Realty, a rapidly expanding global Real Estate Brokerage with a strong presence in both Canada and India. Leveraging cutting-edge digital technologies, alongside proven techniques, and human expertise, we are dedicated to simplifying the real estate experience for our valued clients, partners, and team members.</p>
        <p className="mb-4">At Get Home Realty, we firmly believe that our people are our greatest assets. We are deeply committed to nurturing the well-being and professional growth of every member of our team. We&apos;re on the lookout for individuals like you who embody the qualities that fit seamlessly into our positive work culture, characterized by collaboration, empowerment, and continuous development.</p>
        <p className="mb-4">Join us at Get Home Realty and be part of a vibrant community where your contributions are valued, your ideas are heard, and your potential for growth is unlimited.Together, let&apos;s shape the future of real estate and make a meaningful difference in the lives of those we serve.</p>
        <h2 className="mb-2 text-xl font-medium leading-6">Are you ready to embark on your journey to success?</h2>
        <p>Contact Get Home Realty today to learn how you can make your mark as a valued member of our team. Together, let&apos;s unlock endless possibilities for personal and professional growth. We are looking for:</p>
        <ul className="my-[25px] grid gap-x-6 pl-8 sm:grid-cols-2">
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const r = roles[i % 2 === 0 ? i / 2 : 3 + (i - 1) / 2];
            return <li key={r} className="list-none before:mr-3 before:inline-block before:h-1.5 before:w-1.5 before:-translate-y-0.5 before:rounded-full before:bg-brand before:content-['']">{r}</li>;
          })}
        </ul>
        <p>If anyone is Interested to join us, Please Submit the below Form along with your Resume.</p>

        <div className="mt-[30px] grid gap-6 lg:grid-cols-[1fr_431px] lg:items-center">
          <div className="lg:max-w-[885px]">
            <h2 className="mb-[15px] text-xl font-semibold leading-6">APPLY NOW</h2>
            <QuickForm
              form="Careers application"
              cols={2}
              fields={[
                { name: 'name', placeholder: 'Your name*', required: true },
                { name: 'position', label: 'Position', type: 'select', placeholder: 'Position applying for', options: roles, required: true },
                { name: 'email', type: 'email', placeholder: 'Email*', required: true },
                { name: 'phone', type: 'tel', placeholder: '(555) 555-5555' },
                { name: 'resume', label: 'Resume link', type: 'url', placeholder: 'Link to your resume (Google Drive, Dropbox, LinkedIn)*', span: 2, required: true },
                { name: 'message', type: 'textarea', placeholder: 'A Brief About Your Profile*', span: 2, rows: 8, className: '!h-[222px]', required: true },
              ]}
              submitLabel="Submit"
              submitClass="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-8 text-[15px] font-medium text-white shadow-sm transition hover:bg-brand-dark disabled:opacity-60"
            />
            <p className="mt-3 text-sm text-muted">You can also email your resume to <a className="inline-block py-1.5 text-brand" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          </div>
          <div className="relative aspect-[430/300] overflow-hidden">
            <Bg src={media('careers')} alt="The Get Home Realty team" fallback="from-[#6b5a4a] to-[#2a231c]" />
          </div>
        </div>
      </div>
    </>
  );
}
