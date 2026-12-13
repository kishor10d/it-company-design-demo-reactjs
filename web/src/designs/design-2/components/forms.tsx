import { CareersFormView, ContactFormView, type FormKit } from '@/shared/components/forms';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';

const input =
  'w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-d2-indigo focus:bg-white/[.06] focus:ring-4 focus:ring-d2-indigo/20 aria-[invalid=true]:border-rose-400/70';

/** Design 2 form styling (dark glass panels, indigo focus, gradient button). */
const kit: FormKit = {
  form: 'relative rounded-[28px] border border-white/10 bg-white/[.03] p-6 glow md:p-10',
  grid: 'grid gap-x-5 gap-y-2 md:grid-cols-2',
  wide: 'md:col-span-2',
  label: 'mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-300',
  required: 'text-d2-lilac',
  optional: 'normal-case tracking-normal text-slate-500',
  hint: 'mt-1.5 font-mono text-[11px] text-slate-500',
  error: 'mt-1.5 min-h-4 text-xs font-medium text-rose-400',
  input,
  select: `${input} [&>option]:bg-d2-panel`,
  selectIcon: 'text-slate-400',
  textarea: `${input} resize-y`,
  consent: 'flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[.03] p-4 text-sm text-slate-300',
  checkbox: 'mt-0.5 h-4 w-4 shrink-0 accent-[#7c6cff]',
  consentLink: 'font-semibold text-d2-lilac hover:underline',
  file: 'flex cursor-pointer items-center gap-3 rounded-xl border border-dashed px-4 py-4 transition hover:border-d2-indigo hover:bg-d2-indigo/10',
  fileIdle: 'border-white/20',
  fileError: 'border-rose-400/70',
  fileIcon: 'grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-d2-indigo/20 text-d2-lilac',
  fileName: 'block truncate font-semibold text-white',
  fileSub: 'font-mono text-[11px] text-slate-500',
  submit:
    'fx-btn-shine inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-d2-indigo to-d2-violet px-7 py-3.5 font-semibold text-white glow transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70 sm:w-auto',
  note: 'mt-3 font-mono text-[11px] text-slate-500',
  alert: 'mb-4 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200',
  alertLink: 'font-semibold underline',
  successPanel: 'rounded-[28px] border border-white/10 bg-white/[.03] p-8 text-center glow md:p-10',
  successIcon: 'mx-auto text-emerald-400',
  successTitle: 'mt-5 font-grotesk text-2xl font-bold text-white',
  successText: 'mx-auto mt-3 max-w-md',
  successStrong: 'text-white',
  successLink: 'font-semibold text-d2-lilac',
  primaryButton: 'rounded-full bg-gradient-to-r from-d2-indigo to-d2-violet px-6 py-3 font-semibold text-white hover:brightness-110',
  secondaryButton: 'rounded-full border border-white/15 px-6 py-3 font-semibold text-white hover:bg-white/5',
};

export function ContactForm() {
  return <ContactFormView kit={kit} privacyHref={link(BASE, '/privacy')} />;
}

export function CareersForm() {
  return <CareersFormView kit={kit} privacyHref={link(BASE, '/privacy')} />;
}
