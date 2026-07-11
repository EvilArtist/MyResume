import { backgroundPatternRegister } from '@/data/backgroundPatternRegister';
import { templateRegister } from '@/data/templateRegister';
import { TEMPLATE_TAG } from '@/data/templateTags';
import { ClassicSingleColumnTemplate } from '@/templates/classic-single-column/ClassicSingleColumnTemplate';
import { DeckerTemplate } from '@/templates/decker/DeckerTemplate';
import { GoldenCharcoalTemplate } from '@/templates/golden-charcoal/GoldenCharcoalTemplate';
import { GreenSidebarTemplate } from '@/templates/green-sidebar/GreenSidebarTemplate';
import { ModernTwoColumnTemplate } from '@/templates/modern-two-column/ModernTwoColumnTemplate';
import { PeachSidebarTemplate } from '@/templates/peach-sidebar/PeachSidebarTemplate';
import { SlateGoldTemplate } from '@/templates/slate-gold/SlateGoldTemplate';
import { YellowSidebarTemplate } from '@/templates/yellow-sidebar/YellowSidebarTemplate';

backgroundPatternRegister.register('light-gray-diagonal', 'Light gray diagonal');
backgroundPatternRegister.register('brown-eggs', 'Brown eggs');
backgroundPatternRegister.register('deep-ocean-glow', 'Deep ocean glow');
backgroundPatternRegister.register('wood-001', 'Wood - Light birch');
backgroundPatternRegister.register('wood-002', 'Wood - Dark walnut');
backgroundPatternRegister.register('wood-003', 'Wood - Natural maple');
backgroundPatternRegister.register('wood-004', 'Wood - Medium oak');
backgroundPatternRegister.register('wood-005', 'Wood - Cherry red');
backgroundPatternRegister.register('wood-006', 'Wood - Ebony dark');

templateRegister.register('modern-two-column', ModernTwoColumnTemplate);
templateRegister.registerMeta('modern-two-column', {
  label: 'Modern two column',
  navLabel: 'Modern',
  tags: [TEMPLATE_TAG.TWO_COLUMN, TEMPLATE_TAG.MODERN],
  defaults: {
    pageBackground: { type: 'pattern', pattern: 'light-gray-diagonal' },
    sidebarBackground: '#e5e5e5',
    accentColor: '#2b2b2b',
    headerBackground: '#f5b792',
  },
});

templateRegister.register('peach-sidebar', PeachSidebarTemplate);
templateRegister.registerMeta('peach-sidebar', {
  label: 'Peach sidebar',
  navLabel: 'Peach',
  tags: [TEMPLATE_TAG.TWO_COLUMN, TEMPLATE_TAG.SIDEBAR],
  defaults: {
    pageBackground: { type: 'pattern', pattern: 'brown-eggs' },
    sidebarBackground: '#e6e6e6',
    accentColor: '#f37021',
    headerBackground: '#f5b792',
  },
});

templateRegister.register('yellow-sidebar', YellowSidebarTemplate);
templateRegister.registerMeta('yellow-sidebar', {
  label: 'Yellow sidebar',
  navLabel: 'Yellow',
  tags: [TEMPLATE_TAG.TWO_COLUMN, TEMPLATE_TAG.SIDEBAR],
  defaults: {
    pageBackground: { type: 'pattern', pattern: 'deep-ocean-glow' },
    sidebarBackground: '#2c3e50',
    accentColor: '#f5c518',
    headerBackground: '#f5c518',
  },
});

templateRegister.register('green-sidebar', GreenSidebarTemplate);
templateRegister.registerMeta('green-sidebar', {
  label: 'Green sidebar',
  navLabel: 'Green',
  tags: [TEMPLATE_TAG.TWO_COLUMN, TEMPLATE_TAG.SIDEBAR],
  defaults: {
    pageBackground: { type: 'solid', color: '#9ad5ac' },
    sidebarBackground: '#075700',
    accentColor: '#075700',
    headerBackground: '#064600',
  },
});

templateRegister.register('golden-charcoal', GoldenCharcoalTemplate);
templateRegister.registerMeta('golden-charcoal', {
  label: 'Golden charcoal',
  navLabel: 'Golden',
  tags: [TEMPLATE_TAG.TWO_COLUMN, TEMPLATE_TAG.SIDEBAR, TEMPLATE_TAG.MODERN],
  defaults: {
    pageBackground: { type: 'pattern', pattern: 'wood-003' },
    sidebarBackground: '#2d2d2d',
    accentColor: '#fdb913',
    headerBackground: '#ebebeb',
  },
});

templateRegister.register('slate-gold', SlateGoldTemplate);
templateRegister.registerMeta('slate-gold', {
  label: 'Slate gold',
  navLabel: 'Slate',
  tags: [TEMPLATE_TAG.TWO_COLUMN, TEMPLATE_TAG.SIDEBAR, TEMPLATE_TAG.MODERN],
  defaults: {
    pageBackground: { type: 'pattern', pattern: 'wood-006' },
    sidebarBackground: '#2c4a63',
    accentColor: '#c4a052',
    headerBackground: '#2c4a63',
  },
});

templateRegister.register('classic-single-column', ClassicSingleColumnTemplate);
templateRegister.registerMeta('classic-single-column', {
  label: 'Classic single column',
  navLabel: 'Classic',
  tags: [
    TEMPLATE_TAG.ATS_FRIENDLY,
    TEMPLATE_TAG.CLASSIC,
    TEMPLATE_TAG.SINGLE_COLUMN,
  ],
  defaults: {
    pageBackground: { type: 'solid', color: '#f0f0f0' },
    sidebarBackground: '#cccccc',
    accentColor: '#333333',
    headerBackground: '#e8e8e8',
  },
});

templateRegister.register('decker', DeckerTemplate);
templateRegister.registerMeta('decker', {
  label: 'Decker',
  navLabel: 'Decker',
  tags: [
    TEMPLATE_TAG.ATS_FRIENDLY,
    TEMPLATE_TAG.CLASSIC,
    TEMPLATE_TAG.SINGLE_COLUMN,
  ],
  defaults: {
    pageBackground: { type: 'solid', color: '#f0f0f0' },
    sidebarBackground: '#e04e1b',
    accentColor: '#e04e1b',
    headerBackground: '#ffffff',
  },
});
