import { CareersFormView, ContactFormView, type FormKit } from '@/shared/components/forms';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';

const input =
  'w-full rounded-none border-0 border-b border-d3-ink/30 bg-transparent px-0 py-3 text-lg text-d3-ink outline-none transition placeholder:text-d3-ink/35 focus:border-d3-rust focus:ring-0 aria-[invalid=true]:border-red-700';

/** Design 3 form styling (editorial: underlined fields, serif headings, ink pill button). */
const kit: FormKit = {
  form: 'relative border-t border-d3-ink pt-8',
  grid: 'grid gap-x-10 gap-y-4 md:grid-cols-2',
  wide: 'md:col-span-2',
  label: 'block text-xs uppercase tracking-[.2em] text-d3-ink/70',
  required: 'text-d3-rust',
  optional: 'normal-case tracking-normal opacity-60',
  hint: 'mt-1.5 text-xs opacity-60',
  error: 'mt-1.5 min-h-4 text-xs font-medium text-red-700',
  input,
  select: `${input} cursor-pointer [&>option]:bg-d3-cream`,
  selectIcon: 'text-d3-ink/60',
  textarea: `${input} resize-y`,
  consent: 'flex cursor-pointer items-start gap-3 border border-d3-ink/15 bg-d3-sand/60 p-4 text-sm',
  checkbox: 'mt-0.5 h-4 w-4 shrink-0 accent-[#d9542b]',
  consentLink: 'fx-underline font-semibold text-d3-rust',
  file: 'flex cursor-pointer items-center gap-4 border border-dashed px-4 py-4 transition hover:border-d3-rust hover:bg-d3-sand/60',
  fileIdle: 'border-d3-ink/30',
  fileError: 'border-red-700',
  fileIcon: 'grid h-10 w-10 shrink-0 place-items-center rounded-full bg-d3-ink text-d3-cream',
  fileName: 'block truncate font-fraunces text-lg',
  fileSub: 'text-xs uppercase tracking-[.2em] opacity-60',
  submit:
    'fx-btn-shine mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-d3-ink px-8 py-4 text-d3-cream transition hover:bg-d3-rust disabled:cursor-wait disabled:opacity-70 sm:w-auto',
  note: 'mt-3 text-xs opacity-60',
  alert: 'mb-4 border-l-2 border-red-700 bg-red-50 px-4 py-3 text-sm text-red-800',
  alertLink: 'font-semibold underline',
  successPanel: 'border-t border-d3-ink pt-10 text-center',
  successIcon: 'mx-auto text-d3-sage',
  successTitle: 'mt-5 font-fraunces text-4xl',
  successText: 'mx-auto mt-3 max-w-md opacity-80',
  successStrong: 'font-semibold text-d3-ink',
  successLink: 'font-semibold text-d3-rust underline underline-offset-4',
  primaryButton: 'rounded-full bg-d3-ink px-7 py-3.5 text-d3-cream hover:bg-d3-rust',
  secondaryButton: 'rounded-full border border-d3-ink px-7 py-3.5 hover:bg-d3-ink hover:text-d3-cream',
};

export function ContactForm() {
  return <ContactFormView kit={kit} privacyHref={link(BASE, '/privacy')} />;
}

export function CareersForm() {
  return <CareersFormView kit={kit} privacyHref={link(BASE, '/privacy')} />;
}
