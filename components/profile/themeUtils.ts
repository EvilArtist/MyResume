import type { TemplateId, ThemeConfig } from '@/types/cv';
import { defaultTheme } from '@/data/themeConfig';
import { templateRegister } from '@/data/templateRegister';

export const TEMPLATE_OPTIONS = templateRegister
  .getAll()
  .filter(
    (template): template is typeof template & { meta: NonNullable<typeof template.meta> } =>
      template.meta !== undefined,
  )
  .map((template) => ({
    id: template.name as TemplateId,
    label: template.meta.label,
    navLabel: template.meta.navLabel,
  }));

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
