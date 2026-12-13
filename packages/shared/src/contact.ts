import { z } from 'zod';

/**
 * Business enquiry form contract — imported by BOTH the website form (client-side
 * validation) and the Express API (server-side validation), so the rules never drift.
 * Fields follow the client document: Full Name, Company Name, Email Address,
 * Contact Number, Service Interested In, Your Message (+ privacy consent, + honeypot).
 */

/** Keep in sync with web/src/shared/data/services.ts (names). */
export const SERVICE_OPTIONS = [
  'IT Consulting & Technology Solutions',
  'Website Development',
  'Software Development',
  'Digital Transformation',
  'IT Support & Maintenance',
  'Customized Business Solutions',
  'Other',
] as const;

const MOBILE_REGEX = /^\+?\d{10,15}$/;

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(100, 'Name is too long'),
  company: z.string().trim().min(2, 'Please enter your company name').max(120, 'Company name is too long'),
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email address').max(160, 'Email is too long')),
  mobile: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ''))
    .pipe(z.string().regex(MOBILE_REGEX, 'Enter a valid contact number (10–15 digits, optional +country code)')),
  service: z.enum(SERVICE_OPTIONS, { error: 'Please choose a service' }),
  message: z
    .string()
    .trim()
    .min(20, 'Tell us a little more (at least 20 characters)')
    .max(2000, 'Please keep it under 2000 characters'),
  consent: z.boolean().refine((v) => v === true, 'Please accept the privacy policy to continue'),
  // Honeypot — real users never see or fill this field
  website: z.string().max(200).optional(),
});

/** What the form holds while the user is typing (before transforms). */
export type ContactFormValues = z.input<typeof contactSchema>;
/** What the API works with after validation + transforms. */
export type ContactPayload = z.output<typeof contactSchema>;

export const contactDefaultValues: ContactFormValues = {
  fullName: '',
  company: '',
  email: '',
  mobile: '',
  service: undefined as unknown as ContactFormValues['service'],
  message: '',
  consent: false,
  website: '',
};

/** API response contract */
export type ApiFieldErrors = Partial<Record<keyof ContactFormValues, string>>;
export type ContactApiResponse =
  | { ok: true; message: string }
  | { ok: false; message: string; errors?: ApiFieldErrors };

/** Turn a ZodError into { field: firstMessage } */
export function flattenContactErrors(error: z.ZodError): ApiFieldErrors {
  const out: ApiFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof ContactFormValues | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
