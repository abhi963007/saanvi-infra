import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { field, isRateLimited, LEAD_ERROR, saveLead } from '@/lib/leads';
import { parseJsonBody } from '@/lib/submissionsStore';

export const dynamic = 'force-dynamic';

/** Short enquiry from a project page (name + phone). Saved with the contact leads. */
export async function POST(req: Request) {
  if (isRateLimited(req)) {
    return NextResponse.json({ ok: false, error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 });
  }
  const body = await parseJsonBody(req);
  if (field(body.website)) return NextResponse.json({ ok: true }, { status: 201 });

  const name = field(body.name);
  const phone = field(body.phone);
  const project = field(body.project);
  const source = field(body.source, true);
  const consent = body.consent === true;

  if (!name || phone.replace(/\D/g, '').length < 10 || !project || !consent) {
    return NextResponse.json({ ok: false, error: 'Name, a valid phone number and consent are required.' }, { status: 400 });
  }

  const [firstName, ...rest] = name.split(/\s+/);
  const entry = {
    id: crypto.randomUUID(),
    firstName,
    lastName: rest.join(' ') || '-',
    email: '',
    phone,
    interest: `Project page enquiry — ${project}`,
    project,
    message: source ? `Callback requested from the ${project} page.\n\n[Source: ${source}]` : `Callback requested from the ${project} page.`,
    consent: true,
    createdAt: new Date().toISOString(),
  };

  try {
    await saveLead('contacts', entry, 'project', req);
  } catch (err) {
    console.error('Enquiry not saved:', err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: LEAD_ERROR }, { status: 503 });
  }
  return NextResponse.json({ ok: true, id: entry.id }, { status: 201 });
}
