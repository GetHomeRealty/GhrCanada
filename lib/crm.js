// Sends a website lead to the CRM's inbound-leads API (gethomehub.ca).
// Signed with HMAC-SHA256 of the exact body, as the CRM expects.
import crypto from 'node:crypto';

const URL_ = process.env.CRM_INBOUND_URL || 'https://gethomehub.ca/api/inbound/leads';

export async function sendLeadToCrm(lead) {
  const secret = process.env.CRM_INBOUND_SECRET;
  const body = JSON.stringify(lead);
  if (!secret) {
    // On the live site a missing secret is a failure: the visitor is told to call instead of
    // seeing "thank you" for an enquiry nobody receives. In development it is only a warning.
    if (process.env.NODE_ENV === 'production') {
      console.error('[leads] CRM_INBOUND_SECRET is not set. Lead NOT delivered:', lead.form, lead.submission_id);
      return { ok: false, status: 503 };
    }
    console.warn('[leads] CRM_INBOUND_SECRET not set; lead not forwarded:', lead.form, lead.submission_id);
    return { ok: true, forwarded: false };
  }
  const sig = crypto.createHmac('sha256', secret).update(body).digest('hex');
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(URL_, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Signature': `sha256=${sig}`,
          'Idempotency-Key': lead.submission_id,
        },
        body,
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok) return { ok: true, forwarded: true };
      if (res.status < 500) {
        console.error('[leads] CRM rejected lead', res.status, await res.text());
        return { ok: false, status: res.status };
      }
      lastErr = new Error(`CRM ${res.status}`);
    } catch (e) {
      lastErr = e;
    }
    await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
  }
  console.error('[leads] CRM unreachable after retries:', lastErr?.message);
  return { ok: false, status: 502 };
}
