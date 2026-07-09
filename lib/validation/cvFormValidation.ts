import type { CvData } from '@/types/cv';

export type CvFormFieldErrors = {
  fullName?: string;
  phone?: string;
  email?: string;
  contactLinks?: Partial<Record<number, string>>;
  skills?: Partial<Record<number, { name?: string }>>;
  education?: Partial<Record<number, { degree?: string; institution?: string }>>;
  certifications?: Partial<
    Record<number, { name?: string; organization?: string }>
  >;
  experience?: Partial<
    Record<number, { title?: string; company?: string; summary?: string }>
  >;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidPhoneNumber(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email);
}

function hasIndexedErrors<T extends object>(
  record: Partial<Record<number, T>> | undefined,
): boolean {
  if (!record) return false;
  return Object.values(record).some((item) =>
    item ? Object.values(item).some(Boolean) : false,
  );
}

function getInvalidSectionLabels(errors: CvFormFieldErrors): string[] {
  const labels: string[] = [];

  if (errors.fullName) {
    labels.push('General');
  }

  if (
    errors.phone ||
    errors.email ||
    (errors.contactLinks && Object.keys(errors.contactLinks).length > 0)
  ) {
    labels.push('Contact');
  }

  if (hasIndexedErrors(errors.education)) {
    labels.push('Education');
  }

  if (hasIndexedErrors(errors.skills)) {
    labels.push('Skill');
  }

  if (hasIndexedErrors(errors.certifications)) {
    labels.push('Certifications');
  }

  if (hasIndexedErrors(errors.experience)) {
    labels.push('Experience');
  }

  return labels;
}

function formatSectionList(labels: string[]): string {
  if (labels.length === 1) {
    return labels[0];
  }

  if (labels.length === 2) {
    return `${labels[0]} and ${labels[1]}`;
  }

  return `${labels.slice(0, -1).join(', ')}, and ${labels[labels.length - 1]}`;
}

export function formatCvFormValidationMessage(
  errors: CvFormFieldErrors,
): string | null {
  const sections = getInvalidSectionLabels(errors);

  if (sections.length === 0) {
    return null;
  }

  const sectionList = formatSectionList(sections);

  if (sections.length === 1) {
    return `Please fill in valid values in the ${sectionList} section of the profile form.`;
  }

  return `Please fill in valid values in the profile form: ${sectionList}.`;
}

export function validateCvFormData(data: CvData): {
  valid: boolean;
  errors: CvFormFieldErrors;
  message: string | null;
} {
  const errors: CvFormFieldErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Full name is required';
  }

  const phone = data.contact.phone.trim();
  if (!phone) {
    errors.phone = 'Phone number is required';
  } else if (!isValidPhoneNumber(phone)) {
    errors.phone = 'Enter a valid phone number';
  }

  const email = data.contact.email.trim();
  if (!email) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address';
  }

  data.contact.links.forEach((link, index) => {
    if (!link.value.trim()) {
      errors.contactLinks ??= {};
      errors.contactLinks[index] = 'Value is required';
    }
  });

  data.skills.forEach((skill, index) => {
    if (!skill.name.trim()) {
      errors.skills ??= {};
      errors.skills[index] = { name: 'Name is required' };
    }
  });

  data.education.forEach((item, index) => {
    const itemErrors: { degree?: string; institution?: string } = {};

    if (!item.degree.trim()) {
      itemErrors.degree = 'Degree is required';
    }

    if (!item.institution.trim()) {
      itemErrors.institution = 'Institution is required';
    }

    if (Object.keys(itemErrors).length > 0) {
      errors.education ??= {};
      errors.education[index] = itemErrors;
    }
  });

  data.certifications.forEach((item, index) => {
    const itemErrors: { name?: string; organization?: string } = {};

    if (!item.name.trim()) {
      itemErrors.name = 'Name is required';
    }

    if (!item.organization.trim()) {
      itemErrors.organization = 'Organization is required';
    }

    if (Object.keys(itemErrors).length > 0) {
      errors.certifications ??= {};
      errors.certifications[index] = itemErrors;
    }
  });

  data.experience.forEach((item, index) => {
    const itemErrors: { title?: string; company?: string; summary?: string } =
      {};

    if (!item.title.trim()) {
      itemErrors.title = 'Title is required';
    }

    if (!item.company.trim()) {
      itemErrors.company = 'Company is required';
    }

    if (!item.summary.trim()) {
      itemErrors.summary = 'Summary is required';
    }

    if (Object.keys(itemErrors).length > 0) {
      errors.experience ??= {};
      errors.experience[index] = itemErrors;
    }
  });

  const message = formatCvFormValidationMessage(errors);

  return {
    valid: message === null,
    errors,
    message,
  };
}

export function getFirstInvalidResumeSectionIndex(
  errors: CvFormFieldErrors,
): number {
  if (errors.fullName) {
    return 0;
  }

  if (
    errors.phone ||
    errors.email ||
    (errors.contactLinks && Object.keys(errors.contactLinks).length > 0)
  ) {
    return 1;
  }

  if (hasIndexedErrors(errors.education)) {
    return 2;
  }

  if (hasIndexedErrors(errors.skills)) {
    return 3;
  }

  if (hasIndexedErrors(errors.certifications)) {
    return 4;
  }

  if (hasIndexedErrors(errors.experience)) {
    return 5;
  }

  return 0;
}
