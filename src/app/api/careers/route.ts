import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { field, isRateLimited, LEAD_ERROR, saveLead } from '@/lib/leads';
import { EMAIL_RE, parseJsonBody } from '@/lib/submissionsStore';

export const dynamic = 'force-dynamic';

/**
 * Career applications. Saved through the same lead webhook as the contact
 * form, in the same columns, with "Career Application" in `interest`.
 */
export async function POST(req: Request) {
  if (isRateLimited(req)) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please try again in a few minutes.' },
      { status: 429 },
    );
  }

  const body = await parseJsonBody(req);
  if (field(body.website)) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const firstName = field(body.firstName);
  const lastName = field(body.lastName);
  const email = field(body.email);
  const phone = field(body.phone);
  const role = field(body.role);
  const experience = field(body.experience);
  const resumeLink = field(body.resumeLink);
  const message = field(body.message, true);
  const consent = body.consent === true;

  if (!firstName || !lastName || !EMAIL_RE.test(email) || !phone || !role || !experience || !consent) {
    return NextResponse.json(
      { ok: false, error: 'Name, email, phone, role, experience and consent are required.' },
      { status: 400 },
    );
  }

  const details = [`Role: ${role}`, `Experience: ${experience} yrs`, resumeLink ? `Resume: ${resumeLink}` : '']
    .filter(Boolean)
    .join(' · ');

  const entry = {
    id: crypto.randomUUID(),
    firstName,
    lastName,
    email,
    phone,
    interest: `Career Application — ${details}`,
    message: message || '(no message)',
    role,
    experience,
    resumeLink,
    consent: true,
    createdAt: new Date().toISOString(),
  };

  try {
    await saveLead('contacts', entry, 'careers', req);
  } catch (err) {
    console.error('Career application not saved:', err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: LEAD_ERROR }, { status: 503 });
  }

  return NextResponse.json({ ok: true, id: entry.id, createdAt: entry.createdAt }, { status: 201 });
}
