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

export type BuiltinTemplateId =
  | 'modern-two-column'
  | 'peach-sidebar'
  | 'yellow-sidebar'
  | 'green-sidebar'
  | 'golden-charcoal'
  | 'slate-gold'
  | 'classic-single-column'
  | 'decker';

export interface ThemeConfig {
  pageBackground: PageBackground;
  sidebarBackground: string;
  accentColor: string;
  headerBackground: string;
  templateId: BuiltinTemplateId | (string & {});
  customTemplateUrl?: string;
}

export type TemplateId = ThemeConfig['templateId'];

export interface TemplateProps {
  data: CvData;
  theme: ThemeConfig;
}
