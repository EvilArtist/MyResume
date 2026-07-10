import '@/data/registerTemplates';
import type { TemplateId, TemplateProps } from '../types/cv';
import { templateRegister } from '@/data/templateRegister';

export function renderTemplate(id: TemplateId, props: TemplateProps) {
  const Template = templateRegister.get(id);
  if (!Template) {
    throw new Error(`Template "${id}" is not registered.`);
  }
  return <Template {...props} />;
}
