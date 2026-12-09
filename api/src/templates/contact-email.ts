import type { ContactPayload } from '@rana/shared';

/** Escape user input before placing it in HTML email bodies. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const nl2br = (v: string) => escapeHtml(v).replace(/\r?\n/g, '<br>');

type Meta = { submittedAt: Date; ip?: string; userAgent?: string; page?: string };

function rows(data: ContactPayload): Array<[string, string]> {
  return [
    ['Full name', data.fullName],
    ['Company', data.company],
    ['Work email', data.email],
    ['Mobile', data.mobile],
    ['Industry', data.industry],
    ['Services', data.services.join(', ')],
    ['Timeline', data.timeline],
    ['Budget', data.budget],
  ];
}

/** Email the business receives. */
export function enquiryEmail(data: ContactPayload, meta: Meta) {
  const when = meta.submittedAt.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const subject = `New enquiry: ${data.fullName} (${data.company}) — ${data.services[0]}${
    data.services.length > 1 ? ` +${data.services.length - 1}` : ''
  }`;

  const tableRows = rows(data)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;background:#f6f8fb;font-weight:600;width:160px;border-bottom:1px solid #e6eaf0">${k}</td>` +
        `<td style="padding:10px 14px;border-bottom:1px solid #e6eaf0">${escapeHtml(v)}</td></tr>`,
    )
    .join('');

  const html = `<!doctype html><html><body style="margin:0;background:#f1f4f8;font-family:Arial,Helvetica,sans-serif;color:#1f2937">
  <div style="max-width:640px;margin:24px auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e6eaf0">
    <div style="background:#0B1F44;color:#fff;padding:20px 24px"><div style="font-size:12px;letter-spacing:.12em;opacity:.7">WEBSITE ENQUIRY</div>
      <div style="font-size:20px;font-weight:700;margin-top:4px">${escapeHtml(data.fullName)} · ${escapeHtml(data.company)}</div></div>
    <table style="width:100%;border-collapse:collapse;font-size:14px">${tableRows}</table>
    <div style="padding:18px 24px"><div style="font-weight:600;margin-bottom:8px">The problem</div>
      <div style="line-height:1.6;background:#f6f8fb;border-radius:8px;padding:14px">${nl2br(data.message)}</div></div>
    <div style="padding:14px 24px;font-size:12px;color:#6b7280;border-top:1px solid #e6eaf0">
      Submitted ${escapeHtml(when)} IST${meta.page ? ` · from ${escapeHtml(meta.page)}` : ''}${meta.ip ? ` · IP ${escapeHtml(meta.ip)}` : ''}<br>
      Reply to this email to answer ${escapeHtml(data.fullName)} directly.</div>
  </div></body></html>`;

  const text = [
    `New website enquiry — ${when} IST`,
    '',
    ...rows(data).map(([k, v]) => `${k}: ${v}`),
    '',
    'The problem:',
    data.message,
    '',
    meta.page ? `Page: ${meta.page}` : '',
    meta.ip ? `IP: ${meta.ip}` : '',
  ]
    .filter((l) => l !== undefined)
    .join('\n');

  return { subject, html, text };
}

/** Confirmation the visitor receives (auto-reply). */
export function autoReplyEmail(data: ContactPayload, companyName: string) {
  const first = data.fullName.split(/\s+/)[0] ?? data.fullName;
  const subject = `Thanks ${first} — we've received your enquiry`;
  const html = `<!doctype html><html><body style="margin:0;background:#f1f4f8;font-family:Arial,Helvetica,sans-serif;color:#1f2937">
  <div style="max-width:560px;margin:24px auto;background:#fff;border-radius:12px;padding:28px;border:1px solid #e6eaf0;line-height:1.6">
    <p>Hi ${escapeHtml(first)},</p>
    <p>Thank you for reaching out to <strong>${escapeHtml(companyName)}</strong>. We've received your enquiry about
      <strong>${escapeHtml(data.services.join(', '))}</strong> and a specialist will get back to you within one business day.</p>
    <p style="margin:20px 0 6px;font-weight:600">What you told us</p>
    <div style="background:#f6f8fb;border-radius:8px;padding:14px;font-size:14px">${nl2br(data.message)}</div>
    <p style="margin-top:20px">If anything is urgent, simply reply to this email.</p>
    <p>Regards,<br>Team ${escapeHtml(companyName)}</p>
  </div></body></html>`;
  const text = `Hi ${first},\n\nThank you for reaching out to ${companyName}. We've received your enquiry about ${data.services.join(
    ', ',
  )} and a specialist will get back to you within one business day.\n\nWhat you told us:\n${data.message}\n\nIf anything is urgent, simply reply to this email.\n\nRegards,\nTeam ${companyName}`;
  return { subject, html, text };
}
