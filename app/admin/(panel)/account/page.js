import { requireUser } from '@/lib/auth';
import { changeOwnPasswordAction } from '@/app/admin/actions';
import { ChangePasswordForm } from '@/components/admin/SmallForms';
import { card, PageHead } from '@/components/admin/ui';

export const metadata = { title: 'My account' };

export default async function Account() {
  const me = await requireUser();
  return (
    <>
      <PageHead title="My account" sub={`${me.name ? `${me.name} · ` : ''}${me.email} · ${me.role}`} />
      <section className={`${card} max-w-[480px] p-6`}>
        <h2 className="mb-4 text-[16px] font-semibold">Change password</h2>
        <ChangePasswordForm action={changeOwnPasswordAction} />
      </section>
    </>
  );
}
