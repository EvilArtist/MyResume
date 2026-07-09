import type { CvData } from '../../../types/cv';
import { EducationSection } from './EducationSection';
import { ExperienceSection } from './ExperienceSection';

interface MainContentProps {
  experience: CvData['experience'];
  education: CvData['education'];
}

export function MainContent({ experience, education }: MainContentProps) {
  return (
    <div className="slate-gold__main">
      <ExperienceSection experience={experience} />
      <EducationSection education={education} />
    </div>
  );
}
