import type { ContactLink, CvData, OptionalContactFieldType } from '../../../types/cv';

interface CvHeaderProps {
  fullName: string;
  jobTitle: string;
  contact: CvData['contact'];
}

const CONTACT_LINK_LABELS: Record<OptionalContactFieldType, string> = {
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  zalo: 'Zalo',
  website: 'Website',
};

function buildContactLine(contact: CvData['contact']): string {
  return [contact.phone, contact.email, contact.address]
    .map((value) => value.trim())
    .filter((value) => value.length > 0)
    .join(' | ');
}

function buildLinksLine(links: ContactLink[]): string {
  return links
    .filter((link) => link.value.trim().length > 0)
    .map((link) => `${CONTACT_LINK_LABELS[link.type]}: ${link.value.trim()}`)
    .join(' | ');
}

export function CvHeader({ fullName, jobTitle, contact }: CvHeaderProps) {
  const contactLine = buildContactLine(contact);
  const linksLine = buildLinksLine(contact.links);
  const hasContactBar = contactLine.length > 0 || linksLine.length > 0;

  return (
    <header className="classic-single-column__header">
      {fullName.trim() ? (
        <h1 className="classic-single-column__name">{fullName}</h1>
      ) : null}
      {jobTitle.trim() ? (
        <p className="classic-single-column__job-title">{jobTitle}</p>
      ) : null}
      {hasContactBar ? (
        <div className="classic-single-column__contact-bar">
          {contactLine ? (
            <p className="classic-single-column__contact-line">{contactLine}</p>
          ) : null}
          {linksLine ? (
            <p className="classic-single-column__contact-links">{linksLine}</p>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
