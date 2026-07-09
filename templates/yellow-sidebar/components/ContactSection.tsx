import { Phone } from 'lucide-react';
import type { ContactInfo } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';

interface ContactSectionProps {
  contact: ContactInfo;
}

interface ContactField {
  label: string;
  value: string;
}

export function ContactSection({ contact }: ContactSectionProps) {
  const website = contact.links.find(
    (link) => link.type === 'website' && link.value.trim().length > 0,
  )?.value;

  const fields: ContactField[] = [
    { label: 'Email', value: contact.email.trim() },
    { label: 'Phone', value: contact.phone.trim() },
    { label: 'Website', value: website ?? '' },
  ].filter((field) => field.value.length > 0);

  if (fields.length === 0) {
    return null;
  }

  return (
    <section className="mb-8">
      <SectionHeading
        title="Contact"
        icon={<Phone className="h-4 w-4" strokeWidth={2} />}
        variant="sidebar"
      />
      <div className="space-y-3">
        {fields.map((field) => (
          <div key={field.label}>
            <p className="text-xs font-semibold text-[var(--cv-accent)]">
              {field.label}
            </p>
            <p className="mt-0.5 text-sm text-white">{field.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
