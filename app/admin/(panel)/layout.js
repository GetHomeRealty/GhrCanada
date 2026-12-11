import { requireUser, canSeeLeads } from '@/lib/auth';
import { logoutAction } from '@/app/admin/actions';
import { collections } from '@/lib/admin/schema';
import { leadStats } from '@/lib/leads';
import Sidebar from '@/components/admin/Sidebar';
import { media } from '@/lib/media';
import { list } from '@/lib/store';
import { trashCount } from '@/lib/trash';

export const metadata = { title: { default: 'Admin', template: '%s · Get Home Realty admin' }, robots: { index: false, follow: false } };

export default async function AdminLayout({ children }) {
  const user = await requireUser();
  // Sidebar groups in the order they first appear in the schema.
  const groups = [];
  for (const [key, c] of Object.entries(collections)) {
    let g = groups.find(([name]) => name === c.group);
    if (!g) groups.push((g = [c.group, []]));
    g[1].push([key, c.label]);
  }
  const { open } = canSeeLeads(user) ? leadStats() : {};
  return (
    <div className="min-h-screen bg-[#f6f6f8] text-[#1f2430]">
      <Sidebar pendingReviews={list('testimonials').filter((t) => t.pending).length} logo={media('logo')} logoLight={media('logo-light')} groups={groups} isAdmin={user.role === 'admin'} showLeads={canSeeLeads(user)} newLeads={open} trashCount={trashCount()} />
      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-end gap-3 border-b border-[#ececf0] bg-white/90 px-5 backdrop-blur">
          <a href="/admin/account" className="flex items-center gap-2.5 rounded-lg px-2 py-1 hover:bg-[#f4f4f6]">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fdecec] text-[12px] font-semibold uppercase text-[#c0161d]">
              {(user.name || user.email).split(/\s|@/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('')}
            </span>
            <span className="hidden text-left leading-tight sm:block">
              <span className="block text-[13px] font-semibold">{user.name || user.email}</span>
              <span className="block text-[11px] capitalize text-[#7a7f8c]">{user.role === 'designer' ? 'Web designer' : user.role}</span>
            </span>
          </a>
          <form action={logoutAction}>
            <button type="submit" className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-[#4a5060] hover:bg-[#f4f4f6]">Sign out</button>
          </form>
        </header>
        <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
      </div>
    </div>
  );
}
