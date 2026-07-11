export const TEMPLATE_TAG = {
  SINGLE_COLUMN: 'Single-column',
  TWO_COLUMN: 'Two-column',
  SIDEBAR: 'Sidebar',
  HEADER_FOCUSED: 'Header-focused',
  MODERN: 'Modern',
  CLASSIC: 'Classic',
  ATS_FRIENDLY: 'ATS-Friendly',
  CUSTOM: 'Custom',
} as const;

export type TemplateTag = (typeof TEMPLATE_TAG)[keyof typeof TEMPLATE_TAG];

export const TEMPLATE_TAG_INFO: Record<TemplateTag, string> = {
  [TEMPLATE_TAG.SINGLE_COLUMN]: 'ATS-safe, works with any parser',
  [TEMPLATE_TAG.TWO_COLUMN]: 'Visually rich, but ATS-risky',
  [TEMPLATE_TAG.SIDEBAR]: 'Visually rich, but ATS-risky',
  [TEMPLATE_TAG.HEADER_FOCUSED]: 'Big header block, content below',
  [TEMPLATE_TAG.MODERN]: 'Sidebar with accent color',
  [TEMPLATE_TAG.CLASSIC]: 'Serif fonts, black & white, conservative',
  [TEMPLATE_TAG.ATS_FRIENDLY]: 'Optimized for applicant tracking systems',
  [TEMPLATE_TAG.CUSTOM]: 'Third-party or user-loaded template',
};

export const TEMPLATE_TAGS = Object.values(TEMPLATE_TAG);
