import type { ThemeConfig } from '../types/cv';

export const defaultTheme: ThemeConfig = {
  pageBackground: { type: 'pattern', pattern: 'light-gray-diagonal' },
  sidebarBackground: '#e5e5e5',
  accentColor: '#2b2b2b',
  headerBackground: '#f5b792',
  templateId: 'modern-two-column',
};

export const modernTwoColumnThemeDefaults: Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
> = {
  pageBackground: { type: 'pattern', pattern: 'light-gray-diagonal' },
  sidebarBackground: '#e5e5e5',
  accentColor: '#2b2b2b',
  headerBackground: '#f5b792',
};

export const peachSidebarThemeDefaults: Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
> = {
  pageBackground: { type: 'pattern', pattern: 'brown-eggs' },
  sidebarBackground: '#e6e6e6',
  accentColor: '#f37021',
  headerBackground: '#f5b792',
};

export const yellowSidebarThemeDefaults: Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
> = {
  pageBackground: { type: 'pattern', pattern: 'deep-ocean-glow' },
  sidebarBackground: '#2c3e50',
  accentColor: '#f5c518',
  headerBackground: '#f5c518',
};

export const greenSidebarThemeDefaults: Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
> = {
  pageBackground: { type: 'solid', color: '#9ad5ac' },
  sidebarBackground: '#075700',
  accentColor: '#075700',
  headerBackground: '#064600',
};

export const goldenCharcoalThemeDefaults: Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
> = {
  pageBackground: { type: 'pattern', pattern: 'wood-003' },
  sidebarBackground: '#2d2d2d',
  accentColor: '#fdb913',
  headerBackground: '#ebebeb',
};

export const slateGoldThemeDefaults: Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
> = {
  pageBackground: { type: 'pattern', pattern: 'wood-006' },
  sidebarBackground: '#2c4a63',
  accentColor: '#c4a052',
  headerBackground: '#2c4a63',
};
