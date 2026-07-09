import type { CSSProperties } from 'react';
import type { TemplateProps } from '../../types/cv';
import { resolvePageBackground } from '../../utils/pageBackground';
import { CvHeader } from './components/CvHeader';
import { CvSidebar } from './components/CvSidebar';
import { MainContent } from './components/MainContent';
import './slate-gold.css';

export function SlateGoldTemplate({ data, theme }: TemplateProps) {
  const pageBackground = resolvePageBackground(theme.pageBackground);

  const themeStyle = {
    '--sg-sidebar-bg': theme.sidebarBackground,
    '--sg-accent': theme.accentColor,
    '--sg-header-bg': theme.headerBackground,
  } as CSSProperties;

  return (
    <div
      style={themeStyle}
      className="slate-gold cv-theme relative min-h-screen print:py-0"
    >
      <div
        className={`background fixed inset-0 ${pageBackground.className}`}
        style={pageBackground.style}
        aria-hidden="true"
      />

      <div className="slate-gold__page">
        <div className="slate-gold__sheet">
          <CvHeader
            fullName={data.fullName}
            jobTitle={data.jobTitle}
            profile={data.profile}
            profileImage={data.profileImage}
          />

          <div className="slate-gold__ribbon" aria-hidden="true" />

          <div className="slate-gold__layout">
            <CvSidebar contact={data.contact} skills={data.skills} />
            <MainContent
              experience={data.experience}
              education={data.education}
            />
          </div>

          <div className="slate-gold__footer" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
