import type { ComponentType, CSSProperties } from 'react';

export type OptionalContactFieldType =
  | 'facebook'
  | 'linkedin'
  | 'github'
  | 'zalo'
  | 'website';

export interface ContactLink {
  id: string;
  type: OptionalContactFieldType;
  value: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  links: ContactLink[];
}

export interface EducationItem {
  startYear: number;
  endYear: number;
  degree: string;
  institution: string;
}

export interface SkillItem {
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
}

export interface CertificationItem {
  name: string;
  organization: string;
}

export interface ExperienceItem {
  startYear: number;
  endYear: number | null;
  title: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface CvData {
  fullName: string;
  jobTitle: string;
  profileImage?: string | null;
  profile: string;
  contact: ContactInfo;
  education: EducationItem[];
  skills: SkillItem[];
  certifications: CertificationItem[];
  experience: ExperienceItem[];
}

export type PatternName =
  | 'light-gray-diagonal'
  | 'brown-eggs'
  | 'deep-ocean-glow'
  | 'wood-001'
  | 'wood-002'
  | 'wood-003'
  | 'wood-004'
  | 'wood-005'
  | 'wood-006';

export type PageBackground =
  | { type: 'solid'; color: string }
  | { type: 'image'; imageSrc: string }
  | { type: 'pattern'; pattern: PatternName };

export interface ThemeConfig {
  pageBackground: PageBackground;
  sidebarBackground: string;
  accentColor: string;
  headerBackground: string;
  templateId: string;
  customTemplateUrl?: string;
}

export interface TemplateProps {
  data: CvData;
  theme: ThemeConfig;
}

export type TemplateComponent = ComponentType<TemplateProps>;

export type TemplateThemeDefaults = Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
>;

export interface TemplateMeta {
  label: string;
  navLabel: string;
  tags: string[];
  defaults: TemplateThemeDefaults;
}

export interface TemplateRegister {
  register(name: string, component: TemplateComponent): void;
  registerMeta(name: string, meta: TemplateMeta): void;
  get(name: string): TemplateComponent | undefined;
  getMeta(name: string): TemplateMeta | undefined;
  getAll(): Array<{
    name: string;
    component: TemplateComponent;
    meta?: TemplateMeta;
  }>;
  has(name: string): boolean;
}

declare global {
  interface Window {
    React: typeof import('react');
    templateRegister: TemplateRegister;
  }
}

export type { CSSProperties };
