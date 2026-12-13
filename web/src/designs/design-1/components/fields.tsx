import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';

export const inputCls =
  'w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-d1-ink outline-none transition placeholder:text-neutral-400 focus:border-d1-brand focus:ring-4 focus:ring-red-100 aria-[invalid=true]:border-red-400 aria-[invalid=true]:ring-red-100';

/** Fixed-height error slot so the layout never jumps when errors appear. */
export function FieldError({ id, msg }: { id?: string; msg?: string }) {
  return <p id={id} className="mt-1.5 min-h-4 text-xs font-medium text-red-600" aria-live="polite">{msg}</p>;
}

export function Field({
  id,
  label,
  required = false,
  error,
  hint,
  className = '',
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-d1-ink">
        {label} {required ? <span className="text-d1-brand">*</span> : <span className="font-normal text-neutral-400">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-neutral-500">{hint}</p>}
      <FieldError id={`${id}-error`} msg={error} />
    </div>
  );
}

/** Privacy-policy consent checkbox (client may remove later). */
export function ConsentBox({ error, inputProps }: { error?: string; inputProps: React.InputHTMLAttributes<HTMLInputElement> }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-neutral-200 bg-d1-mist p-4 text-sm">
        <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-d1-brand" aria-invalid={!!error} {...inputProps} />
        <span>
          I agree to the{' '}
          <Link to={link(BASE, '/privacy')} target="_blank" className="font-semibold text-d1-brand underline-offset-2 hover:underline">privacy policy</Link>{' '}
          and allow Xcel Tech to contact me about this enquiry.
        </span>
      </label>
      <FieldError msg={error} />
    </div>
  );
}

/** Hidden field that only bots fill in. */
export function Honeypot(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
      <label>Website<input type="text" tabIndex={-1} autoComplete="off" {...props} /></label>
    </div>
  );
}
