import type { CSSProperties } from 'react';
import type { TemplateProps } from '../../types/cv';
import { resolvePageBackground } from '../../utils/pageBackground';
import { CvHeader } from './components/CvHeader';
import { CvSidebar } from './components/CvSidebar';
import { MainContent } from './components/MainContent';

export function PeachSidebarTemplate({ data, theme }: TemplateProps) {
  const pageBackground = resolvePageBackground(theme.pageBackground);

  const themeStyle = {
    '--cv-sidebar-bg': theme.sidebarBackground,
    '--cv-accent': theme.accentColor,
    '--cv-header-bg': theme.headerBackground,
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

      <div className="relative mx-auto max-w-5xl bg-white pb-8 shadow-lg print:max-w-none print:shadow-none">
        <CvHeader
          fullName={data.fullName}
          profileImage={data.profileImage}
          contact={data.contact}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(280px,1fr)_minmax(0,2fr)] print:grid-cols-[minmax(280px,1fr)_minmax(0,2fr)]">
          <CvSidebar profile={data.profile} skills={data.skills} />
          <MainContent
            education={data.education}
            experience={data.experience}
          />
        </div>
      </div>
    </div>
  );
}
