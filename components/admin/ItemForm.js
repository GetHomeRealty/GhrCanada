'use client';
import { useActionState, useRef, useState, useEffect } from 'react';
import { input, labelCls, help as helpCls, btnRed, btnLine, card, Notice } from './ui';
import { SubmitButton } from './Confirm';

// Shrinks a picture in the browser before upload (max 1920 px, WebP), so phone photos
// of 8 MB become a few hundred KB. Animated GIFs are left as they are.
async function shrink(file, max = 1920) {
  if (!file || !file.type.startsWith('image/') || file.type === 'image/gif') return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * scale);
    c.height = Math.round(bmp.height * scale);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, 'image/webp', 0.86));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.webp', { type: 'image/webp' });
  } catch {
    return file;
  }
}

export function PhotoInput({ name, src, label, helpText, removable = true, fit = 'cover' }) {
  const [preview, setPreview] = useState(src || null);
  const [busy, setBusy] = useState(false);
  const [remove, setRemove] = useState(false);
  const ref = useRef(null);
  const onChange = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setBusy(true);
    const small = await shrink(f);
    const dt = new DataTransfer();
    dt.items.add(small);
    ref.current.files = dt.files;
    setPreview(URL.createObjectURL(small));
    setRemove(false);
    setBusy(false);
  };
  return (
    <div>
      {label && <span className={labelCls}>{label}</span>}
      <div className="flex items-center gap-4">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed border-[#d0d0d6] bg-[#f7f7f9]">
          {preview && !remove ? <img src={preview} alt="" className={`h-full w-full ${fit === 'contain' ? 'object-contain p-1' : 'object-cover'}`} /> : <span className="text-[11px] text-[#9a9eab]">No photo</span>}
        </div>
        <div className="space-y-2">
          <label className={`${btnLine} cursor-pointer`}>
            {busy ? 'Preparing…' : preview && !remove ? 'Replace photo' : 'Upload photo'}
            <input ref={ref} type="file" name={`file__${name}`} accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" onChange={onChange} />
          </label>
          {removable && preview && !remove && (
            <button type="button" className="block text-[13px] text-[#c0161d] hover:underline" onClick={() => { setRemove(true); if (ref.current) ref.current.value = ''; }}>Remove photo</button>
          )}
          {remove && <input type="hidden" name={`${name}__remove`} value="1" />}
        </div>
      </div>
      {helpText && <p className={helpCls}>{helpText}</p>}
    </div>
  );
}

// Video file picker for review videos: shows the current video and lets you replace or remove it.
export function VideoInput({ name, src, label, helpText, error }) {
  const [preview, setPreview] = useState(src || null);
  const [info, setInfo] = useState('');
  const [remove, setRemove] = useState(false);
  const ref = useRef(null);
  const onChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 90 * 1024 * 1024) {
      setInfo('That video is larger than 90 MB. Please trim it or export a smaller copy.');
      e.target.value = '';
      return;
    }
    setPreview(URL.createObjectURL(f));
    setInfo(`${f.name} · ${(f.size / 1048576).toFixed(1)} MB. It uploads when you save.`);
    setRemove(false);
  };
  return (
    <div>
      {label && <span className={labelCls}>{label}</span>}
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex aspect-[9/16] w-[150px] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed border-[#d0d0d6] bg-[#f7f7f9]">
          {preview && !remove ? <video src={preview} controls playsInline preload="metadata" className="h-full w-full bg-black object-contain" /> : <span className="px-2 text-center text-[11px] text-[#9a9eab]">No video</span>}
        </div>
        <div className="space-y-2">
          <label className={`${btnLine} cursor-pointer`}>
            {preview && !remove ? 'Replace video' : 'Upload video'}
            <input ref={ref} type="file" name={`file__${name}`} accept="video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm" className="sr-only" onChange={onChange} />
          </label>
          {preview && !remove && (
            <button type="button" className="block text-[13px] text-[#c0161d] hover:underline" onClick={() => { setRemove(true); setInfo(''); if (ref.current) ref.current.value = ''; }}>Remove video</button>
          )}
          {remove && <input type="hidden" name={`${name}__remove`} value="1" />}
          {info && <p className="max-w-[260px] text-[12px] text-[#6b7080]">{info}</p>}
        </div>
      </div>
      {error ? <p className="mt-1 text-[12px] font-medium text-[#c0161d]">{error}</p> : helpText && <p className={helpCls}>{helpText}</p>}
    </div>
  );
}

