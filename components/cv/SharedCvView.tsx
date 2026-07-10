'use client';

import '@/data/registerTemplates';
import { type ReactNode } from 'react';
import { renderTemplate } from '@/templates';
import { useCustomTemplateLoader } from '@/hooks/useCustomTemplateLoader';
import {
  resolveRenderTheme,
  shouldApplyCustomTemplateOnClient,
} from '@/lib/sharedCvTemplate';
import { templateRegister } from '@/data/templateRegister';
import type { CvData, ThemeConfig } from '@/types/cv';

interface SharedCvViewProps {
  data: CvData;
  theme: ThemeConfig;
  children: ReactNode;
}

export function SharedCvView({ data, theme, children }: SharedCvViewProps) {
  const customReady = useCustomTemplateLoader(theme.customTemplateUrl);
  const useCustomTemplate = shouldApplyCustomTemplateOnClient(theme);

  if (
    useCustomTemplate &&
    customReady &&
    templateRegister.has(theme.templateId)
  ) {
    return renderTemplate(theme.templateId, { data, theme });
  }

  return children;
}
