import { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { site } from '../data/site';

/**
 * Careers enquiry form (fields from the client document):
 * Name, Email, Phone, Position Applied For, Resume Upload, Message (+ privacy consent).
 *
 * NO BACKEND YET: on submit we validate everything, then open the applicant's email app
 * with a pre-filled message to the HR address and ask them to attach their resume.
 * TODO: when the API is ready, POST multipart/form-data to /api/careers instead
 * (see `submit` below) — the form and validation stay the same.
 */
const MAX_RESUME_MB = 2;
const RESUME_TYPES = ['pdf', 'doc', 'docx'];

export const careersSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(100, 'Name is too long'),
  email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email address')),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ''))
    .pipe(z.string().regex(/^\+?\d{10,15}$/, 'Enter a valid phone number (10–15 digits)')),
  position: z.string().trim().min(2, 'Which position are you applying for?').max(120, 'Too long'),
  resume: z
    .custom<FileList>((v) => typeof FileList !== 'undefined' && v instanceof FileList, 'Please attach your resume')
    .refine((files) => files.length === 1, 'Please attach your resume')
    .refine((files) => files.length === 0 || RESUME_TYPES.includes(files[0].name.split('.').pop()?.toLowerCase() ?? ''), 'Resume must be a PDF, DOC or DOCX file')
    .refine((files) => files.length === 0 || files[0].size <= MAX_RESUME_MB * 1024 * 1024, `Resume must be ${MAX_RESUME_MB} MB or smaller`),
  message: z.string().trim().max(2000, 'Please keep it under 2000 characters').optional().or(z.literal('')),
  consent: z.boolean().refine((v) => v === true, 'Please accept the privacy policy to continue'),
  website: z.string().max(200).optional(), // honeypot
});

export type CareersFormValues = z.input<typeof careersSchema>;
export type CareersPayload = z.output<typeof careersSchema>;

export const careersDefaults: Partial<CareersFormValues> = {
  fullName: '',
  email: '',
  phone: '',
  position: '',
  message: '',
  consent: false,
  website: '',
};

export const resumeRules = { maxMb: MAX_RESUME_MB, types: RESUME_TYPES };

function buildMailto(v: CareersPayload) {
  const subject = `Job application: ${v.position} — ${v.fullName}`;
  const body = [
    `Name: ${v.fullName}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone}`,
    `Position applied for: ${v.position}`,
    '',
    v.message ? `Message:\n${v.message}` : '',
    '',
    `Resume: ${v.resume[0]?.name ?? ''} (attached)`,
  ].join('\n');
  return `mailto:${site.careersEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function useCareersForm() {
  const form = useForm<CareersFormValues, unknown, CareersPayload>({
    resolver: zodResolver(careersSchema),
    defaultValues: careersDefaults as CareersFormValues,
    mode: 'onTouched',
    reValidateMode: 'onChange',
  });
  const [done, setDone] = useState<null | { fileName: string; mailto: string }>(null);

  const submit = form.handleSubmit((values) => {
    if (values.website) return; // bot
    const mailto = buildMailto(values);
    setDone({ fileName: values.resume[0]?.name ?? 'your resume', mailto });
    window.location.href = mailto;
  });

  const reset = useCallback(() => {
    setDone(null);
    form.reset(careersDefaults as CareersFormValues);
  }, [form]);

  return { form, register: form.register, errors: form.formState.errors, submit, done, reset };
}
