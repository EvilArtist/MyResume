import { GraduationCap, UserRound } from 'lucide-react';
import type { CvData } from '../../../types/cv';
import { ExperienceTimeline } from './ExperienceTimeline';
import { SectionHeading } from './SectionHeading';

interface MainContentProps {
  profile: CvData['profile'];
  education: CvData['education'];
  experience: CvData['experience'];
}

export function MainContent({
  profile,
  education,
  experience,
}: MainContentProps) {
  const hasProfile = profile.trim().length > 0;
  const hasEducation = education.length > 0;

  return (
    <div className="bg-white px-6 py-8 lg:px-8 lg:py-10 print:px-8 print:py-10">
      {hasProfile ? (
        <section className="mb-10">
          <SectionHeading
            title="Profile"
            icon={<UserRound className="h-4 w-4" strokeWidth={2} />}
          />
          <p className="text-sm leading-7 text-gray-700">{profile}</p>
        </section>
      ) : null}

      <ExperienceTimeline experience={experience} />

      {hasEducation ? (
        <section>
          <SectionHeading
            title="Education"
            icon={<GraduationCap className="h-4 w-4" strokeWidth={2} />}
          />
          <div className="space-y-6">
            {education.map((item) => (
              <div key={`${item.degree}-${item.startYear}`}>
                <p className="text-sm font-bold text-gray-900">{item.degree}</p>
                <p className="mt-1 text-sm text-gray-700">{item.institution}</p>
                <p className="mt-1 text-xs text-gray-500">
                  {item.startYear} - {item.endYear}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
