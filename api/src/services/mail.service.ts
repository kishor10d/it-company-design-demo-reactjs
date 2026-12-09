import nodemailer, { type Transporter } from 'nodemailer';
import type { ContactPayload } from '@rana/shared';
import { env, mailConfigured } from '../config/env.js';
import { autoReplyEmail, enquiryEmail } from '../templates/contact-email.js';

let transporter: Transporter | null = null;

export function getTransporter(): Transporter {
  if (!mailConfigured) throw new MailNotConfiguredError();
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_SECURE,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
      // fail fast instead of leaving the visitor waiting on a dead SMTP server
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
  }
  return transporter;
}

/** Thrown when a mail is requested but SMTP settings are missing from .env */
export class MailNotConfiguredError extends Error {
  constructor() {
    super('Email service is not configured (SMTP_* / MAIL_FROM / CONTACT_TO missing in .env)');
    this.name = 'MailNotConfiguredError';
  }
}

type Meta = { ip?: string; userAgent?: string; page?: string };

export async function sendContactEmails(data: ContactPayload, meta: Meta) {
  if (!mailConfigured) throw new MailNotConfiguredError();
  const mail = enquiryEmail(data, { ...meta, submittedAt: new Date() });

  // 1) Enquiry to the business (must succeed)
  await getTransporter().sendMail({
    from: env.MAIL_FROM!,
    to: env.CONTACT_TO,
    replyTo: { name: data.fullName, address: data.email },
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
  });

  // 2) Auto-reply to the visitor (best effort — never fail the request because of it)
  if (env.AUTO_REPLY_ENABLED) {
    const reply = autoReplyEmail(data, env.COMPANY_NAME);
    try {
      await getTransporter().sendMail({
        from: env.MAIL_FROM!,
        to: { name: data.fullName, address: data.email },
        replyTo: env.CONTACT_TO[0],
        subject: reply.subject,
        html: reply.html,
        text: reply.text,
      });
    } catch (err) {
      console.warn('Auto-reply failed (enquiry was still delivered):', (err as Error).message);
    }
  }
}
