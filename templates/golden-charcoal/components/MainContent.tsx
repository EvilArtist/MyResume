import { Briefcase, UserRound } from 'lucide-react';
import type { CvData } from '../../../types/cv';
import { CvHeader } from './CvHeader';
import { WorkExperience } from './WorkExperience';

interface MainContentProps {
  fullName: CvData['fullName'];
  jobTitle: CvData['jobTitle'];
  profile: CvData['profile'];
  experience: CvData['experience'];
}

export function MainContent({
  fullName,
  jobTitle,
  profile,
  experience,
}: MainContentProps) {
  const hasProfile = profile.trim().length > 0;

  return (
    <div className="golden-charcoal__main">
      <div className="golden-charcoal__triangle-bottom" aria-hidden="true" />

      <CvHeader fullName={fullName} jobTitle={jobTitle} />

      <div className="golden-charcoal__main-timeline">
        {hasProfile ? (
          <section className="golden-charcoal__main-section">
            <div className="golden-charcoal__section-heading">
              <span className="golden-charcoal__section-icon">
                <UserRound className="h-4 w-4" strokeWidth={2} />
              </span>
              <h2 className="golden-charcoal__section-title">About Me</h2>
            </div>
            <p className="golden-charcoal__about-text">{profile}</p>
          </section>
        ) : null}

        <section className="golden-charcoal__main-section">
          <div className="golden-charcoal__section-heading">
            <span className="golden-charcoal__section-icon">
              <Briefcase className="h-4 w-4" strokeWidth={2} />
            </span>
            <h2 className="golden-charcoal__section-title">Job Experience</h2>
          </div>
          <WorkExperience experience={experience} />
        </section>
      </div>
    </div>
  );
}