// Floor plan: a name plus a PDF or picture. value = { title, file }.
export function PlanInput({ name, value, label, helpText }) {
  const [file, setFile] = useState(value?.file || null);
  const [isPdf, setIsPdf] = useState(/\.pdf$/i.test(value?.file || ''));
  const [busy, setBusy] = useState(false);
  const [remove, setRemove] = useState(false);
  const ref = useRef(null);
  const onChange = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 20 * 1024 * 1024) { alert('That floor plan is larger than 20 MB. Please use a smaller file.'); e.target.value = ''; return; }
    const pdf = f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
    setBusy(true);
    const small = pdf ? f : await shrink(f, 2400); // plans need to stay readable
    const dt = new DataTransfer();
    dt.items.add(small);
    ref.current.files = dt.files;
    setIsPdf(pdf);
    setFile(URL.createObjectURL(small));
    setRemove(false);
    setBusy(false);
  };
  const shown = file && !remove;
  return (
    <div className="rounded-lg border border-[#ececf0] bg-[#fafafb] p-3">
      <label htmlFor={`f-${name}`} className={labelCls}>{label}</label>
      <input id={`f-${name}`} name={`${name}__title`} defaultValue={value?.title || ''} placeholder="Plan name, e.g. The Aspen – 3 bed, 1,850 sq ft" className={input} />
      <div className="mt-3 flex items-center gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md border border-dashed border-[#d0d0d6] bg-white">
          {shown ? (isPdf ? <span className="text-[12px] font-bold text-[#c0161d]">PDF</span> : <img src={file} alt="" className="h-full w-full object-contain" />) : <span className="text-[10px] text-[#9a9eab]">No file</span>}
        </div>
        <div className="space-y-1.5">
          <label className={`${btnLine} cursor-pointer`}>
            {busy ? 'Preparing…' : shown ? 'Replace file' : 'Upload PDF or picture'}
            <input ref={ref} type="file" name={`file__${name}`} accept="application/pdf,image/jpeg,image/png,image/webp,.pdf" className="sr-only" onChange={onChange} />
          </label>
          {shown && (
            <div className="flex gap-3 text-[13px]">
              <a href={file} target="_blank" rel="noopener" className="text-[#2c56c8] hover:underline">Open</a>
              <button type="button" className="text-[#c0161d] hover:underline" onClick={() => { setRemove(true); if (ref.current) ref.current.value = ''; }}>Remove file</button>
            </div>
          )}
          {remove && <input type="hidden" name={`${name}__remove`} value="1" />}
        </div>
      </div>
      {helpText && <p className={helpCls}>{helpText}</p>}
    </div>
  );
}

const TOOLS = [
  ['formatBlock', 'p', 'P'], ['formatBlock', 'h2', 'H2'], ['formatBlock', 'h3', 'H3'],
  ['bold', null, 'B'], ['italic', null, 'I'], ['insertUnorderedList', null, '• List'], ['insertOrderedList', null, '1. List'],
  ['createLink', 'link', 'Link'], ['unlink', null, 'Unlink'], ['removeFormat', null, 'Clear'],
];

// Simple rich-text editor: headings, bold, lists, links, plus an HTML view.
export function HtmlEditor({ name, value }) {
  const [html, setHtml] = useState(value || '');
  const [source, setSource] = useState(false);
  const ed = useRef(null);
  useEffect(() => { if (ed.current && !source) ed.current.innerHTML = html; }, [source]); // eslint-disable-line react-hooks/exhaustive-deps
  const run = (cmd, arg) => {
    ed.current?.focus();
    if (cmd === 'createLink') {
      const url = prompt('Link address (https://… or /page):');
      if (!url) return;
      document.execCommand('createLink', false, url);
    } else document.execCommand(cmd, false, arg ? `<${arg}>` : undefined);
    setHtml(ed.current.innerHTML);
  };
  return (
    <div className="overflow-hidden rounded-lg border border-[#d9d9de] focus-within:border-[#d2161e]">
      <div className="flex flex-wrap items-center gap-1 border-b border-[#ececf0] bg-[#fafafb] px-2 py-1.5">
        {!source && TOOLS.map(([cmd, arg, label]) => (
          <button key={label} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => run(cmd, arg === 'link' ? null : arg)} className="rounded px-2 py-1 text-[12px] font-semibold text-[#3a3f4c] hover:bg-white hover:shadow-sm">{label}</button>
        ))}
        <button type="button" onClick={() => setSource(!source)} className="ml-auto rounded px-2 py-1 text-[12px] font-medium text-[#2c56c8] hover:bg-white">{source ? 'Back to editor' : 'Edit HTML'}</button>
      </div>
      {source ? (
        <textarea value={html} onChange={(e) => setHtml(e.target.value)} rows={22} className="block w-full resize-y p-3 font-mono text-[12.5px] leading-5 outline-none" spellCheck={false} />
      ) : (
        <div
          ref={ed}
          contentEditable
          suppressContentEditableWarning
          onInput={(e) => setHtml(e.currentTarget.innerHTML)}
          className="rich admin-rich max-h-[70vh] min-h-[320px] overflow-y-auto p-4 text-[15px] leading-7 outline-none"
        />
      )}
      <input type="hidden" name={name} value={html} />
    </div>
  );
}

