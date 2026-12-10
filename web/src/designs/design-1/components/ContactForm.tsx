import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2 } from 'lucide-react';
import { BUDGET_OPTIONS, INDUSTRY_OPTIONS, SERVICE_OPTIONS, TIMELINE_OPTIONS } from '@rana/shared';
import { useContactForm } from '@/shared/hooks/useContactForm';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';

const inputCls =
  'w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-d1-ink outline-none transition placeholder:text-neutral-400 focus:border-d1-brand focus:ring-4 focus:ring-red-100 aria-[invalid=true]:border-red-400 aria-[invalid=true]:ring-red-100';

function FieldError({ msg }: { msg?: string }) {
  // fixed-height slot so the layout (and the Continue button) never jumps when errors appear/disappear
  return <p className="mt-1.5 min-h-4 text-xs font-medium text-red-600" aria-live="polite">{msg}</p>;
}

function Pill({ type, label, ...rest }: { type: 'radio' | 'checkbox'; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="cursor-pointer">
      <input type={type} className="peer sr-only" value={label} {...rest} />
      <span className="flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-d1-ink transition peer-checked:border-d1-brand peer-checked:bg-d1-tint peer-checked:text-d1-brand peer-focus-visible:ring-4 peer-focus-visible:ring-red-100 hover:border-d1-brand/60">
        {label}
      </span>
    </label>
  );
}

export function ContactForm() {
  const f = useContactForm();
  const { register, errors, step, steps } = f;

  if (f.status === 'success') {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center shadow-xl shadow-neutral-200/60">
        <CheckCircle2 size={56} className="mx-auto text-green-500" />
        <h3 className="mt-5 text-2xl font-extrabold text-d1-ink">Thank you — message received!</h3>
        <p className="mx-auto mt-3 max-w-md">{f.serverMessage} A confirmation has been sent to your email.</p>
        <button onClick={f.reset} className="mt-8 rounded-lg border border-neutral-300 px-6 py-3 font-semibold text-d1-ink hover:border-d1-brand">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={f.onPrimary} noValidate className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl shadow-neutral-200/60 md:p-10">
      {/* Progress */}
      <ol className="grid grid-cols-4 gap-2">
        {steps.map((s, i) => (
          <li key={s.id}>
            <button type="button" onClick={() => f.goTo(i)} className="w-full text-left">
              <div className={`h-1.5 rounded-full ${i <= step ? 'bg-d1-brand' : 'bg-neutral-200'}`} />
              <div className={`mt-2 hidden text-xs font-semibold sm:block ${i === step ? 'text-d1-brand' : i < step ? 'text-d1-ink' : 'text-neutral-400'}`}>
                {i < step ? <Check size={12} className="mr-1 inline" /> : `${i + 1}. `}{s.title}
              </div>
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-6 text-xs font-bold uppercase tracking-[.2em] text-d1-brand">Step {step + 1} of {f.totalSteps}</div>
      <h3 className="mt-1 text-2xl font-extrabold text-d1-ink">{steps[step].title}</h3>

      <div className="mt-6 min-h-[260px]">
        {step === 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-d1-ink">Full name *</label>
              <input id="fullName" autoComplete="name" className={inputCls} aria-invalid={!!errors.fullName} {...register('fullName')} placeholder="Rahul Mehta" />
              <FieldError msg={errors.fullName?.message} />
            </div>
            <div>
              <label htmlFor="company" className="mb-1.5 block text-sm font-semibold text-d1-ink">Company *</label>
              <input id="company" autoComplete="organization" className={inputCls} aria-invalid={!!errors.company} {...register('company')} placeholder="Acme Pvt Ltd" />
              <FieldError msg={errors.company?.message} />
            </div>
            <div>
              <label htmlFor="mobile" className="mb-1.5 block text-sm font-semibold text-d1-ink">Mobile number *</label>
              <input id="mobile" type="tel" autoComplete="tel" className={inputCls} aria-invalid={!!errors.mobile} {...register('mobile')} placeholder="+91 98765 43210" />
              <FieldError msg={errors.mobile?.message} />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-d1-ink">Work email *</label>
              <input id="email" type="email" autoComplete="email" className={inputCls} aria-invalid={!!errors.email} {...register('email')} placeholder="you@company.com" />
              <FieldError msg={errors.email?.message} />
            </div>
          </div>
        )}

        {step === 1 && (
          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-d1-ink">Which industry are you in? *</legend>
            <div className="flex flex-wrap gap-2.5">
              {INDUSTRY_OPTIONS.map((o) => <Pill key={o} type="radio" label={o} {...register('industry')} />)}
            </div>
            <FieldError msg={errors.industry?.message} />
          </fieldset>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-d1-ink">What do you need help with? * <span className="font-normal text-neutral-500">(pick one or more)</span></legend>
              <div className="flex flex-wrap gap-2.5">
                {SERVICE_OPTIONS.map((o) => <Pill key={o} type="checkbox" label={o} {...register('services')} />)}
              </div>
              <FieldError msg={errors.services?.message} />
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="timeline" className="mb-1.5 block text-sm font-semibold text-d1-ink">Timeline *</label>
                <select id="timeline" className={inputCls} aria-invalid={!!errors.timeline} defaultValue="" {...register('timeline')}>
                  <option value="" disabled>Select a timeline</option>
                  {TIMELINE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
                <FieldError msg={errors.timeline?.message} />
              </div>
              <div>
                <label htmlFor="budget" className="mb-1.5 block text-sm font-semibold text-d1-ink">Budget *</label>
                <select id="budget" className={inputCls} aria-invalid={!!errors.budget} defaultValue="" {...register('budget')}>
                  <option value="" disabled>Select a range</option>
                  {BUDGET_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
                <FieldError msg={errors.budget?.message} />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-d1-ink">Describe the problem you want to solve *</label>
              <textarea id="message" rows={6} className={inputCls} aria-invalid={!!errors.message} {...register('message')} placeholder="What is happening today, what should change, and any deadlines we should know about." />
              <FieldError msg={errors.message?.message} />
            </div>
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" className="mt-0.5 h-4 w-4 accent-d1-brand" {...register('consent')} />
              <span>I agree to the <Link to={link(BASE, '/privacy')} className="font-semibold text-d1-brand underline">privacy policy</Link> and to being contacted about this enquiry. *</span>
            </label>
            <FieldError msg={errors.consent?.message} />
            {/* honeypot */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
            </div>
          </div>
        )}
      </div>

      {f.status === 'error' && f.serverMessage && (
        <div role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{f.serverMessage}</div>
      )}

      <div className="mt-8 flex items-center justify-between border-t border-neutral-100 pt-6">
        {step > 0 ? (
          <button type="button" onClick={f.back} className="flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-d1-ink"><ArrowLeft size={16} /> Back</button>
        ) : <span />}
        <button
          type="submit"
          disabled={f.status === 'submitting'}
          className="inline-flex items-center gap-2 rounded-lg bg-d1-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-red-600/25 transition hover:bg-d1-brand-dark disabled:opacity-60"
        >
          {f.status === 'submitting' ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : f.isLastStep ? <>Send enquiry <ArrowRight size={16} /></> : <>Continue <ArrowRight size={16} /></>}
        </button>
      </div>
    </form>
  );
}
