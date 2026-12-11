'use client';
import { useState, useTransition } from 'react';
import { saveSeoAction } from '@/app/admin/actions';
import { input, labelCls, help, btnRed, btnLine } from './ui';

// Length guide: Google shows about 60 characters of a title and 160 of a description.
function Meter({ n, good, max, min = 1 }) {
  const tone = !n ? 'text-[#9a9eab]' : n < min ? 'text-[#b57a00]' : n <= good ? 'text-[#1e7a43]' : n <= max ? 'text-[#b57a00]' : 'text-[#c0161d]';
  const word = !n ? 'using built-in' : n < min ? 'a bit short' : n <= good ? 'good length' : n <= max ? 'slightly long' : 'too long, Google will cut it';
  return <span className={`text-[12px] font-medium ${tone}`}>{n} characters · {word}</span>;
}

export default function SeoPageForm({ path, url, saved = {}, base }) {
  // Submitted by hand (not <form action>) so React doesn't reset the form after saving.
  const [state, setState] = useState(null);
  const [busy, start] = useTransition();
  const submit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget, e.nativeEvent.submitter);
    start(async () => setState(await saveSeoAction(null, fd)));
  };
  const [title, setTitle] = useState(saved.title || '');
  const [desc, setDesc] = useState(saved.description || '');
  const [keywords, setKeywords] = useState(saved.keywords || '');
  const [noindex, setNoindex] = useState(Boolean(saved.noindex));
  const showTitle = title || base.title;
  const showDesc = desc || base.description;
  const cut = (t, n) => (t.length > n ? `${t.slice(0, n - 1)}…` : t);

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <input type="hidden" name="path" value={path} />
      <div className="space-y-4">
        <div>
          <label className={labelCls} htmlFor={`t-${path}`}>Search title</label>
          <input id={`t-${path}`} name="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={base.title} className={input} maxLength={200} />
          <div className="mt-1 flex flex-wrap justify-between gap-2"><span className={help}>The blue headline in Google. Empty = built-in title.</span><Meter n={title.length} good={60} max={70} min={30} /></div>
        </div>
        <div>
          <label className={labelCls} htmlFor={`d-${path}`}>Search description</label>
          <textarea id={`d-${path}`} name="description" rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder={base.description} className={input} maxLength={400} />
          <div className="mt-1 flex flex-wrap justify-between gap-2"><span className={help}>The grey text under the title. Empty = built-in text.</span><Meter n={desc.length} good={160} max={180} min={70} /></div>
        </div>
        <div>
          <label className={labelCls} htmlFor={`k-${path}`}>Extra keywords</label>
          <input id={`k-${path}`} name="keywords" value={keywords} onChange={(e) => setKeywords(e.target.value)} placeholder="e.g. realtor Brampton, homes for sale Milton" className={input} maxLength={600} />
          <p className={help}>Separate with commas. Added in front of this page&apos;s built-in keywords and the website keywords (Settings).</p>
        </div>
        <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#ececf0] bg-[#fafafb] p-3">
          <input type="checkbox" name="noindex" checked={noindex} onChange={(e) => setNoindex(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#d2161e]" />
          <span className="text-[13px] leading-snug"><span className="font-semibold text-[#1f2430]">Hide this page from Google</span><span className="block text-[#7a7f8c]">The page stays on the website but is left out of search results and the sitemap.</span></span>
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <button type="submit" disabled={busy} className={btnRed}>{busy ? 'Saving…' : 'Save'}</button>
          <button type="submit" name="reset" value="1" disabled={busy} className={btnLine}
            onClick={(e) => { if (!confirm('Go back to the built-in title, description and keywords for this page?')) e.preventDefault(); else { setTitle(''); setDesc(''); setKeywords(''); setNoindex(false); } }}>
            Reset to built-in
          </button>
          {state?.ok && <span className="text-[13px] font-medium text-[#1e7a43]">✓ {state.ok}</span>}
          {state?.error && <span className="text-[13px] font-medium text-[#c0161d]">{state.error}</span>}
        </div>
      </div>

      {/* Live Google preview */}
      <div>
        <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#7a7f8c]">Google preview</p>
        <div className={`rounded-xl border border-[#ececf0] bg-white p-4 shadow-sm ${noindex ? 'opacity-50' : ''}`}>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fdecec] text-[11px] font-bold text-[#c0161d]">G</span>
            <span className="min-w-0 leading-tight">
              <span className="block text-[13px] text-[#202124]">Get Home Realty</span>
              <span className="block truncate text-[12px] text-[#4d5156]">{url}</span>
            </span>
          </div>
          <p className="mt-2 text-[18px] leading-snug text-[#1a0dab]">{cut(showTitle, 62)}</p>
          <p className="mt-1 text-[13px] leading-relaxed text-[#4d5156]">{cut(showDesc, 160)}</p>
        </div>
        {noindex && <p className="mt-2 text-[12px] font-medium text-[#c0161d]">Hidden: this page won&apos;t appear in Google.</p>}
      </div>
    </form>
  );
}