function Field({ f, value, error }) {
  const id = `f-${f.name}`;
  const common = { id, name: f.name, defaultValue: value, placeholder: f.placeholder, required: f.required, 'aria-invalid': error ? true : undefined, className: `${input} ${error ? 'border-[#d2161e]' : ''}` };
  let control;
  switch (f.type) {
    case 'textarea':
    case 'paragraphs':
      control = <textarea {...common} rows={f.rows || 4} />;
      break;
    case 'select':
      control = (
        <select {...common}>
          <option value="">-</option>
          {[...new Set([...(f.options || []), ...(value && !f.options?.includes(value) ? [value] : [])])].map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      );
      break;
    case 'checkbox':
      return (
        <label className="flex items-start gap-3 rounded-lg border border-[#ececf0] bg-[#fafafb] p-3">
          <input type="checkbox" name={f.name} defaultChecked={Boolean(value)} className="mt-0.5 h-4 w-4 accent-[#d2161e]" />
          <span><span className="block text-[14px] font-medium">{f.label}</span>{f.help && <span className={helpCls}>{f.help}</span>}</span>
        </label>
      );
    case 'html':
      control = <HtmlEditor name={f.name} value={value} />;
      break;
    case 'video':
      return <VideoInput name={f.name} src={value || null} label={f.label} helpText={f.help} error={error} />;
    case 'plan':
      return <PlanInput name={f.name} value={value} label={f.label} helpText={f.help} />;
    case 'photo':
    case 'cover':
      return <PhotoInput name={f.name} src={f.src || (f.type === 'cover' ? value : null)} label={f.label} helpText={f.help} />;
    default:
      control = (
        <>
          <input {...common} type={f.type === 'number' ? 'text' : f.type === 'email' ? 'email' : f.type === 'url' ? 'url' : 'text'} inputMode={f.type === 'number' ? 'decimal' : undefined} list={f.suggestions ? `${id}-list` : undefined} />
          {f.suggestions && <datalist id={`${id}-list`}>{f.suggestions.map((s) => <option key={s} value={s} />)}</datalist>}
        </>
      );
  }
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{f.label}{f.required && <span className="text-[#d2161e]"> *</span>}</label>
      {f.prefix ? <div className="flex items-stretch"><span className="flex items-center rounded-l-lg border border-r-0 border-[#d9d9de] bg-[#f4f4f6] px-2.5 text-[12px] text-[#6b7080]">{f.prefix}</span><div className="flex-1 [&_input]:rounded-l-none">{control}</div></div> : control}
      {error ? <p className="mt-1 text-[12px] font-medium text-[#c0161d]">{error}</p> : f.help && <p className={helpCls}>{f.help}</p>}
    </div>
  );
}

// fields: [{ name, label, type, value, src, ... }] prepared on the server.
export default function ItemForm({ action, hidden, fields, cancelHref, submitLabel = 'Save', side }) {
  const [state, formAction] = useActionState(action, {});
  const val = (f) => {
    if (f.type === 'plan' && state?.values && `${f.name}__title` in state.values) return { ...f.value, title: state.values[`${f.name}__title`] };
    return state?.values && f.name in state.values ? state.values[f.name] : f.value;
  };
  const wide = (f) => ['html', 'paragraphs', 'textarea', 'video'].includes(f.type);
  return (
    <form action={formAction} key={JSON.stringify(state?.values || null)} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v ?? ''} />)}
      <div className={`${card} p-5 sm:p-6`}>
        {state?.error && <Notice kind="error">{state.error}</Notice>}
        {state?.ok && <Notice>{state.ok}</Notice>}
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.filter((f) => !f.side).map((f) =>
            f.section ? (
              <h2 key={f.section} className="col-span-full -mb-1 mt-2 border-b border-[#ececf0] pb-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6b7080] first:mt-0">{f.section}</h2>
            ) : (
              <div key={f.name} className={wide(f) || f.type === 'checkbox' || f.full ? 'col-span-full' : ''}>
                <Field f={f} value={val(f)} error={state?.errors?.[f.name]} />
              </div>
            ),
          )}
        </div>
      </div>
      <div className="space-y-4">
        <div className={`${card} sticky top-5 space-y-4 p-5`}>
          {fields.filter((f) => f.side).map((f) => <Field key={f.name} f={f} value={val(f)} error={state?.errors?.[f.name]} />)}
          <div className="flex gap-2">
            <SubmitButton className={`${btnRed} flex-1`}>{submitLabel}</SubmitButton>
            {cancelHref && <a href={cancelHref} className={btnLine}>Cancel</a>}
          </div>
          {side}
        </div>
      </div>
    </form>
  );
}
