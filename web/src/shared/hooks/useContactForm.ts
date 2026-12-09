import { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CONTACT_STEPS,
  contactDefaultValues,
  contactSchema,
  type ContactFormValues,
} from '@rana/shared';
import { postContact } from '../lib/api';

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

/**
 * Headless 4-step contact form logic shared by all designs.
 * Each design only renders its own markup around these values.
 */
export function useContactForm() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: contactDefaultValues,
    mode: 'onTouched',
    reValidateMode: 'onChange',
  });

  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const totalSteps = CONTACT_STEPS.length;
  const isLastStep = step === totalSteps - 1;

  /** Validate only the current step's fields, then move forward. */
  const next = useCallback(async () => {
    const ok = await form.trigger([...CONTACT_STEPS[step].fields], { shouldFocus: true });
    if (ok) setStep((s) => Math.min(s + 1, totalSteps - 1));
  }, [form, step, totalSteps]);

  const back = useCallback(() => setStep((s) => Math.max(s - 1, 0)), []);

  const goTo = useCallback(
    async (target: number) => {
      if (target <= step) return setStep(target);
      // only allow jumping forward if every step in between is valid
      for (let i = step; i < target; i++) {
        const ok = await form.trigger([...CONTACT_STEPS[i].fields]);
        if (!ok) return setStep(i);
      }
      setStep(target);
    },
    [form, step],
  );

  const submit = form.handleSubmit(async (values) => {
    setStatus('submitting');
    setServerMessage('');
    const res = await postContact(values);

    if (res.ok) {
      setStatus('success');
      setServerMessage(res.message);
      form.reset(contactDefaultValues);
      setStep(0);
      return;
    }

    setStatus('error');
    setServerMessage(res.message);
    // Map server-side field errors back onto the form and jump to the first step that has one
    if (res.errors) {
      let firstStep = -1;
      for (const [field, message] of Object.entries(res.errors)) {
        form.setError(field as keyof ContactFormValues, { type: 'server', message });
        const idx = CONTACT_STEPS.findIndex((s) => (s.fields as readonly string[]).includes(field));
        if (idx >= 0 && (firstStep === -1 || idx < firstStep)) firstStep = idx;
      }
      if (firstStep >= 0) setStep(firstStep);
    }
  });

  /** Primary button handler: "Continue" on steps 1–3, "Send" on step 4. */
  const onPrimary = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault();
      if (isLastStep) return submit();
      return next();
    },
    [isLastStep, next, submit],
  );

  const reset = useCallback(() => {
    setStatus('idle');
    setServerMessage('');
  }, []);

  return {
    form,
    register: form.register,
    errors: form.formState.errors,
    watch: form.watch,
    setValue: form.setValue,
    steps: CONTACT_STEPS,
    step,
    totalSteps,
    isLastStep,
    next,
    back,
    goTo,
    onPrimary,
    status,
    serverMessage,
    reset,
  };
}

export type ContactFormApi = ReturnType<typeof useContactForm>;
