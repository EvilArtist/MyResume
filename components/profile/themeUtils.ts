import type { TemplateId, ThemeConfig } from '@/types/cv';
import { defaultTheme } from '@/data/themeConfig';
import { templateRegister } from '@/data/templateRegister';
import type { TemplateTag } from '@/data/templateTags';

export interface TemplateOption {
  id: TemplateId;
  label: string;
  navLabel: string;
  tags: TemplateTag[];
}

export function getTemplateOptions(): TemplateOption[] {
  return templateRegister
    .getAll()
    .filter(
      (template): template is typeof template & { meta: NonNullable<typeof template.meta> } =>
        template.meta !== undefined,
    )
    .map((template) => ({
      id: template.name as TemplateId,
      label: template.meta.label,
      navLabel: template.meta.navLabel,
      tags: template.meta.tags,
    }));
}

export const TEMPLATE_OPTIONS = getTemplateOptions();

export function buildThemeForTemplate(templateId: TemplateId): ThemeConfig {
  return {
    ...defaultTheme,
    templateId,
    ...applyTemplateDefaults(templateId),
  };
}

export function applyTemplateDefaults(
  templateId: TemplateId,
): Partial<ThemeConfig> {
  const meta = templateRegister.getMeta(templateId);
  return meta?.defaults ?? templateRegister.getMeta('modern-two-column')?.defaults ?? {};
}
