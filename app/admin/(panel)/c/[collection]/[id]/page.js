import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { get, list } from '@/lib/store';
import { media } from '@/lib/media';
import { collections } from '@/lib/admin/schema';
import { displayValue } from '@/lib/admin/form';
import { saveItemAction, deleteItemAction, approveReviewAction } from '@/app/admin/actions';
import ItemForm from '@/components/admin/ItemForm';
import { ConfirmButton } from '@/components/admin/Confirm';
import { PageHead, when } from '@/components/admin/ui';

export async function generateMetadata({ params }) {
  const { collection, id } = await params;
  const def = collections[collection];
  return { title: def ? (id === 'new' ? `New ${def.singular}` : `Edit ${def.singular}`) : 'Not found' };
}

export default async function EditItem({ params }) {
  await requireUser();
  const { collection: key, id: rawId } = await params;
  const def = collections[key];
  if (!def) notFound();
  const id = decodeURIComponent(rawId);
  const isNew = id === 'new';
  if (isNew && def.fixed) notFound();
  const item = isNew ? {} : get(key, id);
  if (!item) notFound();

  const roles = key === 'team' ? [...new Set(list('team').map((m) => m.role).filter(Boolean))] : null;
  // Only plain values go to the browser form (no functions).
  const fields = def.fields.map((f) => f.section ? { section: f.section } : ({
    name: f.name,
    label: f.label,
    type: f.type,
    help: f.help,
    placeholder: f.placeholder || (f.auto && !isNew ? undefined : f.placeholder),
    required: f.required,
    options: f.options,
    rows: f.rows,
    prefix: f.prefix,
    value: displayValue(f, item),
    src: f.type === 'photo' ? (f.media(item) && media(f.media(item))) || null : undefined,
    suggestions: f.suggest === 'roles' ? roles : undefined,
    side: ['photo', 'cover', 'checkbox'].includes(f.type),
  }));
  const title = isNew ? `New ${def.singular}` : def.title(item) || `Edit ${def.singular}`;

  return (
    <>
      <Link href={`/admin/c/${key}`} className="mb-3 inline-block text-[13px] text-[#6b7080] hover:text-[#d2161e]">← {def.label}</Link>
      <PageHead title={title} sub={isNew ? `Fill in the details and save. It appears on the website straight away${fields.some((f) => f.name === 'hidden') ? ' (unless hidden)' : ''}.` : `Last changed ${when(item._updated)}`}>
        {!isNew && def.public && !item.hidden && <a href={def.public(item)} target="_blank" rel="noopener" className="text-[13px] font-medium text-[#2c56c8] hover:underline">View on website ↗</a>}
      </PageHead>
      {item.pending && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#f3dfb0] bg-[#fff8e8] px-4 py-3 text-[14px] text-[#7a5a10]">
          <span>Sent from the website{item.submitted ? ` on ${when(item.submitted.replace('T', ' ').slice(0, 19))}` : ''} — not on the site until you approve it. You can fix typos below first.</span>
          <form action={approveReviewAction}>
            <input type="hidden" name="_id" value={id} />
            <input type="hidden" name="_back" value="edit" />
            <button className="rounded-lg bg-[#15803d] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#166534]">Approve and publish</button>
          </form>
        </div>
      )}
      <ItemForm
        action={saveItemAction}
        hidden={{ _collection: key, _id: isNew ? '' : id }}
        fields={fields}
        cancelHref={`/admin/c/${key}`}
        submitLabel={isNew ? `Add ${def.singular}` : 'Save changes'}
      />
      {!isNew && !def.fixed && (
        <form action={deleteItemAction} className="mt-6">
          <input type="hidden" name="_collection" value={key} />
          <input type="hidden" name="_id" value={id} />
          <ConfirmButton message={`Move "${title}" to the trash? You can restore it from Trash for 30 days.`} className="rounded-lg px-3 py-2 text-[13px] font-medium text-[#c0161d] hover:bg-[#fdf0f0]">Delete this {def.singular}</ConfirmButton>
        </form>
      )}
    </>
  );
}
