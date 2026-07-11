import type { CSSProperties } from 'react';
import type { TemplateProps } from '../../types/cv';
import { resolvePageBackground } from '../../utils/pageBackground';
import { CertificationsSection } from './components/CertificationsSection';
import { CvHeader } from './components/CvHeader';
import { EducationSection } from './components/EducationSection';
import { ProfileSection } from './components/ProfileSection';
import { SkillsSection } from './components/SkillsSection';
import { WorkExperienceSection } from './components/WorkExperienceSection';
import './decker.css';

export function DeckerTemplate({ data, theme }: TemplateProps) {
  const pageBackground = resolvePageBackground(theme.pageBackground);

  const themeStyle = {
    '--deck-accent': theme.accentColor,
    '--deck-divider': theme.sidebarBackground,
    '--deck-header-bg': theme.headerBackground,
  } as CSSProperties;

  return (
    <div
      style={themeStyle}
      className="decker cv-theme relative min-h-screen print:py-0"
    >
      <div
        className={`background fixed inset-0 ${pageBackground.className}`}
        style={pageBackground.style}
        aria-hidden="true"
      />

      <div className="decker__page">
        <div className="decker__sheet">
          <CvHeader fullName={data.fullName} contact={data.contact} />

          <ProfileSection profile={data.profile} />

          <EducationSection education={data.education} />

          <WorkExperienceSection experience={data.experience} />

          <SkillsSection skills={data.skills} />

          <CertificationsSection certifications={data.certifications} />
        </div>
      </div>
    </div>
  );
}
