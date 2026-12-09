import type { Request, Response, NextFunction } from 'express';
import { contactSchema, flattenContactErrors, type ContactApiResponse } from '@rana/shared';
import { MailNotConfiguredError, sendContactEmails } from '../services/mail.service.js';

export async function submitContact(
  req: Request,
  res: Response<ContactApiResponse>,
  next: NextFunction,
) {
  try {
    const body: unknown = req.body ?? {};

    // Honeypot: bots fill hidden fields. Pretend success, send nothing.
    if (typeof body === 'object' && body && 'website' in body && String((body as { website?: unknown }).website ?? '').trim()) {
      return res.status(200).json({ ok: true, message: 'Thanks! We will be in touch shortly.' });
    }

    // Server-side validation — never trust the browser
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return res.status(400).json({
        ok: false,
        message: 'Please correct the highlighted fields.',
        errors: flattenContactErrors(result.error),
      });
    }

    await sendContactEmails(result.data, {
      ip: req.ip,
      userAgent: req.get('user-agent') ?? undefined,
      page: req.get('referer') ?? undefined,
    });

    return res.status(200).json({
      ok: true,
      message: 'Thanks! Your enquiry has been sent. We will get back to you within one business day.',
    });
  } catch (err) {
    if (err instanceof MailNotConfiguredError) {
      console.warn(`Contact form received but not sent: ${err.message}`);
      return res.status(503).json({
        ok: false,
        message: 'Our enquiry form is temporarily unavailable. Please email or call us directly.',
      });
    }
    next(err);
  }
}
