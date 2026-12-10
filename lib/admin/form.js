// Turns a submitted admin form into an item, following the collection's fields.
// Also reads values for showing in a form. Server-only.

export const getPath = (obj, name) => name.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);

export function setPath(obj, name, value) {
  const keys = name.split('.');
  let o = obj;
  keys.slice(0, -1).forEach((k) => {
    if (typeof o[k] !== 'object' || o[k] === null) o[k] = {};
    o = o[k];
  });
  o[keys.at(-1)] = value;
}

// YouTube link or bare id -> the 11-character video id.
export function youtubeId(v) {
  const s = String(v || '').trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/);
  return m ? m[1] : null;
}

// Light clean-up of rich text from the editor: removes scripts, styles, event handlers
// and javascript: links. (Only signed-in staff can submit it.)
export function cleanHtml(html) {
  return String(html || '')
    .replace(/<(script|style|iframe|object|embed|form)[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|style|iframe|object|embed|form|meta|link)[^>]*>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"')
    .replace(/\sstyle\s*=\s*("[^"]*"|'[^']*')/gi, '')
    .replace(/<p>(\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, '')
    .trim();
}

// Read the form into `data` (a copy of the existing item). Returns { data, errors }.
export function readForm(fields, formData, existing = {}) {
  const data = structuredClone(existing);
  delete data._id;
  delete data._updated;
  const errors = {};
  for (const f of fields) {
    if (!f.name || f.type === 'photo') continue;
    if (f.type === 'cover' || f.type === 'video') {
      if (formData.get(`${f.name}__remove`) === '1') setPath(data, f.name, undefined);
      continue; // new file handled by the caller
    }
    if (f.type === 'plan') {
      // { title, file }: the title comes from the form, the file is kept unless removed (new file: caller).
      const title = String(formData.get(`${f.name}__title`) ?? '').trim() || undefined;
      const file = formData.get(`${f.name}__remove`) === '1' ? undefined : getPath(existing, f.name)?.file;
      setPath(data, f.name, title || file ? { title, file } : undefined);
      continue;
    }
    const raw = formData.get(f.name);
    let v;
    switch (f.type) {
      case 'checkbox':
        v = raw === 'on' || raw === '1' || raw === 'true';
        break;
      case 'number': {
        const s = String(raw ?? '').replace(/[$,\s]/g, '');
        v = s === '' ? undefined : Number(s);
        if (v !== undefined && Number.isNaN(v)) errors[f.name] = 'Enter a number.';
        break;
      }
      case 'paragraphs':
        v = String(raw ?? '').replace(/\r\n/g, '\n').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
        break;
      case 'html':
        v = cleanHtml(raw);
        break;
      case 'youtube':
        v = youtubeId(raw);
        if (raw && !v) errors[f.name] = 'That does not look like a YouTube link.';
        break;
      case 'email':
        v = String(raw ?? '').trim();
        if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors[f.name] = 'Enter a valid e-mail address.';
        break;
      case 'url':
        v = String(raw ?? '').trim();
        if (v && !/^https?:\/\//i.test(v)) v = `https://${v}`;
        break;
      default:
        v = String(raw ?? '').trim();
    }
    if (v === '' || (Array.isArray(v) && !v.length)) v = undefined;
    setPath(data, f.name, v);
  }
  // Fields left empty that can be worked out (web address, full address).
  for (const f of fields) {
    if (f.auto && !getPath(data, f.name)) setPath(data, f.name, f.auto(data));
  }
  for (const f of fields) {
    if (f.required && (getPath(data, f.name) === undefined || getPath(data, f.name) === '') && !errors[f.name]) errors[f.name] = 'Required.';
  }
  return { data: prune(data), errors };
}

// Drop undefined values and empty nested objects (e.g. social with no links).
function prune(o) {
  if (Array.isArray(o) || typeof o !== 'object' || o === null) return o;
  const out = {};
  for (const [k, v] of Object.entries(o)) {
    if (v === undefined) continue;
    const p = prune(v);
    if (p && typeof p === 'object' && !Array.isArray(p) && !Object.keys(p).length) continue;
    out[k] = p;
  }
  return out;
}

// Value as text for an input.
export function displayValue(f, item) {
  const v = getPath(item, f.name);
  if (f.type === 'paragraphs') return Array.isArray(v) ? v.join('\n\n') : v || '';
  if (v === undefined || v === null) return '';
  return v;
}
