import { ContactFormView } from '@/shared/components/forms';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';
import { d1FormKit } from './formKit';

export function ContactForm() {
  return <ContactFormView kit={d1FormKit} privacyHref={link(BASE, '/privacy')} />;
}
