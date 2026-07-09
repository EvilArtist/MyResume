import type { CertificationItem } from '../../../types/cv';
import { SidebarSectionHeading } from './SidebarSectionHeading';

interface CertificationsSectionProps {
  certifications: CertificationItem[];
}

export function CertificationsSection({
  certifications,
}: CertificationsSectionProps) {
  const visibleCertifications = certifications.filter(
    (item) => item.name.trim().length > 0 || item.organization.trim().length > 0,
  );

  if (visibleCertifications.length === 0) {
    return null;
  }

  return (
    <section>
      <SidebarSectionHeading title="Certifications" />
      <div className="space-y-3">
        {visibleCertifications.map((item, index) => (
          <div key={`${item.name}-${index}`}>
            {item.name.trim() ? (
              <p className="text-xs font-bold text-white">{item.name}</p>
            ) : null}
            {item.organization.trim() ? (
              <p className="mt-0.5 text-xs leading-5 text-white/90">
                {item.organization}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
