import { SAANVI_CONTACT } from '@/types/site';
import { leadEmailHtml, type LeadView } from './leadEmailHtml';

/**
 * Emails a website lead to the sales inbox. With RESEND_API_KEY set it is sent
 * through Resend as a branded email; otherwise through FormSubmit, which only
 * offers its own plain table layout.
 */

export type LeadForm = 'contact' | 'project' | 'careers' | 'channel-partner' | 'newsletter';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://saanviproperties.com';

/** The page the visitor submitted from. Only a Referer on this site is trusted. */
function sourcePage(req: Request): URL {
  try {
    const url = new URL(req.headers.get('referer') || '');
    const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
    if ((url.protocol === 'http:' || url.protocol === 'https:') && url.host === host) return url;
  } catch {
    // no usable Referer: fall through to the home page
  }
  return new URL('/', SITE);
}

function pageName(path: string): string {
  const last = path.split('/').filter(Boolean).pop() || '';
  return last.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Subject, labelled rows for FormSubmit, and the parts of the branded email. */
export function leadEmail(form: LeadForm, entry: Record<string, unknown>, page: URL) {
  const text = (key: string) => String(entry[key] ?? '').trim();
  const name = [text('firstName'), text('lastName')].filter((part) => part && part !== '-').join(' ');
  const where = page.pathname === '/' ? 'Homepage' : `${pageName(page.pathname)} page`;

  const forms: Record<LeadForm, { title: string; subject: string; details: [string, string][] }> = {
    project: {
      title: 'Project enquiry (callback request)',
      subject: `Project enquiry: ${text('project')} - ${name}`,
      details: [['Project', text('project')]],
    },
    contact: {
      title: page.pathname === '/' ? 'Homepage enquiry' : 'Contact enquiry',
      subject: `${page.pathname === '/' ? 'Homepage' : 'Contact page'} enquiry - ${name}`,
      details: [['Interested in', text('interest')]],
    },
    careers: {
      title: 'Career application',
      subject: `Career application: ${text('role')} - ${name}`,
      details: [
        ['Role', text('role')],
        ['Experience (years)', text('experience')],
        ['Resume link', text('resumeLink')],
      ],
    },
    'channel-partner': {
      title: 'Channel partner registration',
      subject: `Channel partner: ${text('company')} - ${name}`,
      details: [
        ['Firm', text('company')],
        ['City', text('city')],
        ['RERA agent no.', text('reraNumber')],
      ],
    },
    newsletter: {
      title: 'Property alert signup',
      subject: `Property alert signup - ${text('email')}`,
      details: [],
    },
  };
  const { title, subject, details } = forms[form];

  const received = new Date(text('createdAt') || Date.now()).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const rows: [string, string][] = [
    ['Form', title],
    ['Submitted from', `${where} - ${page.origin}${page.pathname}`],
    ['Name', name],
    ['Phone', text('phone')],
    ['Email', text('email')],
    ...details,
    ['Message', form === 'newsletter' ? '' : text('message')],
    ['Received (IST)', received],
  ];
  const view: LeadView = {
    title,
    pageLabel: where,
    pageUrl: `${page.origin}${page.pathname}`,
    name,
    phone: text('phone'),
    email: text('email'),
    details,
    message: form === 'newsletter' ? '' : text('message'),
    received,
  };
  return { subject: `[Saanvi website] ${subject}`, rows: rows.filter(([, value]) => value), view };
}

async function sendWithResend(apiKey: string, to: string, subject: string, rows: [string, string][], view: LeadView) {
  const endpoint = process.env.RESEND_ENDPOINT || 'https://api.resend.com/emails';
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      // resend.dev only delivers to the Resend account's own address; set LEAD_FROM after verifying a domain.
      from: process.env.LEAD_FROM || 'Saanvi Website <onboarding@resend.dev>',
      to: [to],
      subject,
      html: leadEmailHtml(view),
      text: rows.map(([label, value]) => `${label}: ${value}`).join('\n'),
      ...(view.email ? { reply_to: view.email } : {}),
    }),
    signal: AbortSignal.timeout(15000),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.id) {
    throw new Error(`Resend failed (HTTP ${res.status}): ${data?.message || 'no message'}`);
  }
}

export async function sendLeadEmail(form: LeadForm, entry: Record<string, unknown>, req: Request): Promise<void> {
  const page = sourcePage(req);
  const { subject, rows, view } = leadEmail(form, entry, page);
  const to = process.env.LEAD_EMAIL || SAANVI_CONTACT.salesEmail;
  if (process.env.RESEND_API_KEY) {
    await sendWithResend(process.env.RESEND_API_KEY, to, subject, rows, view);
    return;
  }
  const endpoint = process.env.FORMSUBMIT_ENDPOINT || 'https://formsubmit.co/ajax';
  const replyTo = String(entry.email ?? '').trim();

  const res = await fetch(`${endpoint}/${encodeURIComponent(to)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      // FormSubmit only accepts requests that say which web page they come from.
      Origin: page.origin,
      Referer: `${page.origin}${page.pathname}`,
      'User-Agent': 'SaanviWebsite/1.0',
    },
    body: JSON.stringify({
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      ...(replyTo ? { _replyto: replyTo } : {}),
      ...Object.fromEntries(rows),
    }),
    signal: AbortSignal.timeout(15000),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || String(data?.success) !== 'true') {
    throw new Error(`FormSubmit failed (HTTP ${res.status}): ${data?.message || 'no message'}`);
  }
}
