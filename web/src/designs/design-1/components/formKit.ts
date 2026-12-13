import type { FormKit } from '@/shared/components/forms';

const input =
  'w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-d1-ink outline-none transition placeholder:text-neutral-400 focus:border-d1-brand focus:ring-4 focus:ring-red-100 aria-[invalid=true]:border-red-400 aria-[invalid=true]:ring-red-100';

/** Design 1 form styling (light cards, red accents). */
export const d1FormKit: FormKit = {
  form: 'relative rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl shadow-neutral-200/60 md:p-10',
  grid: 'grid gap-x-5 gap-y-2 md:grid-cols-2',
  wide: 'md:col-span-2',
  label: 'mb-1.5 block text-sm font-semibold text-d1-ink',
  required: 'text-d1-brand',
  optional: 'font-normal text-neutral-400',
  hint: 'mt-1.5 text-xs text-neutral-500',
  error: 'mt-1.5 min-h-4 text-xs font-medium text-red-600',
  input,
  select: `${input} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%23777%22 stroke-width=%222%22><path d=%22M4 6l4 4 4-4%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10`,
  selectIcon: '',
  textarea: `${input} resize-y`,
  consent: 'flex cursor-pointer items-start gap-3 rounded-xl border border-neutral-200 bg-d1-mist p-4 text-sm',
  checkbox: 'mt-0.5 h-4 w-4 shrink-0 accent-d1-brand',
  consentLink: 'font-semibold text-d1-brand underline-offset-2 hover:underline',
  file: 'flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed px-4 py-4 transition hover:border-d1-brand hover:bg-d1-tint',
  fileIdle: 'border-neutral-300',
  fileError: 'border-red-400',
  fileIcon: 'grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-red-50 text-d1-brand',
  fileName: 'block truncate font-semibold text-d1-ink',
  fileSub: 'text-neutral-500',
  submit:
    'fx-btn-shine inline-flex w-full items-center justify-center gap-2 rounded-lg bg-d1-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-red-600/25 transition hover:-translate-y-0.5 hover:bg-d1-brand-dark disabled:cursor-wait disabled:opacity-70 sm:w-auto',
  note: 'mt-3 text-xs text-neutral-500',
  alert: 'mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700',
  alertLink: 'font-semibold underline',
  successPanel: 'rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-xl shadow-neutral-200/60 md:p-10',
  successIcon: 'mx-auto text-green-500',
  successTitle: 'mt-5 text-2xl font-extrabold text-d1-ink',
  successText: 'mx-auto mt-3 max-w-md',
  successStrong: 'text-d1-ink',
  successLink: 'font-semibold text-d1-brand',
  primaryButton: 'rounded-lg bg-d1-brand px-6 py-3 font-semibold text-white hover:bg-d1-brand-dark',
  secondaryButton: 'rounded-lg border border-neutral-300 px-6 py-3 font-semibold text-d1-ink hover:border-d1-brand',
};
