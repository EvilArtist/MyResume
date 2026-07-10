import '@/data/registerTemplates';
import type { BuiltinTemplateId, ThemeConfig } from '@/types/cv';
import { templateRegister } from '@/data/templateRegister';

export const SHARED_CV_DEFAULT_TEMPLATE_ID: BuiltinTemplateId = 'modern-two-column';

/** Theme used for SSR on the public share page. */
export function getSharedCvServerTheme(theme: ThemeConfig): ThemeConfig {
  if (theme.customTemplateUrl?.trim()) {
    return {
      ...theme,
      templateId: SHARED_CV_DEFAULT_TEMPLATE_ID,
    };
  }

  if (templateRegister.has(theme.templateId)) {
    return theme;
  }

  return {
    ...theme,
    templateId: SHARED_CV_DEFAULT_TEMPLATE_ID,
  };
}

export function shouldApplyCustomTemplateOnClient(theme: ThemeConfig): boolean {
  return Boolean(theme.customTemplateUrl?.trim());
}

export function resolveRenderTheme(
  theme: ThemeConfig,
  customReady: boolean,
): ThemeConfig {
  if (
    shouldApplyCustomTemplateOnClient(theme) &&
    customReady &&
    templateRegister.has(theme.templateId)
  ) {
    return theme;
  }

  return getSharedCvServerTheme(theme);
}
