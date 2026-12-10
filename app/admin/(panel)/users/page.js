import { requireUser, ROLES } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { createUserAction, updateUserAction, resetUserPasswordAction, deleteUserAction } from '@/app/admin/actions';
import { NewUserForm, ResetPasswordForm } from '@/components/admin/SmallForms';
import { ConfirmButton, SubmitButton } from '@/components/admin/Confirm';
import { card, input, btnLine, PageHead, Pill, when } from '@/components/admin/ui';

export const metadata = { title: 'Users' };

export default async function Users() {
  const me = await requireUser('admin');
  const users = getDb().prepare('SELECT id, email, name, role, active, created_at, last_login FROM users ORDER BY role, email').all();
  return (
    <>
      <PageHead title="Users" sub="Who can sign in to this admin. Editors manage content and leads; admins can also manage users and delete leads." />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className={`${card} divide-y divide-[#f0f0f3]`}>
          {users.map((u) => (
            <div key={u.id} className="space-y-3 px-5 py-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-semibold">{u.name || u.email} {u.id === me.id && <span className="font-normal text-[#9a9eab]">(you)</span>}</p>
                  <p className="text-[13px] text-[#6b7080]">{u.email} · last sign-in {u.last_login ? when(u.last_login) : 'never'}</p>
                </div>
                <Pill>{u.role === 'designer' ? 'web designer' : u.role}</Pill>
                {!u.active && <Pill>hidden</Pill>}
              </div>
              {u.id !== me.id && (
                <div className="flex flex-wrap items-center gap-3">
                  <form action={updateUserAction} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={u.id} />
                    <select name="role" defaultValue={u.role} className={`${input} h-9 w-[140px] py-1.5`} aria-label="Role">
                      {Object.keys(ROLES).map((r) => <option key={r} value={r}>{r === 'designer' ? 'Web designer' : r[0].toUpperCase() + r.slice(1)}</option>)}
                    </select>
                    <select name="active" defaultValue={u.active ? '1' : '0'} className={`${input} h-9 w-[120px] py-1.5`} aria-label="Access">
                      <option value="1">Can sign in</option>
                      <option value="0">Blocked</option>
                    </select>
                    <SubmitButton className={`${btnLine} h-9`}>Update</SubmitButton>
                  </form>
                  <ResetPasswordForm action={resetUserPasswordAction} id={u.id} />
                  <form action={deleteUserAction} className="ml-auto">
                    <input type="hidden" name="id" value={u.id} />
                    <ConfirmButton message={`Remove ${u.email}? They will no longer be able to sign in.`} className="rounded px-2 py-1.5 text-[12px] font-medium text-[#c0161d] hover:bg-[#fdf0f0]">Remove</ConfirmButton>
                  </form>
                </div>
              )}
            </div>
          ))}
        </div>
        <section className={`${card} h-fit p-5`}>
          <h2 className="mb-4 text-[16px] font-semibold">Add a user</h2>
          <NewUserForm action={createUserAction} roles={ROLES} />
        </section>
      </div>
    </>
  );
}
