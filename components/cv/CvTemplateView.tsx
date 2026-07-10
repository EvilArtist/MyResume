'use client';

import '@/data/registerTemplates';
import { renderTemplate } from '@/templates';
import { useCustomTemplateLoader } from '@/hooks/useCustomTemplateLoader';
import { resolveRenderTheme } from '@/lib/sharedCvTemplate';
import type { CvData, ThemeConfig } from '@/types/cv';

interface CvTemplateViewProps {
  data: CvData;
  theme: ThemeConfig;
}

export function CvTemplateView({ data, theme }: CvTemplateViewProps) {
  const customReady = useCustomTemplateLoader(theme.customTemplateUrl);
  const renderTheme = resolveRenderTheme(theme, customReady);

  return renderTemplate(renderTheme.templateId, {
    data,
    theme: renderTheme,
  });
}
