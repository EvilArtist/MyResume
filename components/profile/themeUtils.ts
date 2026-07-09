import type { TemplateId, ThemeConfig } from '@/types/cv';
import {
  defaultTheme,
  goldenCharcoalThemeDefaults,
  greenSidebarThemeDefaults,
  peachSidebarThemeDefaults,
  slateGoldThemeDefaults,
  yellowSidebarThemeDefaults,
} from '@/data/themeConfig';

export const TEMPLATE_OPTIONS: {
  id: TemplateId;
  label: string;
  navLabel: string;
}[] = [
  { id: 'modern-two-column', label: 'Modern two column', navLabel: 'Modern' },
  { id: 'peach-sidebar', label: 'Peach sidebar', navLabel: 'Peach' },
  { id: 'yellow-sidebar', label: 'Yellow sidebar', navLabel: 'Yellow' },
  { id: 'green-sidebar', label: 'Green sidebar', navLabel: 'Green' },
  {
    id: 'golden-charcoal',
    label: 'Golden charcoal',
    navLabel: 'Golden',
  },
  { id: 'slate-gold', label: 'Slate gold', navLabel: 'Slate' },
];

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
  if (templateId === 'peach-sidebar') {
    return peachSidebarThemeDefaults;
  }

  if (templateId === 'yellow-sidebar') {
    return yellowSidebarThemeDefaults;
  }

  if (templateId === 'green-sidebar') {
    return greenSidebarThemeDefaults;
  }

  if (templateId === 'golden-charcoal') {
    return goldenCharcoalThemeDefaults;
  }

  if (templateId === 'slate-gold') {
    return slateGoldThemeDefaults;
  }

  return {
    sidebarBackground: '#e5e5e5',
    accentColor: '#2b2b2b',
    headerBackground: '#f5b792',
  };
}
