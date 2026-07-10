import { z } from 'zod';
import '@/data/registerTemplates';
import { templateRegister } from '@/data/templateRegister';
import { isValidEmail, isValidPhoneNumber } from '@/lib/validation/cvFormValidation';

const templateIds = templateRegister.getAll().map((template) => template.name) as [
  string,
  ...string[],
];

export const phoneSchema = z
  .string()
  .trim()
  .min(1, 'Phone number is required')
  .refine(isValidPhoneNumber, 'Enter a valid phone number');

export const emailSchema = z
  .string()
  .trim()
  .min(1, 'Email is required')
  .refine(isValidEmail, 'Enter a valid email address');

export const contactLinkSchema = z.object({
  id: z.string(),
  type: z.enum(['facebook', 'linkedin', 'github', 'zalo', 'website']),
  value: z.string().trim().min(1, 'Value is required'),
});

export const contactInfoSchema = z.object({
  phone: phoneSchema,
  email: emailSchema,
  address: z.string(),
  links: z.array(contactLinkSchema),
});

export const educationItemSchema = z.object({
  startYear: z.number().int(),
  endYear: z.number().int(),
  degree: z.string().trim().min(1, 'Degree is required'),
  institution: z.string().trim().min(1, 'Institution is required'),
});

export const skillItemSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  level: z.number().int().min(1).max(5),
});

export const certificationItemSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  organization: z.string().trim().min(1, 'Organization is required'),
});

export const experienceItemSchema = z.object({
  startYear: z.number().int(),
  endYear: z.number().nullable(),
  title: z.string().trim().min(1, 'Title is required'),
  company: z.string().trim().min(1, 'Company is required'),
  location: z.string(),
  summary: z.string().trim().min(1, 'Summary is required'),
  highlights: z.array(z.string()),
});

export const cvDataSchema = z.object({
  fullName: z.string().trim().min(1, 'Full name is required'),
  jobTitle: z.string(),
  profileImage: z.string().nullable().optional(),
  profile: z.string(),
  contact: contactInfoSchema,
  education: z.array(educationItemSchema),
  skills: z.array(skillItemSchema),
  certifications: z.array(certificationItemSchema),
  experience: z.array(experienceItemSchema),
});

export const pageBackgroundSchema = z.object({
  type: z.enum(['solid', 'image', 'pattern']),
  color: z.string().optional(),
  imageSrc: z.string().optional(),
  pattern: z.string().optional(),
});

export const themeConfigSchema = z.object({
  pageBackground: pageBackgroundSchema,
  sidebarBackground: z.string(),
  accentColor: z.string(),
  headerBackground: z.string(),
  templateId: z.enum(templateIds),
});

export const registerSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8),
  name: z.string().optional(),
  website: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
  website: z.string().optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8),
  website: z.string().optional(),
});

export const createProfileSchema = z.object({
  name: z.string().min(1),
  cvData: cvDataSchema,
});

export const updateProfileSchema = z.object({
  name: z.string().optional(),
  cvData: cvDataSchema.optional(),
});

export const createCvSchema = z.object({
  name: z.string(),
  cvData: cvDataSchema,
  themeConfig: themeConfigSchema,
  profileId: z.string().optional(),
});

export const updateCvSchema = z.object({
  name: z.string().optional(),
  cvData: cvDataSchema.optional(),
  themeConfig: themeConfigSchema.optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type CreateProfileInput = z.infer<typeof createProfileSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type CreateCvInput = z.infer<typeof createCvSchema>;
export type UpdateCvInput = z.infer<typeof updateCvSchema>;

export function formatZodError(error: z.ZodError): string {
  return error.issues.map((issue) => issue.message).join(', ');
}
