import type { ContactLink, CvData, OptionalContactFieldType } from '../../../types/cv';

interface CvHeaderProps {
  fullName: string;
  contact: CvData['contact'];
}

const CONTACT_LINK_LABELS: Record<OptionalContactFieldType, string> = {
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  zalo: 'Zalo',
  website: 'Website',
};

type ContactField = {
  label: string;
  value: string;
};

function buildContactFields(contact: CvData['contact']): ContactField[] {
  return [
    { label: 'Phone', value: contact.phone },
    { label: 'Address', value: contact.address },
    { label: 'Email', value: contact.email },
  ].filter((field) => field.value.trim().length > 0);
}

function buildLinksLine(links: ContactLink[]): string {
  return links
    .filter((link) => link.value.trim().length > 0)
    .map((link) => `${CONTACT_LINK_LABELS[link.type]}: ${link.value.trim()}`)
    .join(' | ');
}

export function CvHeader({ fullName, contact }: CvHeaderProps) {
  const contactFields = buildContactFields(contact);
  const linksLine = buildLinksLine(contact.links);

  return (
    <header className="decker__header">
      {fullName.trim() ? (
        <h1 className="decker__name">{fullName}</h1>
      ) : null}

      <div className="decker__name-divider" aria-hidden="true" />

      {contactFields.length > 0 ? (
        <p className="decker__contact-line">
          {contactFields.map((field, index) => (
            <span key={field.label} className="decker__contact-item">
              {index > 0 ? (
                <span className="decker__contact-bullet" aria-hidden="true">
                  ▪
                </span>
              ) : null}
              <strong>{field.label}:</strong> {field.value.trim()}
            </span>
          ))}
        </p>
      ) : null}

      {linksLine ? (
        <p className="decker__contact-links">{linksLine}</p>
      ) : null}
    </header>
  );
}
