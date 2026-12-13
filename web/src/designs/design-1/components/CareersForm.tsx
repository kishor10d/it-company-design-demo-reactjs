import { CheckCircle2, FileText, Paperclip, Send } from 'lucide-react';
import { useCareersForm, resumeRules } from '@/shared/hooks/useCareersForm';
import { site } from '@/shared/data/site';
import { ConsentBox, Field, Honeypot, inputCls } from './fields';

/**
 * Careers form (frontend only — no API yet).
 * Submitting validates the fields and opens the applicant's email app addressed to HR.
 */
export function CareersForm() {
  const f = useCareersForm();
  const { register, errors } = f;
  const aria = (name: keyof typeof errors) => ({ 'aria-invalid': !!errors[name], 'aria-describedby': `${name}-error` });
  const resume = f.form.watch('resume');
  const fileName = resume && resume.length ? resume[0].name : '';

  if (f.done) {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-xl shadow-neutral-200/60 md:p-10">
        <CheckCircle2 size={52} className="mx-auto text-green-500" />
        <h3 className="mt-5 text-2xl font-extrabold text-d1-ink">Almost done!</h3>
        <p className="mx-auto mt-3 max-w-md">
          Your email app should now be open with your details filled in. Please <strong className="text-d1-ink">attach your resume ({f.done.fileName})</strong> and press send.
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm">
          Email app didn&apos;t open? Send your resume to{' '}
          <a href={`mailto:${site.careersEmail}`} className="font-semibold text-d1-brand">{site.careersEmail}</a>.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={f.done.mailto} className="rounded-lg bg-d1-brand px-6 py-3 font-semibold text-white hover:bg-d1-brand-dark">Open email again</a>
          <button onClick={f.reset} className="rounded-lg border border-neutral-300 px-6 py-3 font-semibold text-d1-ink hover:border-d1-brand">Start over</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={f.submit} noValidate className="relative rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl shadow-neutral-200/60 md:p-10">
      <div className="grid gap-x-5 gap-y-2 md:grid-cols-2">
        <Field id="fullName" label="Name" required error={errors.fullName?.message}>
          <input id="fullName" autoComplete="name" className={inputCls} placeholder="Your full name" {...aria('fullName')} {...register('fullName')} />
        </Field>
        <Field id="email" label="Email" required error={errors.email?.message}>
          <input id="email" type="email" autoComplete="email" className={inputCls} placeholder="you@example.com" {...aria('email')} {...register('email')} />
        </Field>
        <Field id="phone" label="Phone" required error={errors.phone?.message}>
          <input id="phone" type="tel" autoComplete="tel" className={inputCls} placeholder="+91 98765 43210" {...aria('phone')} {...register('phone')} />
        </Field>
        <Field id="position" label="Position applied for" required error={errors.position?.message}>
          <input id="position" className={inputCls} placeholder="e.g. React Developer" {...aria('position')} {...register('position')} />
        </Field>
        <Field id="resume" label="Resume" required error={errors.resume?.message as string | undefined} hint={`PDF, DOC or DOCX · max ${resumeRules.maxMb} MB`} className="md:col-span-2">
          <label
            htmlFor="resume"
            className={`flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed px-4 py-4 transition hover:border-d1-brand hover:bg-d1-tint ${errors.resume ? 'border-red-400' : 'border-neutral-300'}`}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-red-50 text-d1-brand">{fileName ? <FileText size={20} /> : <Paperclip size={20} />}</span>
            <span className="min-w-0 text-sm">
              <span className="block truncate font-semibold text-d1-ink">{fileName || 'Choose your resume file'}</span>
              <span className="text-neutral-500">{fileName ? 'Click to change' : 'Click to browse'}</span>
            </span>
          </label>
          <input id="resume" type="file" accept=".pdf,.doc,.docx" className="sr-only" {...aria('resume')} {...register('resume')} />
        </Field>
        <Field id="message" label="Message" error={errors.message?.message} className="md:col-span-2">
          <textarea id="message" rows={4} className={`${inputCls} resize-y`} placeholder="A brief introduction about yourself…" {...aria('message')} {...register('message')} />
        </Field>
        <div className="md:col-span-2">
          <ConsentBox error={errors.consent?.message} inputProps={register('consent')} />
        </div>
      </div>
      <Honeypot {...register('website')} />

      <button
        type="submit"
        className="d1-btn-shine inline-flex w-full items-center justify-center gap-2 rounded-lg bg-d1-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-red-600/25 transition hover:-translate-y-0.5 hover:bg-d1-brand-dark sm:w-auto"
      >
        <Send size={17} /> Submit application
      </button>
      <p className="mt-3 text-xs text-neutral-500">Submitting opens your email app addressed to {site.careersEmail} — remember to attach your resume.</p>
    </form>
  );
}
