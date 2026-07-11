import type { CvData } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';
import { SplitEntry } from './SplitEntry';

interface CertificationsSectionProps {
  certifications: CvData['certifications'];
}

export function CertificationsSection({
  certifications,
}: CertificationsSectionProps) {
  if (certifications.length === 0) {
    return null;
  }

  return (
    <section className="decker__section">
      <SectionHeading title="Certifications" />

      {certifications.map((item, index) => (
        <SplitEntry
          key={`${item.name}-${item.organization}-${index}`}
          dates=""
          title={item.name}
          organization={item.organization}
        />
      ))}
    </section>
  );
}
