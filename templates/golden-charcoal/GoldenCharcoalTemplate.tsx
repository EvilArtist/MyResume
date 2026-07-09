import type { CSSProperties } from 'react';
import type { TemplateProps } from '../../types/cv';
import { resolvePageBackground } from '../../utils/pageBackground';
import { CvSidebar } from './components/CvSidebar';
import { MainContent } from './components/MainContent';
import './golden-charcoal.css';

export function GoldenCharcoalTemplate({ data, theme }: TemplateProps) {
  const pageBackground = resolvePageBackground(theme.pageBackground);

  const themeStyle = {
    '--gc-sidebar-bg': theme.sidebarBackground,
    '--gc-accent': theme.accentColor,
    '--gc-header-bg': theme.headerBackground,
  } as CSSProperties;

  return (
    <div
      style={themeStyle}
      className="golden-charcoal cv-theme relative min-h-screen print:py-0"
    >
      <div
        className={`background fixed inset-0 ${pageBackground.className}`}
        style={pageBackground.style}
        aria-hidden="true"
      />

      <div className="golden-charcoal__page">
        <div className="golden-charcoal__sheet">
          <div className="golden-charcoal__layout">
            <CvSidebar
              fullName={data.fullName}
              profileImage={data.profileImage}
              contact={data.contact}
              education={data.education}
              skills={data.skills}
            />
            <MainContent
              fullName={data.fullName}
              jobTitle={data.jobTitle}
              profile={data.profile}
              experience={data.experience}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
