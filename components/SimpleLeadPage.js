import PageBanner from './PageBanner';
import QuickForm from './QuickForm';

const FIELDS = {
  name: { name: 'name', placeholder: 'Full name', required: true },
  email: { name: 'email', type: 'email', placeholder: 'Email', required: true },
  phone: { name: 'phone', type: 'tel', placeholder: '(555) 555-5555' },
  address: { name: 'address', label: 'Address', placeholder: 'Your address' },
  city: { name: 'city', label: 'Area', placeholder: 'City / neighbourhood' },
  budget: { name: 'budget', label: 'Price range', placeholder: 'Price range' },
  message: { name: 'message', type: 'textarea', placeholder: 'Message', rows: 4, className: '!h-[108px]' },
};

// Red title banner, text on the left and an enquiry box on the right
// (same column layout as the current site's guide pages).
export default function SimpleLeadPage({ title, form, fields = ['name', 'email', 'phone', 'message'], submitLabel = 'Submit', boxTitle = 'Contact Us', children }) {
  return (
    <>
      <PageBanner title={title} />
      <div className="wrap grid gap-6 py-[50px] lg:grid-cols-[1fr_431px]">
        <div className="rich lg:max-w-[885px]">{children}</div>
        <aside className="h-fit p-[30px] shadow-[0_0_10px_rgba(0,0,0,0.1)]">
          <h2 className="mb-[15px] text-xl font-semibold leading-6 text-[#4b5a6a]">{boxTitle}</h2>
          <QuickForm form={form} fields={fields.map((f) => FIELDS[f])} submitLabel={submitLabel} />
        </aside>
      </div>
    </>
  );
}
