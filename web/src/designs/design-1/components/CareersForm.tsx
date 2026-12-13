import { CareersFormView } from '@/shared/components/forms';
import { link } from '@/shared/lib/paths';
import { BASE } from '../config';
import { d1FormKit } from './formKit';

export function CareersForm() {
  return <CareersFormView kit={d1FormKit} privacyHref={link(BASE, '/privacy')} />;
}
