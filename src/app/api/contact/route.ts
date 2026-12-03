import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { appendSubmission, EMAIL_RE, parseJsonBody } from '@/lib/submissionsStore';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const body = await parseJsonBody(req);
  const firstName = String(body.firstName || '').trim();
  const lastName = String(body.lastName || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const interest = String(body.interest || '').trim();
  const message = String(body.message || '').trim();
  const consent = body.consent === true;

  if (!firstName || !lastName || !EMAIL_RE.test(email) || !phone || !interest || !message || !consent) {
    return NextResponse.json(
      {
        ok: false,
        error: 'All contact fields, valid email, and consent are required.',
      },
      { status: 400 },
    );
  }

  const entry = {
    id: crypto.randomUUID(),
    firstName,
    lastName,
    email,
    phone,
    interest,
    message,
    consent: true,
    createdAt: new Date().toISOString(),
  };

  appendSubmission('contacts', entry);

  return NextResponse.json(
    {
      ok: true,
      id: entry.id,
      createdAt: entry.createdAt,
    },
    { status: 201 },
  );
}
