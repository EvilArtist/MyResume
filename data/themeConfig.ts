import type { ThemeConfig } from '../types/cv';

export const defaultTheme: ThemeConfig = {
  pageBackground: { type: 'pattern', pattern: 'light-gray-diagonal' },
  sidebarBackground: '#e5e5e5',
  accentColor: '#2b2b2b',
  headerBackground: '#f5b792',
  templateId: 'modern-two-column',
};

export const peachSidebarThemeDefaults: Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
> = {
  pageBackground: { type: 'solid', color: '#f5f5f5' },
  sidebarBackground: '#e6e6e6',
  accentColor: '#f37021',
  headerBackground: '#f5b792',
};

export const yellowSidebarThemeDefaults: Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
> = {
  pageBackground: { type: 'solid', color: '#e8e8e8' },
  sidebarBackground: '#2c3e50',
  accentColor: '#f5c518',
  headerBackground: '#f5c518',
};

export const greenSidebarThemeDefaults: Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
> = {
  pageBackground: { type: 'solid', color: '#f0f0f0' },
  sidebarBackground: '#075700',
  accentColor: '#075700',
  headerBackground: '#064600',
};

export const goldenCharcoalThemeDefaults: Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
> = {
  pageBackground: { type: 'solid', color: '#e8e8e8' },
  sidebarBackground: '#2d2d2d',
  accentColor: '#fdb913',
  headerBackground: '#ebebeb',
};

export const slateGoldThemeDefaults: Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
> = {
  pageBackground: { type: 'solid', color: '#e8e8e8' },
  sidebarBackground: '#2c4a63',
  accentColor: '#c4a052',
  headerBackground: '#2c4a63',
};
