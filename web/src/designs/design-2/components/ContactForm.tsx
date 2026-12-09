import { Link } from 'react-router';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { BUDGET_OPTIONS, INDUSTRY_OPTIONS, SERVICE_OPTIONS, TIMELINE_OPTIONS } from '@rana/shared';
import { useContactForm } from '@/shared/hooks/useContactForm';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';

const field =
  'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-d2-indigo focus:bg-white/[.07] aria-[invalid=true]:border-rose-400/70';

// fixed-height slot so the layout never jumps when errors appear/disappear
const Err = ({ msg }: { msg?: string }) => <p className="mt-1.5 min-h-4 font-mono text-[11px] text-rose-300" aria-live="polite">{msg}</p>;

function Opt({ type, label, ...rest }: { type: 'radio' | 'checkbox'; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="cursor-pointer">
      <input type={type} value={label} className="peer sr-only" {...rest} />
      <span className="block rounded-full border border-white/10 bg-white/[.03] px-4 py-2 text-sm text-slate-300 transition peer-checked:border-d2-indigo peer-checked:bg-d2-indigo/20 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-d2-indigo hover:border-white/25">
        {label}
      </span>
    </label>
  );
}

/** Dark-theme 4-step enquiry form. `compact` is used for the panel on the Home page. */
export function ContactForm({ compact = false }: { compact?: boolean }) {
  const f = useContactForm();
  const { register, errors, step, steps } = f;

  if (f.status === 'success') {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/[.03] p-8 text-center">
        <CheckCircle2 size={48} className="text-emerald-400" />
        <h3 className="mt-4 font-grotesk text-2xl font-bold text-white">Message received.</h3>
        <p className="mt-2 max-w-sm text-sm">{f.serverMessage}</p>
        <button onClick={f.reset} className="mt-6 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white hover:bg-white/5">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={f.onPrimary} noValidate className={compact ? '' : 'rounded-3xl border border-white/10 bg-white/[.03] p-6 md:p-8'}>
      <div className="flex items-center justify-between font-mono text-[11px] uppercase">
        <span className="text-d2-lilac">step {step + 1}/{f.totalSteps} — {steps[step].title}</span>
        <span className="flex gap-1">
          {steps.map((s, i) => (
            <button key={s.id} type="button" onClick={() => f.goTo(i)} aria-label={`Go to step ${i + 1}: ${s.title}`}
              className={`h-1.5 rounded-full transition-all ${i === step ? 'w-6 bg-gradient-to-r from-d2-indigo to-d2-violet' : i < step ? 'w-3 bg-d2-indigo' : 'w-3 bg-white/15'}`} />
          ))}
        </span>
      </div>

      <div className={`mt-5 ${compact ? 'min-h-[230px]' : 'min-h-[280px]'}`}>
        {step === 0 && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {([
              ['fullName', 'Full name', 'text', 'name'],
              ['company', 'Company', 'text', 'organization'],
              ['email', 'Work email', 'email', 'email'],
              ['mobile', 'Mobile', 'tel', 'tel'],
            ] as const).map(([name, label, type, ac]) => (
              <div key={name}>
                <label htmlFor={`d2-${name}`} className="sr-only">{label}</label>
                <input id={`d2-${name}`} type={type} autoComplete={ac} placeholder={`${label} *`} className={field} aria-invalid={!!errors[name]} {...register(name)} />
                <Err msg={errors[name]?.message} />
              </div>
            ))}
          </div>
        )}
        {step === 1 && (
          <fieldset>
            <legend className="mb-3 text-sm text-white">Your industry *</legend>
            <div className="flex flex-wrap gap-2">{INDUSTRY_OPTIONS.map((o) => <Opt key={o} type="radio" label={o} {...register('industry')} />)}</div>
            <Err msg={errors.industry?.message} />
          </fieldset>
        )}
        {step === 2 && (
          <div className="space-y-5">
            <fieldset>
              <legend className="mb-3 text-sm text-white">What do you need? * <span className="text-slate-500">(one or more)</span></legend>
              <div className="flex flex-wrap gap-2">{SERVICE_OPTIONS.map((o) => <Opt key={o} type="checkbox" label={o} {...register('services')} />)}</div>
              <Err msg={errors.services?.message} />
            </fieldset>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="d2-timeline" className="sr-only">Timeline</label>
                <select id="d2-timeline" defaultValue="" className={`${field} [&>option]:bg-d2-panel`} aria-invalid={!!errors.timeline} {...register('timeline')}>
                  <option value="" disabled>Timeline *</option>
                  {TIMELINE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
                <Err msg={errors.timeline?.message} />
              </div>
              <div>
                <label htmlFor="d2-budget" className="sr-only">Budget</label>
                <select id="d2-budget" defaultValue="" className={`${field} [&>option]:bg-d2-panel`} aria-invalid={!!errors.budget} {...register('budget')}>
                  <option value="" disabled>Budget *</option>
                  {BUDGET_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
                <Err msg={errors.budget?.message} />
              </div>
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="space-y-3">
            <label htmlFor="d2-message" className="sr-only">The problem</label>
            <textarea id="d2-message" rows={compact ? 5 : 7} placeholder="What problem are you solving? *" className={field} aria-invalid={!!errors.message} {...register('message')} />
            <Err msg={errors.message?.message} />
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#5B6CFF]" {...register('consent')} />
              <span>I agree to the <Link to={link(BASE, '/privacy')} className="text-white underline">privacy policy</Link>. *</span>
            </label>
            <Err msg={errors.consent?.message} />
            <div className="hp-field" aria-hidden="true"><label htmlFor="d2-website">Leave empty</label><input id="d2-website" tabIndex={-1} autoComplete="off" {...register('website')} /></div>
          </div>
        )}
      </div>

      {f.status === 'error' && f.serverMessage && <div role="alert" className="mt-3 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{f.serverMessage}</div>}

      <div className="mt-5 flex items-center gap-3">
        {step > 0 && (
          <button type="button" onClick={f.back} className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 text-white hover:bg-white/5" aria-label="Back"><ArrowLeft size={18} /></button>
        )}
        <button type="submit" disabled={f.status === 'submitting'} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white py-3.5 font-semibold text-d2-bg transition hover:bg-slate-200 disabled:opacity-60">
          {f.status === 'submitting' ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : f.isLastStep ? <>Send enquiry <ArrowUpRight size={17} /></> : <>Continue <ArrowUpRight size={17} /></>}
        </button>
      </div>
    </form>
  );
}
