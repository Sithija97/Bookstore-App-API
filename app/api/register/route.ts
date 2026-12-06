import { randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';
import { registrationSchema } from '@/lib/registration';

/**
 * Phase 1: record the sign-up so you can match WhatsApp receipts to people.
 * Set REGISTRATION_WEBHOOK_URL to send each sign-up somewhere you can see it
 * (a Google Sheet through Apps Script, Make, Zapier, or a new endpoint on your own API).
 * With no webhook it is only logged, which is fine for a demo and NOT for launch.
 *
 * Phase 2 (payment gateway): create the order here, return the gateway's checkout URL, and mark the
 * registration paid from the gateway's webhook instead of by hand.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  const parsed = registrationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Check your details', fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const data = parsed.data;
  if (data.website) return NextResponse.json({ ref: 'AL-000000' }); // a bot: pretend it worked

  const ref = `AL-${randomBytes(3).toString('hex').toUpperCase()}`;
  const record = { ref, createdAt: new Date().toISOString(), status: data.plan === 'free' ? 'active_free' : 'awaiting_receipt', ...data, website: undefined };

  const hook = process.env.REGISTRATION_WEBHOOK_URL;
  if (hook) {
    try {
      const res = await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(record) });
      if (!res.ok) throw new Error(`webhook ${res.status}`);
    } catch (e) {
      console.error('registration webhook failed', ref, e);
      return NextResponse.json({ error: 'We couldn’t save your details. Please try again.' }, { status: 502 });
    }
  } else {
    console.log('registration (no webhook set)', record);
  }
  return NextResponse.json({ ref });
}
