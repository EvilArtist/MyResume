import type { CSSProperties } from 'react';
import type { TemplateProps } from '../../types/cv';
import { resolvePageBackground } from '../../utils/pageBackground';
import { CvHeader } from './components/CvHeader';
import { CvSidebar } from './components/CvSidebar';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { PenDecoration } from './components/PenDecoration';

export function ModernTwoColumnTemplate({ data, theme }: TemplateProps) {
  const pageBackground = resolvePageBackground(theme.pageBackground);

  const themeStyle = {
    '--cv-sidebar-bg': theme.sidebarBackground,
    '--cv-accent': theme.accentColor,
  } as CSSProperties;

  return (
    <div
      style={themeStyle}
      className="cv-theme relative min-h-screen py-0 lg:py-8 print:py-0"
    >
      <div
        className={`background fixed inset-0 ${pageBackground.className}`}
        style={pageBackground.style}
        aria-hidden="true"
      />

      <PenDecoration />

      <div className="relative mx-auto max-w-5xl bg-white shadow-lg print:max-w-none print:shadow-none">
        <CvHeader
          fullName={data.fullName}
          jobTitle={data.jobTitle}
          profileImage={data.profileImage}
          contact={data.contact}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] print:grid-cols-[1fr_2fr]">
          <CvSidebar
            profile={data.profile}
            education={data.education}
            skills={data.skills}
          />
          <ExperienceTimeline experience={data.experience} />
        </div>
      </div>
    </div>
  );
}
