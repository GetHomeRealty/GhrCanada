import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import * as store from '@/lib/store';

// "Write a review" form. The review is saved hidden and marked pending, so it only
// appears on the site after someone approves it in admin > Testimonials.
const clean = (v, max) => (typeof v === 'string' ? v.trim().replace(/\r\n/g, '\n').slice(0, max) : '') || '';

const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 3600000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 4; // 4 reviews per IP per hour
}

export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (limited(ip)) return NextResponse.json({ error: 'Too many reviews from here. Please try again later.' }, { status: 429 });
  let b;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  if (b.website) return NextResponse.json({ ok: true }); // spam trap

  const name = clean(b.name, 80);
  const email = clean(b.email, 200);
  const agent = clean(b.agent, 120);
  const text = clean(b.text, 3000);
  const stars = Math.min(5, Math.max(1, Math.round(Number(b.stars) || 5)));
  if (!name) return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  if (text.length < 20) return NextResponse.json({ error: 'Please write a few more words about your experience.' }, { status: 400 });
  if ((text.match(/https?:\/\//g) || []).length > 1) return NextResponse.json({ error: 'Please remove links from your review.' }, { status: 400 });

  store.save('testimonials', null, {
    name, text, email, agent: agent || undefined, stars: String(stars), source: 'Website',
    hidden: true, pending: true, submitted: new Date().toISOString(),
  }, `website (${email})`, { position: 'top' });
  revalidatePath('/admin', 'layout');
  return NextResponse.json({ ok: true });
}
