import { z } from 'zod';

/**
 * Contact form contract — imported by BOTH the Next.js form (client-side validation)
 * and the Express API (server-side validation), so the rules can never drift apart.
 */

export const INDUSTRY_OPTIONS = [
  'Logistics & Transportation',
  'Manufacturing',
  'Healthcare',
  'Banking & Financial Services',
  'Education',
  'Retail & E-commerce',
  'Government & Public Sector',
  'Hospitality & Tourism',
  'Real Estate',
  'Professional Services',
  'Other',
] as const;

export const SERVICE_OPTIONS = [
  'Technology Advisory',
  'Product Engineering',
  'Experience Design (UI/UX)',
  'Web Platform Engineering',
  'Mobile App Engineering',
  'AI & Intelligent Automation',
  'Enterprise Software Engineering',
  'Cloud & DevOps Engineering',
  'Data Analytics & Insights',
  'Digital Growth & Marketing',
  'Quality Engineering',
  'Not sure yet',
] as const;

export const TIMELINE_OPTIONS = ['As soon as possible', 'Within 1–3 months', '3–6 months', 'Just exploring'] as const;

export const BUDGET_OPTIONS = ['Under ₹5 lakh', '₹5–15 lakh', '₹15–50 lakh', '₹50 lakh+', 'Not sure yet'] as const;

const MOBILE_REGEX = /^\+?\d{10,15}$/;

export const contactSchema = z.object({
  // Step 1 — About you
  fullName: z.string().trim().min(2, 'Please enter your full name').max(100, 'Name is too long'),
  company: z.string().trim().min(2, 'Please enter your company name').max(120, 'Company name is too long'),
  mobile: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ''))
    .pipe(z.string().regex(MOBILE_REGEX, 'Enter a valid mobile number (10–15 digits, optional +country code)')),
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid work email').max(160, 'Email is too long')),

  // Step 2 — Your industry
  industry: z.enum(INDUSTRY_OPTIONS, { error: 'Please choose your industry' }),

  // Step 3 — What you need
  services: z
    .array(z.enum(SERVICE_OPTIONS))
    .min(1, 'Pick at least one service')
    .max(SERVICE_OPTIONS.length),
  timeline: z.enum(TIMELINE_OPTIONS, { error: 'Please choose a timeline' }),
  budget: z.enum(BUDGET_OPTIONS, { error: 'Please choose a budget range' }),

  // Step 4 — The problem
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

/** Field groups for the 4-step form. Used to validate one step at a time. */
export const CONTACT_STEPS = [
  { id: 'about', title: 'About you', fields: ['fullName', 'company', 'mobile', 'email'] },
  { id: 'industry', title: 'Your industry', fields: ['industry'] },
  { id: 'needs', title: 'What you need', fields: ['services', 'timeline', 'budget'] },
  { id: 'problem', title: 'The problem', fields: ['message', 'consent'] },
] as const satisfies ReadonlyArray<{ id: string; title: string; fields: ReadonlyArray<keyof ContactFormValues> }>;

export const contactDefaultValues: ContactFormValues = {
  fullName: '',
  company: '',
  mobile: '',
  email: '',
  industry: undefined as unknown as ContactFormValues['industry'],
  services: [],
  timeline: undefined as unknown as ContactFormValues['timeline'],
  budget: undefined as unknown as ContactFormValues['budget'],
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
