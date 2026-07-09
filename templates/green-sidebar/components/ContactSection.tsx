import type { ContactInfo } from '../../../types/cv';
import { SidebarSectionHeading } from './SidebarSectionHeading';

interface ContactSectionProps {
  contact: ContactInfo;
}

interface ContactField {
  label: string;
  value: string;
}

export function ContactSection({ contact }: ContactSectionProps) {
  const fields: ContactField[] = [
    { label: 'Address', value: contact.address.trim() },
    { label: 'Phone', value: contact.phone.trim() },
    { label: 'E-mail', value: contact.email.trim() },
  ].filter((field) => field.value.length > 0);

  if (fields.length === 0) {
    return null;
  }

  return (
    <section className="mb-8">
      <SidebarSectionHeading title="Contact" />
      <div className="space-y-3">
        {fields.map((field) => (
          <div key={field.label}>
            <p className="text-xs font-bold text-white">{field.label}</p>
            <p className="mt-0.5 text-xs leading-5 text-white/90">{field.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
