import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { list } from '@/lib/store';
import { media } from '@/lib/media';
import { collections } from '@/lib/admin/schema';
import { deleteItemAction, moveItemAction, toggleHiddenAction, approveReviewAction } from '@/app/admin/actions';
import { ConfirmButton } from '@/components/admin/Confirm';
import { card, input, btnRed, btnLine, PageHead, Pill, Notice, when } from '@/components/admin/ui';

const PER = 50;

export async function generateMetadata({ params }) {
  return { title: collections[(await params).collection]?.label || 'Not found' };
}

const Arrow = ({ up }) => <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d={up ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'} /></svg>;

export default async function CollectionList({ params, searchParams }) {
  await requireUser();
  const key = (await params).collection;
  const def = collections[key];
  if (!def) notFound();
  const sp = await searchParams;
  const q = (sp.q || '').trim().toLowerCase();
  const all = list(key);
  const waiting = all.filter((d) => d.pending).length;
  const items = q ? all.filter((d) => (def.search || ['name', 'title']).some((f) => String(d[f] || '').toLowerCase().includes(q))) : all;
  const page = Math.max(1, Number(sp.page) || 1);
  const pages = Math.max(1, Math.ceil(items.length / PER));
  const shown = items.slice((page - 1) * PER, page * PER);
  const canMove = !q;
  const hidden = (id) => <><input type="hidden" name="_collection" value={key} /><input type="hidden" name="_id" value={id} /></>;
  const pic = (d) => (def.photo && def.photo(d) && media(def.photo(d))) || (def.thumb && def.thumb(d)) || d.cover || null;

  return (
    <>
      <PageHead title={def.label} sub={`${all.length} ${all.length === 1 ? def.singular : `${def.singular}s`}${def.newOnTop ? ' · newest first' : ''}. The order here is the order on the website.`}>
        {!def.fixed && <Link href={`/admin/c/${key}/new`} className={btnRed}>+ Add {def.singular}</Link>}
      </PageHead>
      {sp.saved && <Notice>Saved. The website is updated.</Notice>}
      {sp.deleted && <Notice>Moved to the trash. <a href="/admin/trash" className="font-semibold underline">Undo in Trash</a></Notice>}
      {waiting > 0 && <Notice kind="warn">{waiting} review{waiting === 1 ? '' : 's'} sent from the website {waiting === 1 ? 'is' : 'are'} waiting for approval (at the top of the list). Approve to publish, or delete.</Notice>}

      {all.length > 8 && (
        <form className="mb-4 flex gap-2">
          <input name="q" defaultValue={sp.q || ''} placeholder={`Search ${def.label.toLowerCase()}…`} className={`${input} max-w-[420px]`} />
          <button className={btnLine}>Search</button>
          {q && <Link href={`/admin/c/${key}`} className={btnLine}>Clear</Link>}
        </form>
      )}

      <div className={`${card} divide-y divide-[#f0f0f3]`}>
        {shown.map((d, i) => {
          const src = pic(d);
          const index = (page - 1) * PER + i;
          return (
            <div key={d._id} className={`flex items-center gap-4 px-4 py-3 ${d.hidden ? 'bg-[#fafafb]' : ''} ${sp.saved === d._id ? 'bg-[#f3fbf6]' : ''}`}>
              {(def.photo || def.thumb || key === 'testimonials') && (
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[#f1f1f4]">
                  {src ? <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" /> : null}
                </div>
              )}
              <Link href={`/admin/c/${key}/${encodeURIComponent(d._id)}`} className="min-w-0 flex-1">
                <p className={`truncate text-[14px] font-semibold hover:text-[#d2161e] ${d.hidden ? 'text-[#9a9eab]' : ''}`}>{def.title(d) || '(untitled)'}</p>
                {def.subtitle && <p className="truncate text-[13px] text-[#6b7080]">{def.subtitle(d)}</p>}
              </Link>
              {d.pending ? <Pill>waiting for approval</Pill> : d.hidden && <Pill>hidden</Pill>}
              <span className="hidden whitespace-nowrap text-[12px] text-[#9a9eab] md:block">{when(d._updated, false)}</span>
              <div className="flex items-center gap-1">
                {canMove && (
                  <>
                    <form action={moveItemAction}>{hidden(d._id)}<input type="hidden" name="dir" value="-1" /><button disabled={index === 0} title="Move up" className="rounded p-1.5 text-[#6b7080] hover:bg-[#f1f1f4] disabled:opacity-25"><Arrow up /></button></form>
                    <form action={moveItemAction}>{hidden(d._id)}<input type="hidden" name="dir" value="1" /><button disabled={index === items.length - 1} title="Move down" className="rounded p-1.5 text-[#6b7080] hover:bg-[#f1f1f4] disabled:opacity-25"><Arrow /></button></form>
                  </>
                )}
                {d.pending && (
                  <form action={approveReviewAction}>{hidden(d._id)}<button className="rounded-md bg-[#15803d] px-2.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#166534]">Approve</button></form>
                )}
                {!def.fixed && !d.pending && (
                  <form action={toggleHiddenAction}>{hidden(d._id)}<button className="rounded px-2 py-1.5 text-[12px] font-medium text-[#4a5060] hover:bg-[#f1f1f4]">{d.hidden ? 'Show' : 'Hide'}</button></form>
                )}
                {def.public && !d.hidden && <a href={def.public(d)} target="_blank" rel="noopener" className="rounded px-2 py-1.5 text-[12px] font-medium text-[#4a5060] hover:bg-[#f1f1f4]">View</a>}
                <Link href={`/admin/c/${key}/${encodeURIComponent(d._id)}`} className="rounded px-2 py-1.5 text-[12px] font-semibold text-[#d2161e] hover:bg-[#fdf0f0]">Edit</Link>
                {!def.fixed && (
                  <form action={deleteItemAction}>{hidden(d._id)}<ConfirmButton message={`Move "${def.title(d)}" to the trash? You can restore it from Trash for 30 days.`} title="Delete" className="rounded p-1.5 text-[#9a9eab] hover:bg-[#fdf0f0] hover:text-[#c0161d]"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" /></svg></ConfirmButton></form>
                )}
              </div>
            </div>
          );
        })}
        {!shown.length && <p className="px-4 py-10 text-center text-[14px] text-[#7a7f8c]">{q ? 'Nothing matches your search.' : 'Nothing here yet.'}</p>}
      </div>

      {pages > 1 && (
        <div className="mt-4 flex items-center justify-end gap-2 text-[13px] text-[#6b7080]">
          {page > 1 && <Link className={btnLine} href={`/admin/c/${key}?${new URLSearchParams({ ...(sp.q ? { q: sp.q } : {}), page: page - 1 })}`}>← Previous</Link>}
          Page {page} of {pages}
          {page < pages && <Link className={btnLine} href={`/admin/c/${key}?${new URLSearchParams({ ...(sp.q ? { q: sp.q } : {}), page: page + 1 })}`}>Next →</Link>}
        </div>
      )}
    </>
  );
}
