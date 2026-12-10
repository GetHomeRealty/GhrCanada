import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { getLead, LEAD_STATUSES } from '@/lib/leads';
import { updateLeadAction, deleteLeadAction, resendLeadAction } from '@/app/admin/actions';
import { ConfirmButton, SubmitButton } from '@/components/admin/Confirm';
import { card, input, labelCls, btnRed, btnLine, PageHead, Pill, when } from '@/components/admin/ui';

export const metadata = { title: 'Lead' };

const Row = ({ k, children }) => (children ? <div className="grid grid-cols-[130px_minmax(0,1fr)] gap-3 border-b border-[#f0f0f3] py-2.5 text-[14px] last:border-0"><dt className="text-[#6b7080]">{k}</dt><dd className="break-words">{children}</dd></div> : null);

export default async function Lead({ params }) {
  const user = await requireUser('leads');
  const lead = getLead((await params).id);
  if (!lead) notFound();
  const d = lead.data || {};
  return (
    <>
      <Link href="/admin/leads" className="mb-3 inline-block text-[13px] text-[#6b7080] hover:text-[#d2161e]">← All leads</Link>
      <PageHead title={lead.name || '(no name)'} sub={`${lead.form || 'Website form'} · ${when(lead.created_at)}`}>
        <Pill>{lead.status}</Pill>
      </PageHead>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <section className={`${card} p-5 sm:p-6`}>
          <dl>
            <Row k="E-mail">{lead.email && <a className="text-[#2c56c8] hover:underline" href={`mailto:${lead.email}`}>{lead.email}</a>}</Row>
            <Row k="Phone">{lead.phone && <a className="text-[#2c56c8] hover:underline" href={`tel:${lead.phone.replace(/[^\d+]/g, '')}`}>{lead.phone}</a>}</Row>
            <Row k="Project">{d.project}</Row>
            <Row k="Message"><span className="whitespace-pre-line">{lead.message}</span></Row>
            <Row k="Sent from">{lead.page && <a className="text-[#2c56c8] hover:underline" href={lead.page} target="_blank" rel="noopener">{lead.page.replace(/^https?:\/\/[^/]+/, '') || '/'}</a>}</Row>
            <Row k="Consent">{d.consent ? 'Yes, agreed to be contacted' : 'Not given'}</Row>
            <Row k="Campaign">{[d.utm_source, d.utm_medium, d.utm_campaign].filter(Boolean).join(' / ')}</Row>
            <Row k="Reference">{lead.id}</Row>
          </dl>
        </section>
        <div className="space-y-4">
          <form action={updateLeadAction} className={`${card} space-y-4 p-5`}>
            <input type="hidden" name="id" value={lead.id} />
            <div>
              <label className={labelCls} htmlFor="status">Status</label>
              <select id="status" name="status" defaultValue={lead.status} className={input}>
                {LEAD_STATUSES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="notes">Notes (staff only)</label>
              <textarea id="notes" name="notes" rows={5} defaultValue={lead.notes || ''} className={input} />
            </div>
            <SubmitButton className={`${btnRed} w-full`}>Save</SubmitButton>
          </form>
          <div className={`${card} space-y-3 p-5`}>
            <p className="flex items-center justify-between text-[14px]"><span className="font-semibold">CRM delivery</span><Pill>{lead.crm}</Pill></p>
            {lead.crm !== 'sent' && (
              <form action={resendLeadAction}>
                <input type="hidden" name="id" value={lead.id} />
                <ConfirmButton className={`${btnLine} w-full`}>Send to CRM again</ConfirmButton>
              </form>
            )}
            {user.role === 'admin' && (
              <form action={deleteLeadAction}>
                <input type="hidden" name="id" value={lead.id} />
                <ConfirmButton message="Move this lead to the trash? You can restore it from Trash for 30 days. (It stays in the CRM.)" className="w-full rounded-lg py-2 text-[13px] font-medium text-[#c0161d] hover:bg-[#fdf0f0]">Delete lead</ConfirmButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
