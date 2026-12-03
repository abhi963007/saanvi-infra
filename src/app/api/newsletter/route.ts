import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { appendSubmission, EMAIL_RE, parseJsonBody } from '@/lib/submissionsStore';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const body = await parseJsonBody(req);
  const email = String(body.email || '').trim();

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'A valid email address is required.',
      },
      { status: 400 },
    );
  }

  const entry = {
    id: crypto.randomUUID(),
    email,
    createdAt: new Date().toISOString(),
  };

  appendSubmission('newsletter', entry);

  return NextResponse.json(
    {
      ok: true,
      id: entry.id,
      createdAt: entry.createdAt,
    },
    { status: 201 },
  );
}
