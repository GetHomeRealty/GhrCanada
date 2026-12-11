import QuickForm from './QuickForm';

// Right-hand enquiry box used on guides, listings and project pages.
export default function SideForm({ title = 'Contact Us', form, project, defaultMessage, submitLabel = 'Submit', className = 'rounded-2xl border border-[#111]/10 bg-white p-7 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.18)]', titleClass = 'font-modern text-[26px] font-light tracking-tight text-[#111]', fieldClass = 'h-12 w-full rounded-3xl border border-[#111]/15 bg-white shadow-[0_1px_2px_rgba(17,17,17,.06)] px-5 text-[15px] text-[#111] outline-none transition placeholder:text-[#111]/45 focus:border-[#111]/30 focus:bg-white', submitClass = 'inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand w-full px-8 text-[15px] font-medium text-white shadow-sm transition hover:bg-brand-dark disabled:opacity-60' }) {
  return (
    <div className={className}>
      <h2 className={`mb-[15px] ${titleClass}`}>{title}</h2>
      <QuickForm
        form={form}
        project={project}
        defaultMessage={defaultMessage}
        fields={[
          { name: 'name', placeholder: 'Full name', required: true },
          { name: 'email', type: 'email', placeholder: 'Email', required: true },
          { name: 'phone', type: 'tel', placeholder: '(555) 555-5555' },
          { name: 'message', type: 'textarea', placeholder: 'Message', rows: 4, className: '!h-[108px]' },
        ]}
        submitLabel={submitLabel}
        fieldClass={fieldClass}
        submitClass={submitClass}
      />
    </div>
  );
}
