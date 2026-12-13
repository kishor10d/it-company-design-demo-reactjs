import { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactDefaultValues, contactSchema, type ContactFormValues } from '@rana/shared';
import { postContact } from '../lib/api';

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

/** Business enquiry form logic (single step). The page only renders the markup. */
export function useContactForm() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: contactDefaultValues,
    mode: 'onTouched',
    reValidateMode: 'onChange',
  });
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const submit = form.handleSubmit(async (values) => {
    setStatus('submitting');
    setServerMessage('');
    const res = await postContact(values);
    if (res.ok) {
      setStatus('success');
      setServerMessage(res.message);
      form.reset(contactDefaultValues);
      return;
    }
    setStatus('error');
    setServerMessage(res.message);
    // show server-side field errors next to the right fields
    if (res.errors) {
      for (const [field, message] of Object.entries(res.errors)) {
        form.setError(field as keyof ContactFormValues, { type: 'server', message }, { shouldFocus: true });
      }
    }
  });

  const reset = useCallback(() => {
    setStatus('idle');
    setServerMessage('');
  }, []);

  return { form, register: form.register, errors: form.formState.errors, submit, status, serverMessage, reset };
}
