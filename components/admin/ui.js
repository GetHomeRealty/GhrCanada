// Shared admin styles (Tailwind class strings) and small presentational pieces.
export const card = 'rounded-xl border border-[#e7e7ea] bg-white shadow-[0_1px_2px_rgba(16,24,40,.04)]';
export const btn = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-[14px] font-medium transition disabled:opacity-60';
export const btnRed = `${btn} bg-[#d2161e] text-white hover:bg-[#b5121a]`;
export const btnLine = `${btn} border border-[#d9d9de] bg-white text-[#1f2430] hover:border-[#b9b9c2] hover:bg-[#fafafa]`;
export const btnGhost = `${btn} text-[#4a5060] hover:bg-[#f1f1f4]`;
export const input = 'block w-full rounded-lg border border-[#d9d9de] bg-white px-3 py-2 text-[14px] text-[#1f2430] outline-none transition placeholder:text-[#9a9eab] focus:border-[#d2161e] focus:ring-2 focus:ring-[#d2161e]/15';
export const labelCls = 'mb-1.5 block text-[13px] font-semibold text-[#1f2430]';
export const help = 'mt-1 text-[12px] leading-snug text-[#7a7f8c]';
export const th = 'border-b border-[#ececf0] bg-[#fafafb] px-4 py-2.5 text-left text-[12px] font-semibold uppercase tracking-[0.04em] text-[#5b6070]';
export const td = 'border-b border-[#f0f0f3] px-4 py-3 align-middle text-[14px] text-[#1f2430]';

export function PageHead({ title, sub, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[22px] font-semibold tracking-tight text-[#14171f]">{title}</h1>
        {sub && <p className="mt-1 text-[14px] text-[#6b7080]">{sub}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

export function Notice({ kind = 'ok', children }) {
  const c = kind === 'ok' ? 'border-[#bfe3cc] bg-[#effaf3] text-[#1e6b3c]' : kind === 'warn' ? 'border-[#f3dfb0] bg-[#fff8e8] text-[#7a5a10]' : 'border-[#f2c4c6] bg-[#fdf0f0] text-[#a3151c]';
  return <div role={kind === 'error' ? 'alert' : 'status'} className={`mb-5 rounded-lg border px-4 py-3 text-[14px] ${c}`}>{children}</div>;
}

const tone = {
  new: 'bg-[#fdecec] text-[#c0161d]', contacted: 'bg-[#eef3ff] text-[#2c56c8]', qualified: 'bg-[#f1ecff] text-[#6a3fc7]',
  closed: 'bg-[#eaf7ef] text-[#1e7a43]', spam: 'bg-[#f1f1f4] text-[#6b7080]',
  sent: 'bg-[#eaf7ef] text-[#1e7a43]', failed: 'bg-[#fdecec] text-[#c0161d]', pending: 'bg-[#fff6e5] text-[#946200]', 'waiting for approval': 'bg-[#fff6e5] text-[#946200]', 'not configured': 'bg-[#f1f1f4] text-[#6b7080]',
  hidden: 'bg-[#f1f1f4] text-[#6b7080]', admin: 'bg-[#fdecec] text-[#c0161d]', editor: 'bg-[#eef3ff] text-[#2c56c8]',
};
export function Pill({ children }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-medium capitalize ${tone[children] || 'bg-[#f1f1f4] text-[#4a5060]'}`}>{children}</span>;
}

// Dates in the admin: Toronto time. SQLite stores UTC as 'YYYY-MM-DD HH:MM:SS'.
export function when(s, withTime = true) {
  if (!s) return '';
  const d = new Date(String(s).includes('T') ? s : `${s.replace(' ', 'T')}Z`);
  return d.toLocaleString('en-CA', { timeZone: 'America/Toronto', year: 'numeric', month: 'short', day: 'numeric', ...(withTime ? { hour: 'numeric', minute: '2-digit' } : {}) });
}
