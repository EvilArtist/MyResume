import type { TemplateId, ThemeConfig } from '@/types/cv';
import {
  goldenCharcoalThemeDefaults,
  greenSidebarThemeDefaults,
  peachSidebarThemeDefaults,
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
];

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

  return {
    sidebarBackground: '#e5e5e5',
    accentColor: '#2b2b2b',
    headerBackground: '#f5b792',
  };
}
