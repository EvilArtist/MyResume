import type { OptionalContactFieldType } from '../../types/cv';

export const OPTIONAL_CONTACT_FIELD_TYPES: OptionalContactFieldType[] = [
  'facebook',
  'linkedin',
  'github',
  'zalo',
  'website',
];

export const OPTIONAL_CONTACT_FIELD_LABELS: Record<
  OptionalContactFieldType,
  string
> = {
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  zalo: 'Zalo',
  website: 'Website',
};

export function createContactId(): string {
  return `contact-${crypto.randomUUID()}`;
}

export function guessContactTypeFromValue(
  value: string,
): OptionalContactFieldType {
  const trimmed = value.trim();

  if (!trimmed) {
    return 'website';
  }

  if (/^\+?\d+$/.test(trimmed)) {
    return 'zalo';
  }

  const lower = trimmed.toLowerCase();

  if (
    lower.includes('facebook.com') ||
    lower.includes('fb.com') ||
    lower.includes('facebook')
  ) {
    return 'facebook';
  }

  if (lower.includes('linkedin.com') || lower.includes('linkedin')) {
    return 'linkedin';
  }

  if (lower.includes('github.com') || lower.includes('github')) {
    return 'github';
  }

  if (lower.includes('zalo.me') || lower.includes('zalo')) {
    return 'zalo';
  }

  return 'website';
}

export function truncateText(text: string, maxLength = 24): string {
  const trimmed = text.trim();

  if (trimmed.length <= maxLength) {
    return trimmed || 'Untitled';
  }

  return `${trimmed.slice(0, maxLength)}...`;
}
