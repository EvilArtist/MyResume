import type { CSSProperties } from 'react';
import type { TemplateProps } from '../../types/cv';
import { resolvePageBackground } from '../../utils/pageBackground';
import { CvHeader } from './components/CvHeader';
import { EducationSection } from './components/EducationSection';
import { ProfessionalSummary } from './components/ProfessionalSummary';
import { SkillsSection } from './components/SkillsSection';
import { WorkExperience } from './components/WorkExperience';
import './classic-single-column.css';

export function ClassicSingleColumnTemplate({ data, theme }: TemplateProps) {
  const pageBackground = resolvePageBackground(theme.pageBackground);

  const themeStyle = {
    '--csc-accent': theme.accentColor,
    '--csc-header-bg': theme.headerBackground,
    '--csc-divider': theme.sidebarBackground,
  } as CSSProperties;

  return (
    <div
      style={themeStyle}
      className="classic-single-column cv-theme relative min-h-screen print:py-0"
    >
      <div
        className={`background fixed inset-0 ${pageBackground.className}`}
        style={pageBackground.style}
        aria-hidden="true"
      />

      <div className="classic-single-column__page">
        <div className="classic-single-column__sheet">
          <CvHeader
            fullName={data.fullName}
            jobTitle={data.jobTitle}
            contact={data.contact}
          />

          <ProfessionalSummary profile={data.profile} />

          <WorkExperience experience={data.experience} />

          <EducationSection education={data.education} />

          <SkillsSection skills={data.skills} />
        </div>
      </div>
    </div>
  );
}
