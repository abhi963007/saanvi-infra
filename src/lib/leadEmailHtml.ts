/** Branded HTML for a lead email. Email apps need tables and inline styles. */

const NAVY = '#183860';
const GOLD = '#b38b45';

// The logo must be a public address: email apps cannot read files from the project.
const ASSETS = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'saanvi-infra.vercel.app'}`;

export interface LeadView {
  title: string;
  pageLabel: string;
  pageUrl: string;
  name: string;
  phone: string;
  email: string;
  details: [string, string][];
  message: string;
  received: string;
}

/** Visitor text goes into HTML, so every value is escaped. */
const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function row(label: string, html: string): string {
  return `<tr>
<td style="padding:12px 0;border-bottom:1px solid #ece7db;width:36%;vertical-align:baseline;font-size:12px;line-height:22px;letter-spacing:.04em;text-transform:uppercase;color:#8a7a55">${esc(label)}</td>
<td style="padding:12px 0 12px 12px;border-bottom:1px solid #ece7db;vertical-align:baseline;font-size:15px;line-height:22px;color:#1f2933;word-break:break-word">${html}</td>
</tr>`;
}

function button(href: string, label: string, background: string): string {
  return `<a href="${esc(href)}" style="display:block;padding:14px 12px;border-radius:999px;background:${background};color:#ffffff;font-size:14px;line-height:20px;font-weight:bold;text-align:center;text-decoration:none">${esc(label)}</a>`;
}

export function leadEmailHtml(view: LeadView): string {
  const tel = view.phone.replace(/[^\d+]/g, '');
  const rows = [
    view.name ? row('Name', esc(view.name)) : '',
    view.phone ? row('Phone', `<a href="tel:${tel}" style="color:${NAVY};font-weight:bold;text-decoration:none">${esc(view.phone)}</a>`) : '',
    view.email ? row('Email', `<a href="mailto:${esc(view.email)}" style="color:${NAVY}">${esc(view.email)}</a>`) : '',
    ...view.details.filter(([, value]) => value).map(([label, value]) => row(label, esc(value))),
  ].join('');

  const message = view.message
    ? `<p style="margin:22px 0 8px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#8a7a55">Message</p>
<div style="padding:14px 16px;background:#f7f4ec;border-left:3px solid ${GOLD};border-radius:6px;font-size:15px;line-height:1.55;color:#1f2933;white-space:pre-wrap;word-break:break-word">${esc(view.message)}</div>`
    : '';

  const buttons = [
    tel ? button(`tel:${tel}`, `Call ${view.phone}`, NAVY) : '',
    view.email ? button(`mailto:${view.email}`, 'Reply by email', GOLD) : '',
  ].filter(Boolean);
  const actions = buttons.length
    ? `<tr><td style="padding:22px 28px 24px">
<table role="presentation" class="actions" width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed"><tr>${buttons
        .map((html, i) => {
          const gap = buttons.length === 1 ? '0' : i === 0 ? '0 6px 0 0' : '0 0 0 6px';
          return `<td class="action" style="padding:${gap};vertical-align:top">${html}</td>`;
        })
        .join('')}</tr></table>
</td></tr>`
    : '';

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>@media only screen and (max-width:480px){.actions,.actions tbody,.actions tr,.action{display:block!important;width:100%!important}.action{padding:0!important}.action+.action{padding-top:10px!important}}</style></head>
<body style="margin:0;padding:0;background:#f1eee6;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1eee6"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td align="center" style="padding:24px 24px 20px;border-bottom:3px solid ${GOLD}">
<img src="${ASSETS}/images/saanvi/brand/saanvi-logo-color.png" width="220" alt="Saanvi Infra Properties" style="display:block;width:220px;max-width:70%;height:auto;border:0">
</td></tr>
<tr><td style="padding:22px 28px;background:${NAVY}">
<p style="margin:0 0 6px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#e3c583">New from your website</p>
<h1 style="margin:0 0 8px;font-size:22px;line-height:1.3;color:#ffffff">${esc(view.title)}</h1>
<p style="margin:0;font-size:13px;color:#cdd8e8">Submitted from <a href="${esc(view.pageUrl)}" style="color:#ffffff;font-weight:bold">${esc(view.pageLabel)}</a></p>
</td></tr>
<tr><td style="padding:14px 28px 6px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
${message}
</td></tr>
${actions}
<tr><td style="padding:16px 28px 22px;background:#f7f4ec;font-size:12px;line-height:1.6;color:#6b7280">
Received ${esc(view.received)} (IST)<br>
Saanvi Infra Properties &middot; Puppalguda, Gandipet Mandal, Ranga Reddy District, Telangana &ndash; 500089<br>
Sent automatically by the website enquiry form.
</td></tr>
</table>
</td></tr></table>
</body></html>`;
}
