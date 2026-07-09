import { GraduationCap, Settings, UserRound } from 'lucide-react';
import type { CvData } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';
import { SkillRating } from './SkillRating';

interface CvSidebarProps {
  profile: CvData['profile'];
  education: CvData['education'];
  skills: CvData['skills'];
}

export function CvSidebar({ profile, education, skills }: CvSidebarProps) {
  const hasProfile = profile.trim().length > 0;
  const hasEducation = education.length > 0;
  const hasSkills = skills.length > 0;

  return (
    <aside className="bg-[var(--cv-sidebar-bg)] px-6 py-10 lg:px-8 print:px-8">
      {hasProfile ? (
        <section className="mb-10">
          <SectionHeading title="Profile" icon={<UserRound className="h-4 w-4" />} />
          <p className="text-justify text-xs leading-6 text-gray-700">{profile}</p>
        </section>
      ) : null}

      {hasEducation ? (
        <section className="mb-10">
          <SectionHeading
            title="Education"
            icon={<GraduationCap className="h-4 w-4" />}
          />
          <div className="space-y-5">
            {education.map((item) => (
              <div key={`${item.degree}-${item.startYear}`}>
                <p className="text-xs text-gray-600">
                  {item.startYear} - {item.endYear}
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wide text-gray-900">
                  {item.degree}
                </p>
                <p className="mt-1 text-xs italic text-gray-700">
                  {item.institution}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {hasSkills ? (
        <section>
          <SectionHeading title="Skills" icon={<Settings className="h-4 w-4" />} />
          <div className="space-y-3">
            {skills.map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="flex items-center justify-between gap-4"
              >
                <span className="text-xs font-medium uppercase tracking-wide text-gray-800">
                  {skill.name}
                </span>
                <SkillRating level={skill.level} />
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </aside>
  );
}
