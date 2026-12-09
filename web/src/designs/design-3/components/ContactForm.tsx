import { Link } from 'react-router';
import { BUDGET_OPTIONS, INDUSTRY_OPTIONS, SERVICE_OPTIONS, TIMELINE_OPTIONS } from '@rana/shared';
import { useContactForm } from '@/shared/hooks/useContactForm';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';

const line =
  'w-full border-0 border-b-2 border-d3-ink/25 bg-transparent px-0 py-3 font-fraunces text-2xl outline-none transition placeholder:text-d3-ink/30 focus:border-d3-rust md:text-3xl aria-[invalid=true]:border-d3-rust';

// fixed-height slot so the layout never jumps when errors appear/disappear
const Err = ({ msg }: { msg?: string }) => <p className="mt-2 min-h-5 text-sm text-d3-rust" aria-live="polite">{msg ? `↳ ${msg}` : ''}</p>;

function Choice({ type, label, ...rest }: { type: 'radio' | 'checkbox'; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="cursor-pointer">
      <input type={type} value={label} className="peer sr-only" {...rest} />
      <span className="block rounded-full border border-d3-ink/30 px-5 py-2.5 transition peer-checked:border-d3-ink peer-checked:bg-d3-ink peer-checked:text-d3-cream peer-focus-visible:ring-2 peer-focus-visible:ring-d3-rust hover:border-d3-ink">
        {label}
      </span>
    </label>
  );
}

/** Editorial "conversation" style 4-step form — one big question per step. */
export function ContactForm() {
  const f = useContactForm();
  const { register, errors, step, steps } = f;

  if (f.status === 'success') {
    return (
      <div className="border-t-2 border-d3-ink py-16">
        <div className="font-fraunces text-6xl italic text-d3-rust md:text-8xl">Thank you.</div>
        <p className="mt-6 max-w-xl text-lg">{f.serverMessage}</p>
        <button onClick={f.reset} className="mt-10 rounded-full border border-d3-ink px-7 py-4 hover:bg-d3-ink hover:text-d3-cream">Start another enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={f.onPrimary} noValidate className="border-t-2 border-d3-ink">
      {/* step index */}
      <ol className="flex flex-wrap gap-x-8 gap-y-2 py-5 text-sm">
        {steps.map((s, i) => (
          <li key={s.id}>
            <button type="button" onClick={() => f.goTo(i)} className={`${i === step ? 'text-d3-ink' : 'text-d3-ink/40 hover:text-d3-ink'}`}>
              <span className="font-fraunces italic text-d3-rust">{['i', 'ii', 'iii', 'iv'][i]}.</span> {s.title}
            </button>
          </li>
        ))}
      </ol>

      <div className="min-h-[340px] border-t border-d3-ink/15 py-10">
        {step === 0 && (
          <div className="space-y-8">
            <p className="font-fraunces text-3xl leading-snug md:text-5xl">First, who are we talking to?</p>
            <div className="grid gap-8 md:grid-cols-2">
              {([
                ['fullName', 'Your full name', 'text', 'name'],
                ['company', 'Company', 'text', 'organization'],
                ['email', 'Work email', 'email', 'email'],
                ['mobile', 'Mobile number', 'tel', 'tel'],
              ] as const).map(([name, label, type, ac]) => (
                <div key={name}>
                  <label htmlFor={`d3-${name}`} className="text-xs uppercase tracking-[.2em]">{label} *</label>
                  <input id={`d3-${name}`} type={type} autoComplete={ac} className={line} aria-invalid={!!errors[name]} {...register(name)} />
                  <Err msg={errors[name]?.message} />
                </div>
              ))}
            </div>
          </div>
        )}
        {step === 1 && (
          <fieldset>
            <legend className="font-fraunces text-3xl leading-snug md:text-5xl">Which world do you work in?</legend>
            <div className="mt-8 flex flex-wrap gap-3">{INDUSTRY_OPTIONS.map((o) => <Choice key={o} type="radio" label={o} {...register('industry')} />)}</div>
            <Err msg={errors.industry?.message} />
          </fieldset>
        )}
        {step === 2 && (
          <div className="space-y-10">
            <fieldset>
              <legend className="font-fraunces text-3xl leading-snug md:text-5xl">What can we help with? <em className="text-d3-rust">Pick any.</em></legend>
              <div className="mt-8 flex flex-wrap gap-3">{SERVICE_OPTIONS.map((o) => <Choice key={o} type="checkbox" label={o} {...register('services')} />)}</div>
              <Err msg={errors.services?.message} />
            </fieldset>
            <div className="grid gap-10 md:grid-cols-2">
              <fieldset>
                <legend className="text-xs uppercase tracking-[.2em]">Timeline *</legend>
                <div className="mt-4 flex flex-wrap gap-2">{TIMELINE_OPTIONS.map((o) => <Choice key={o} type="radio" label={o} {...register('timeline')} />)}</div>
                <Err msg={errors.timeline?.message} />
              </fieldset>
              <fieldset>
                <legend className="text-xs uppercase tracking-[.2em]">Budget *</legend>
                <div className="mt-4 flex flex-wrap gap-2">{BUDGET_OPTIONS.map((o) => <Choice key={o} type="radio" label={o} {...register('budget')} />)}</div>
                <Err msg={errors.budget?.message} />
              </fieldset>
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="space-y-6">
            <label htmlFor="d3-message" className="block font-fraunces text-3xl leading-snug md:text-5xl">Tell us about the problem.</label>
            <textarea id="d3-message" rows={5} className={`${line} resize-none text-xl md:text-2xl`} placeholder="What's happening today, and what should change?" aria-invalid={!!errors.message} {...register('message')} />
            <Err msg={errors.message?.message} />
            <label className="flex items-start gap-3">
              <input type="checkbox" className="mt-1 h-4 w-4 accent-[#D9542B]" {...register('consent')} />
              <span>I agree to the <Link to={link(BASE, '/privacy')} className="underline decoration-d3-rust underline-offset-4">privacy policy</Link> and to being contacted. *</span>
            </label>
            <Err msg={errors.consent?.message} />
            <div className="hp-field" aria-hidden="true"><label htmlFor="d3-website">Leave empty</label><input id="d3-website" tabIndex={-1} autoComplete="off" {...register('website')} /></div>
          </div>
        )}
      </div>

      {f.status === 'error' && f.serverMessage && <div role="alert" className="mb-6 border-l-4 border-d3-rust bg-d3-sand px-5 py-4">{f.serverMessage}</div>}

      <div className="flex items-center justify-between border-t border-d3-ink/15 pt-6">
        {step > 0 ? <button type="button" onClick={f.back} className="underline decoration-d3-ink/30 underline-offset-4 hover:decoration-d3-rust">← Previous</button> : <span className="text-sm opacity-60">Step {step + 1} of {f.totalSteps}</span>}
        <button type="submit" disabled={f.status === 'submitting'} className="rounded-full bg-d3-ink px-8 py-4 text-d3-cream transition hover:bg-d3-rust disabled:opacity-60">
          {f.status === 'submitting' ? 'Sending…' : f.isLastStep ? 'Send it over →' : 'Next →'}
        </button>
      </div>
    </form>
  );
}
