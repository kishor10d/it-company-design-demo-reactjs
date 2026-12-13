import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { SERVICE_OPTIONS } from '@rana/shared';
import { useContactForm } from '@/shared/hooks/useContactForm';
import { site } from '@/shared/data/site';
import type { FormKit } from './kit';
import { ConsentBox, Field, Honeypot, Select } from './parts';

/**
 * Business enquiry form — fields from the client document.
 * Posts to the existing /api/contact endpoint. Styling comes from `kit`.
 */
export function ContactFormView({ kit, privacyHref }: { kit: FormKit; privacyHref: string }) {
  const f = useContactForm();
  const { register, errors } = f;
  const aria = (name: keyof typeof errors) => ({ 'aria-invalid': !!errors[name], 'aria-describedby': `${String(name)}-error` });

  if (f.status === 'success') {
    return (
      <div className={kit.successPanel}>
        <CheckCircle2 size={56} className={kit.successIcon} />
        <h3 className={kit.successTitle}>Thank you — message received!</h3>
        <p className={kit.successText}>{f.serverMessage}</p>
        <button onClick={f.reset} className={`mt-8 ${kit.secondaryButton}`}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={f.submit} noValidate className={kit.form}>
      <div className={kit.grid}>
        <Field kit={kit} id="fullName" label="Full name" required error={errors.fullName?.message}>
          <input id="fullName" autoComplete="name" className={kit.input} placeholder="Your full name" {...aria('fullName')} {...register('fullName')} />
        </Field>
        <Field kit={kit} id="company" label="Company name" required error={errors.company?.message}>
          <input id="company" autoComplete="organization" className={kit.input} placeholder="Your company" {...aria('company')} {...register('company')} />
        </Field>
        <Field kit={kit} id="email" label="Email address" required error={errors.email?.message}>
          <input id="email" type="email" autoComplete="email" className={kit.input} placeholder="you@company.com" {...aria('email')} {...register('email')} />
        </Field>
        <Field kit={kit} id="mobile" label="Contact number" required error={errors.mobile?.message}>
          <input id="mobile" type="tel" autoComplete="tel" className={kit.input} placeholder="+91 98765 43210" {...aria('mobile')} {...register('mobile')} />
        </Field>
        <Field kit={kit} id="service" label="Service interested in" required error={errors.service?.message} wide>
          <Select kit={kit} id="service" defaultValue="" {...aria('service')} {...register('service')}>
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </Select>
        </Field>
        <Field kit={kit} id="message" label="Your message" required error={errors.message?.message} wide>
          <textarea id="message" rows={5} className={kit.textarea} placeholder="Tell us about your requirement…" {...aria('message')} {...register('message')} />
        </Field>
        <ConsentBox kit={kit} privacyHref={privacyHref} error={errors.consent?.message} inputProps={register('consent')} />
      </div>
      <Honeypot {...register('website')} />

      {f.status === 'error' && f.serverMessage && (
        <div role="alert" className={kit.alert}>
          {f.serverMessage} You can also email us at{' '}
          <a className={kit.alertLink} href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </div>
      )}

      <button type="submit" disabled={f.status === 'submitting'} className={kit.submit}>
        {f.status === 'submitting' ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send size={17} /> Send enquiry
          </>
        )}
      </button>
    </form>
  );
}
