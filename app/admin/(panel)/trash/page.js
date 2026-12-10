import { requireUser, canSeeLeads } from '@/lib/auth';
import { listTrash, KEEP_DAYS } from '@/lib/trash';
import { collections } from '@/lib/admin/schema';
import { restoreTrashAction, destroyTrashAction, emptyTrashAction } from '@/app/admin/actions';
import { ConfirmButton, SubmitButton } from '@/components/admin/Confirm';
import { card, th, td, btnLine, PageHead, Notice, Pill, when } from '@/components/admin/ui';

export const metadata = { title: 'Trash' };

const kindOf = (t) => (t.kind === 'lead' ? 'Lead' : t.kind === 'media' ? 'Picture' : collections[t.collection]?.singular || t.collection);
const daysLeft = (at) => Math.max(0, KEEP_DAYS - Math.floor((Date.now() - new Date(`${at.replace(' ', 'T')}Z`).getTime()) / 864e5));

export default async function Trash({ searchParams }) {
  const me = await requireUser();
  const sp = await searchParams;
  // Web designers don't see deleted leads.
  const items = listTrash().filter((t) => t.kind !== 'lead' || canSeeLeads(me));
  const isAdmin = me.role === 'admin';
  return (
    <>
      <PageHead title="Trash" sub={`Deleted leads, content and pictures stay here for ${KEEP_DAYS} days, then they are removed for good.`}>
        {isAdmin && items.length > 0 && (
          <form action={emptyTrashAction}>
            <ConfirmButton message={`Permanently delete all ${items.length} item${items.length === 1 ? '' : 's'} in the trash? This cannot be undone.`} confirmLabel="Yes, empty trash" className={`${btnLine} text-[#c0161d]`}>Empty trash</ConfirmButton>
          </form>
        )}
      </PageHead>
      {sp.restored && <Notice>Restored. It is back where it was.</Notice>}
      {sp.deleted && <Notice>Deleted for good.</Notice>}
      {sp.emptied && <Notice>The trash is empty.</Notice>}
      {sp.error && <Notice kind="error">{sp.error}</Notice>}

      <div className={`${card} overflow-x-auto`}>
        {items.length ? (
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr><th className={th}>What</th><th className={th}>Type</th><th className={th}>Deleted</th><th className={th}>Removed for good in</th><th className={th}><span className="sr-only">Actions</span></th></tr>
            </thead>
            <tbody>
              {items.map((t) => (
                <tr key={t.id}>
                  <td className={`${td} font-medium`}>{t.label}</td>
                  <td className={td}><Pill>{kindOf(t)}</Pill></td>
                  <td className={`${td} text-[13px] text-[#6b7080]`}>{when(t.deleted_at)}{t.deleted_by ? <><br />by {t.deleted_by}</> : null}</td>
                  <td className={`${td} text-[13px] text-[#6b7080]`}>{daysLeft(t.deleted_at)} days</td>
                  <td className={`${td} whitespace-nowrap text-right`}>
                    <form action={restoreTrashAction} className="inline">
                      <input type="hidden" name="id" value={t.id} />
                      <SubmitButton pendingText="Restoring…" className={`${btnLine} h-9`}>Restore</SubmitButton>
                    </form>
                    {isAdmin && (
                      <form action={destroyTrashAction} className="ml-2 inline">
                        <input type="hidden" name="id" value={t.id} />
                        <ConfirmButton message={`Permanently delete "${t.label}"? This cannot be undone.`} confirmLabel="Yes, delete forever" className="h-9 rounded-lg px-3 text-[13px] font-medium text-[#c0161d] hover:bg-[#fdf0f0]">Delete forever</ConfirmButton>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="px-5 py-12 text-center text-[14px] text-[#6b7080]">The trash is empty. Anything you delete will show up here for {KEEP_DAYS} days.</p>
        )}
      </div>
    </>
  );
}
