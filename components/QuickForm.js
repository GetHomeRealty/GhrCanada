'use client';
import { useState } from 'react';
import { sendLead } from '@/lib/lead-client';

// Flexible enquiry form used on the inner pages. Each page passes the same
// fields, placeholders and layout as the matching form on the current site.
// name / email / phone / message go to the CRM as-is; any other field is
// added to the message as "Label: value".
//
// Homepage form style: rounded warm fields and a red pill button (the defaults).
export const formField = 'h-12 w-full rounded-full border border-[#111]/15 bg-white shadow-[0_1px_2px_rgba(17,17,17,.06)] px-5 text-[15px] text-[#111] outline-none transition placeholder:text-[#111]/45 focus:border-[#111]/30 focus:bg-white';
export const formSubmit = 'inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-8 text-[15px] font-medium text-white shadow-sm transition hover:bg-brand-dark disabled:opacity-60';

// field: { name, placeholder, type, options, span (1-3 grid columns), rows, required }
export default function QuickForm({
  form,
  project,
  fields,
  cols = 1,
  gap = 'gap-[15px]',
  fieldClass = formField,
  iam,
  iamLabel = 'I am a',
  iamClass = '',
  consent = false,
  submitLabel = 'Submit',
  submitClass = `${formSubmit} w-full`,
  submitWrap = '',
  defaultMessage = '',
  onAddress,
}) {
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries());
    const name = fd.name || [fd.first_name, fd.last_name].filter(Boolean).join(' ');
    const details = {};
    for (const f of fields) {
      if (['name', 'first_name', 'last_name', 'email', 'phone', 'message'].includes(f.name)) continue;
      if (fd[f.name]) details[f.label || f.placeholder || f.name] = fd[f.name];
    }
    if (fd.iam) details[iamLabel] = fd.iam;
    setState('sending');
    setError('');
    try {
      await sendLead({ name, email: fd.email, phone: fd.phone, message: fd.message, details, form, project, website: fd.website, consent: true });
      setState('done');
    } catch (err) {
      setState('idle');
      setError(err.message);
    }
  }

  if (state === 'done') {
    return <p role="status" className="rounded-[4px] bg-green-50 p-4 text-green-800">Thank you. We received your details and will get back to you soon.</p>;
  }

  const span = { 1: '', 2: 'sm:col-span-2', 3: 'sm:col-span-3' };
  const grid = { 1: '', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' };
  const Iam = iam && (
    <fieldset className={`${span[cols]} ${iamClass}`}>
      <legend className="mb-2 text-[15px] font-semibold text-[#64686a]">{iamLabel}</legend>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {iam.map((o, i) => (
          <label key={o} className="flex cursor-pointer items-center gap-2 text-[15px] font-medium text-[#64686a]">
            <input type="radio" name="iam" value={o} defaultChecked={i === 0} className="h-4 w-4 accent-brand" />{o}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <form onSubmit={onSubmit} className={`grid ${gap} ${grid[cols]}`}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {iam && iamClass.includes('order-first') && Iam}
      {fields.map((f) => {
        const label = f.label || f.placeholder;
        const cls = `${fieldClass} ${f.className || ''}`;
        const common = { name: f.name, 'aria-label': label, required: f.required, className: cls };
        return (
          <div key={f.name} className={`${span[f.span || 1]} ${f.wrapClass || ''}`}>
            {f.type === 'textarea' ? (
              <textarea {...common} rows={f.rows || 4} placeholder={f.placeholder} defaultValue={f.name === 'message' ? defaultMessage : undefined} className={`${cls.replace('rounded-full', 'rounded-3xl')} h-auto py-3`} />
            ) : f.type === 'select' ? (
              <select {...common} defaultValue="">
                <option value="" disabled>{f.placeholder}</option>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input
                {...common}
                type={f.type || 'text'}
                placeholder={f.placeholder}
                autoComplete={{ name: 'name', email: 'email', phone: 'tel', first_name: 'given-name', last_name: 'family-name' }[f.name]}
                onBlur={f.name === 'address' && onAddress ? (e) => onAddress(e.target.value) : undefined}
              />
            )}
          </div>
        );
      })}
      {consent && (
        <p className={`text-[12px] leading-[18px] text-[#3d4461] ${span[cols]}`}>
          By submitting this form, you are providing express consent to receive commercial electronic messages from www.gethomerealty.ca. You may unsubscribe at any time.
        </p>
      )}
      {iam && !iamClass.includes('order-first') && Iam}
      {error && <p role="alert" className={`text-sm text-brand ${span[cols]}`}>{error}</p>}
      <div className={`${span[cols]} ${submitWrap}`}>
        <button type="submit" disabled={state === 'sending'} className={submitClass}>
          {state === 'sending' ? 'Sending…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
