import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="h-section mt-2">We can’t find that page</h1>
      <p className="mt-3 text-muted">The listing may have sold or the link may be out of date.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/properties" className="btn-brand">Search properties</Link>
        <Link href="/" className="btn-ghost">Go home</Link>
      </div>
    </div>
  );
}
