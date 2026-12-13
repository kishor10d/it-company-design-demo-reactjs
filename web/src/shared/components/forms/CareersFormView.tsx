import { CheckCircle2, FileText, Paperclip, Send } from 'lucide-react';
import { resumeRules, useCareersForm } from '@/shared/hooks/useCareersForm';
import { site } from '@/shared/data/site';
import type { FormKit } from './kit';
import { ConsentBox, Field, Honeypot } from './parts';

/**
 * Careers form (frontend only — no API yet). Submitting validates the fields and
 * opens the applicant's email app addressed to HR. Styling comes from `kit`.
 */
export function CareersFormView({ kit, privacyHref }: { kit: FormKit; privacyHref: string }) {
  const f = useCareersForm();
  const { register, errors } = f;
  const aria = (name: keyof typeof errors) => ({ 'aria-invalid': !!errors[name], 'aria-describedby': `${String(name)}-error` });
  const resume = f.form.watch('resume');
  const fileName = resume && resume.length ? resume[0].name : '';

  if (f.done) {
    return (
      <div className={kit.successPanel}>
        <CheckCircle2 size={52} className={kit.successIcon} />
        <h3 className={kit.successTitle}>Almost done!</h3>
        <p className={kit.successText}>
          Your email app should now be open with your details filled in. Please{' '}
          <strong className={kit.successStrong}>attach your resume ({f.done.fileName})</strong> and press send.
        </p>
        <p className={`${kit.successText} text-sm`}>
          Email app didn&apos;t open? Send your resume to{' '}
          <a href={`mailto:${site.careersEmail}`} className={kit.successLink}>
            {site.careersEmail}
          </a>
          .
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={f.done.mailto} className={kit.primaryButton}>
            Open email again
          </a>
          <button onClick={f.reset} className={kit.secondaryButton}>
            Start over
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={f.submit} noValidate className={kit.form}>
      <div className={kit.grid}>
        <Field kit={kit} id="fullName" label="Name" required error={errors.fullName?.message}>
          <input id="fullName" autoComplete="name" className={kit.input} placeholder="Your full name" {...aria('fullName')} {...register('fullName')} />
        </Field>
        <Field kit={kit} id="email" label="Email" required error={errors.email?.message}>
          <input id="email" type="email" autoComplete="email" className={kit.input} placeholder="you@example.com" {...aria('email')} {...register('email')} />
        </Field>
        <Field kit={kit} id="phone" label="Phone" required error={errors.phone?.message}>
          <input id="phone" type="tel" autoComplete="tel" className={kit.input} placeholder="+91 98765 43210" {...aria('phone')} {...register('phone')} />
        </Field>
        <Field kit={kit} id="position" label="Position applied for" required error={errors.position?.message}>
          <input id="position" className={kit.input} placeholder="e.g. React Developer" {...aria('position')} {...register('position')} />
        </Field>
        <Field
          kit={kit}
          id="resume"
          label="Resume"
          required
          error={errors.resume?.message as string | undefined}
          hint={`PDF, DOC or DOCX · max ${resumeRules.maxMb} MB`}
          wide
        >
          <label htmlFor="resume" className={`${kit.file} ${errors.resume ? kit.fileError : kit.fileIdle}`}>
            <span className={kit.fileIcon}>{fileName ? <FileText size={20} /> : <Paperclip size={20} />}</span>
            <span className="min-w-0 text-sm">
              <span className={kit.fileName}>{fileName || 'Choose your resume file'}</span>
              <span className={kit.fileSub}>{fileName ? 'Click to change' : 'Click to browse'}</span>
            </span>
          </label>
          <input id="resume" type="file" accept=".pdf,.doc,.docx" className="sr-only" {...aria('resume')} {...register('resume')} />
        </Field>
        <Field kit={kit} id="message" label="Message" error={errors.message?.message} wide>
          <textarea id="message" rows={4} className={kit.textarea} placeholder="A brief introduction about yourself…" {...aria('message')} {...register('message')} />
        </Field>
        <ConsentBox kit={kit} privacyHref={privacyHref} error={errors.consent?.message} inputProps={register('consent')} />
      </div>
      <Honeypot {...register('website')} />

      <button type="submit" className={kit.submit}>
        <Send size={17} /> Submit application
      </button>
      <p className={kit.note}>Submitting opens your email app addressed to {site.careersEmail} — remember to attach your resume.</p>
    </form>
  );
}
