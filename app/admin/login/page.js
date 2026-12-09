import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
import LoginForm from '@/components/admin/LoginForm';
import { media } from '@/lib/media';

export const metadata = { title: { absolute: 'Sign in · Get Home Realty admin' }, robots: { index: false, follow: false } };

export default async function Login({ searchParams }) {
  if (await currentUser()) redirect('/admin');
  const { next } = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4f4f6] px-4 py-12">
      <div className="w-full max-w-[400px]">
        <div className="mb-6 text-center">
          <img src={media('logo')} alt="Get Home Realty" className="mx-auto h-auto w-[260px]" />
          <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7a7f8c]">Website admin</p>
        </div>
        <div className="rounded-2xl border border-[#e7e7ea] bg-white p-7 shadow-[0_8px_30px_rgba(16,24,40,.06)]">
          <h1 className="mb-1 text-[20px] font-semibold text-[#14171f]">Sign in</h1>
          <p className="mb-5 text-[14px] text-[#6b7080]">Manage the content of gethomerealty.ca.</p>
          <LoginForm next={next} />
        </div>
        <p className="mt-5 text-center text-[12px] text-[#9a9eab]">Forgot your password? Ask an admin to reset it under Users.</p>
      </div>
    </div>
  );
}
