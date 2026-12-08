import QuickForm from './QuickForm';

// Right-hand enquiry box used on guides, listings and project pages.
export default function SideForm({ title = 'Contact Us', form, project, defaultMessage, submitLabel = 'Submit', className = 'p-[30px] shadow-[0_0_10px_rgba(0,0,0,0.1)]', titleClass = 'text-xl font-semibold leading-6 text-[#4b5a6a]' }) {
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
      />
    </div>
  );
}
