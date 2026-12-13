import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { SERVICE_OPTIONS } from '@rana/shared';
import { useContactForm } from '@/shared/hooks/useContactForm';
import { site } from '@/shared/data/site';
import { ConsentBox, Field, Honeypot, inputCls } from './fields';

/** Business enquiry form — fields from the client document. Posts to the existing /api/contact endpoint. */
export function ContactForm() {
  const f = useContactForm();
  const { register, errors } = f;
  const aria = (name: keyof typeof errors) => ({ 'aria-invalid': !!errors[name], 'aria-describedby': `${name}-error` });

  if (f.status === 'success') {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center shadow-xl shadow-neutral-200/60">
        <CheckCircle2 size={56} className="mx-auto text-green-500" />
        <h3 className="mt-5 text-2xl font-extrabold text-d1-ink">Thank you — message received!</h3>
        <p className="mx-auto mt-3 max-w-md">{f.serverMessage}</p>
        <button onClick={f.reset} className="mt-8 rounded-lg border border-neutral-300 px-6 py-3 font-semibold text-d1-ink hover:border-d1-brand">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={f.submit} noValidate className="relative rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl shadow-neutral-200/60 md:p-10">
      <div className="grid gap-x-5 gap-y-2 md:grid-cols-2">
        <Field id="fullName" label="Full name" required error={errors.fullName?.message}>
          <input id="fullName" autoComplete="name" className={inputCls} placeholder="Your full name" {...aria('fullName')} {...register('fullName')} />
        </Field>
        <Field id="company" label="Company name" required error={errors.company?.message}>
          <input id="company" autoComplete="organization" className={inputCls} placeholder="Your company" {...aria('company')} {...register('company')} />
        </Field>
        <Field id="email" label="Email address" required error={errors.email?.message}>
          <input id="email" type="email" autoComplete="email" className={inputCls} placeholder="you@company.com" {...aria('email')} {...register('email')} />
        </Field>
        <Field id="mobile" label="Contact number" required error={errors.mobile?.message}>
          <input id="mobile" type="tel" autoComplete="tel" className={inputCls} placeholder="+91 98765 43210" {...aria('mobile')} {...register('mobile')} />
        </Field>
        <Field id="service" label="Service interested in" required error={errors.service?.message} className="md:col-span-2">
          <select id="service" defaultValue="" className={`${inputCls} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%23777%22 stroke-width=%222%22><path d=%22M4 6l4 4 4-4%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10`} {...aria('service')} {...register('service')}>
            <option value="" disabled>Select a service</option>
            {SERVICE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </Field>
        <Field id="message" label="Your message" required error={errors.message?.message} className="md:col-span-2">
          <textarea id="message" rows={5} className={`${inputCls} resize-y`} placeholder="Tell us about your requirement…" {...aria('message')} {...register('message')} />
        </Field>
        <div className="md:col-span-2">
          <ConsentBox error={errors.consent?.message} inputProps={register('consent')} />
        </div>
      </div>
      <Honeypot {...register('website')} />

      {f.status === 'error' && f.serverMessage && (
        <div role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {f.serverMessage} You can also email us at <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a>.
        </div>
      )}

      <button
        type="submit"
        disabled={f.status === 'submitting'}
        className="d1-btn-shine inline-flex w-full items-center justify-center gap-2 rounded-lg bg-d1-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-red-600/25 transition hover:-translate-y-0.5 hover:bg-d1-brand-dark disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {f.status === 'submitting' ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : <><Send size={17} /> Send enquiry</>}
      </button>
    </form>
  );
}
