import '@/data/registerTemplates';
import type { TemplateId, ThemeConfig } from '../types/cv';
import { templateRegister, type TemplateThemeDefaults } from './templateRegister';

const defaultTemplateMeta = templateRegister.getMeta('modern-two-column');

if (!defaultTemplateMeta) {
  throw new Error('Default template "modern-two-column" is not registered.');
}

const defaultTemplateDefaults = defaultTemplateMeta.defaults;

export const defaultTheme: ThemeConfig = {
  ...defaultTemplateDefaults,
  templateId: 'modern-two-column',
};

export function getTemplateThemeDefaults(
  templateId: TemplateId,
): TemplateThemeDefaults {
  const template = templateRegister.getMeta(templateId);
  if (!template) {
    return defaultTemplateDefaults;
  }
  return template.defaults;
}

export const modernTwoColumnThemeDefaults = getTemplateThemeDefaults('modern-two-column');
export const peachSidebarThemeDefaults = getTemplateThemeDefaults('peach-sidebar');
export const yellowSidebarThemeDefaults = getTemplateThemeDefaults('yellow-sidebar');
export const greenSidebarThemeDefaults = getTemplateThemeDefaults('green-sidebar');
export const goldenCharcoalThemeDefaults = getTemplateThemeDefaults('golden-charcoal');
export const slateGoldThemeDefaults = getTemplateThemeDefaults('slate-gold');
export const classicSingleColumnThemeDefaults = getTemplateThemeDefaults('classic-single-column');
export const deckerThemeDefaults = getTemplateThemeDefaults('decker');
