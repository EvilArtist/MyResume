import type { CvData } from '../../../types/cv';
import { EducationSection } from './EducationSection';
import { WorkHistory } from './WorkHistory';

interface MainContentProps {
  profile: CvData['profile'];
  experience: CvData['experience'];
  education: CvData['education'];
}

export function MainContent({
  profile,
  experience,
  education,
}: MainContentProps) {
  const hasProfile = profile.trim().length > 0;

  return (
    <div className="bg-white px-6 py-8 lg:px-8 lg:py-10 print:px-8 print:py-10">
      {hasProfile ? (
        <section className="mb-10">
          <p className="text-sm leading-7 text-gray-700">{profile}</p>
        </section>
      ) : null}

      <WorkHistory experience={experience} />
      <EducationSection education={education} />
    </div>
  );
}
