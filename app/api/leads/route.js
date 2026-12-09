import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { sendLeadToCrm } from '@/lib/crm';
import { saveLead, markLeadCrm } from '@/lib/leads';

const clean = (v, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : undefined) || undefined;

// Small in-memory limit: 8 submissions per IP per 10 minutes.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 600000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 8;
}

export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (limited(ip)) return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });

  let b;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  // Spam trap filled in: pretend success, store nothing.
  if (b.website) return NextResponse.json({ ok: true });

  const lead = {
    submission_id: `ghrca-${crypto.randomUUID()}`,
    name: clean(b.name, 120),
    email: clean(b.email, 200),
    phone: clean(b.phone, 40),
    project: clean(b.project, 200),
    message: [
      clean(b.message),
      b.address && `Property address: ${clean(b.address, 300)}`,
      b.city && `Area: ${clean(b.city, 120)}`,
      b.budget && `Price range: ${clean(b.budget, 80)}`,
      // Extra form fields (home details, position applied for, "I am a" …).
      ...(b.details && typeof b.details === 'object'
        ? Object.entries(b.details).slice(0, 20).map(([k, v]) => `${clean(k, 60)}: ${clean(String(v), 300)}`)
        : []),
    ]
      .filter(Boolean)
      .join('\n') || undefined,
    form: clean(b.form, 120),
    page: clean(b.page, 500),
    consent: b.consent === true,
    utm_source: clean(b.utm_source, 100),
    utm_medium: clean(b.utm_medium, 100),
    utm_campaign: clean(b.utm_campaign, 100),
    gclid: clean(b.gclid, 200),
  };
  if (!lead.name && !lead.email && !lead.phone) {
    return NextResponse.json({ error: 'Please enter your name, email or phone.' }, { status: 400 });
  }
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  // Keep a copy in the site's own database (admin > Leads) before sending it to the CRM,
  // so a lead is never lost if the CRM is down.
  try {
    saveLead(lead);
  } catch (e) {
    console.error('[leads] could not save lead locally:', e.message);
  }
  const r = await sendLeadToCrm(lead);
  try {
    markLeadCrm(lead.submission_id, !r.ok ? 'failed' : r.forwarded === false ? 'not configured' : 'sent');
  } catch { /* already logged above */ }
  if (!r.ok) return NextResponse.json({ error: 'We could not send your message. Please call us instead.' }, { status: 502 });
  return NextResponse.json({ ok: true });
}
