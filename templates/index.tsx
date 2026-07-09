import type { TemplateId, TemplateProps } from '../types/cv';
import { GoldenCharcoalTemplate } from './golden-charcoal/GoldenCharcoalTemplate';
import { GreenSidebarTemplate } from './green-sidebar/GreenSidebarTemplate';
import { ModernTwoColumnTemplate } from './modern-two-column/ModernTwoColumnTemplate';
import { PeachSidebarTemplate } from './peach-sidebar/PeachSidebarTemplate';
import { SlateGoldTemplate } from './slate-gold/SlateGoldTemplate';
import { YellowSidebarTemplate } from './yellow-sidebar/YellowSidebarTemplate';

const templates = {
  'modern-two-column': ModernTwoColumnTemplate,
  'peach-sidebar': PeachSidebarTemplate,
  'yellow-sidebar': YellowSidebarTemplate,
  'green-sidebar': GreenSidebarTemplate,
  'golden-charcoal': GoldenCharcoalTemplate,
  'slate-gold': SlateGoldTemplate,
} as const;

export function renderTemplate(id: TemplateId, props: TemplateProps) {
  const Template = templates[id];
  return <Template {...props} />;
}
