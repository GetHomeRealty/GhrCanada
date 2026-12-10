import { requireUser } from '@/lib/auth';
import { media } from '@/lib/media';
import { mediaSlots } from '@/lib/admin/schema';
import { listUploads } from '@/lib/admin/uploads';
import { deleteMediaAction } from '@/app/admin/actions';
import MediaUpload from '@/components/admin/MediaUpload';
import { ConfirmButton } from '@/components/admin/Confirm';
import { card, PageHead, when } from '@/components/admin/ui';

export const metadata = { title: 'Media' };

const kb = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`);

export default async function Media() {
  await requireUser();
  const uploads = listUploads();
  return (
    <>
      <PageHead title="Media" sub="Pictures used around the website. Agent and project photos are on their own edit pages." />

      <h2 className="mb-3 text-[16px] font-semibold">Site pictures</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {mediaSlots.map(([name, label]) => (
          <div key={name} className={`${card} p-4`}>
            <p className="mb-3 text-[14px] font-semibold">{label} <span className="font-normal text-[#9a9eab]">· {name}</span></p>
            <MediaUpload name={name} src={media(name)} compact />
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section>
          <h2 className="mb-3 text-[16px] font-semibold">Uploaded pictures ({uploads.length})</h2>
          <div className={`${card} divide-y divide-[#f0f0f3]`}>
            {uploads.map((u) => (
              <div key={u.file} className="flex items-center gap-4 px-4 py-3">
                <a href={u.src} target="_blank" rel="noopener" className="h-14 w-20 shrink-0 overflow-hidden rounded-md bg-[#f1f1f4]"><img src={u.src} alt="" loading="lazy" className="h-full w-full object-cover" /></a>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-medium">{u.name}</p>
                  <p className="text-[12px] text-[#7a7f8c]">{kb(u.size)} · {when(u.at)}</p>
                </div>
                <form action={deleteMediaAction}>
                  <input type="hidden" name="name" value={u.name} />
                  <ConfirmButton message={`Move "${u.name}" to the trash? Pages using it go back to the original picture (or a placeholder) until you restore it.`} className="rounded px-2 py-1.5 text-[12px] font-medium text-[#c0161d] hover:bg-[#fdf0f0]">Delete</ConfirmButton>
                </form>
              </div>
            ))}
            {!uploads.length && <p className="px-4 py-8 text-center text-[14px] text-[#7a7f8c]">No pictures uploaded yet. The site uses the pictures it was built with.</p>}
          </div>
        </section>
        <section>
          <h2 className="mb-3 text-[16px] font-semibold">Upload by name</h2>
          <div className={`${card} p-5`}><MediaUpload /></div>
        </section>
      </div>
    </>
  );
}
