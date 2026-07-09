import type { CvData } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';
import { SkillBar } from './SkillBar';

interface CvSidebarProps {
  profile: CvData['profile'];
  skills: CvData['skills'];
}

export function CvSidebar({ profile, skills }: CvSidebarProps) {
  const hasProfile = profile.trim().length > 0;
  const hasSkills = skills.length > 0;

  if (!hasProfile && !hasSkills) {
    return null;
  }

  return (
    <aside className="rounded-tr-[2rem] rounded-br-[2rem] bg-[var(--cv-sidebar-bg)] px-8 py-10">
      {hasProfile ? (
        <section className="mb-10">
          <SectionHeading title="Profile summary" />
          <p className="text-sm leading-7 text-gray-700">{profile}</p>
        </section>
      ) : null}

      {hasSkills ? (
        <section>
          <SectionHeading title="Skills" />
          <div className="space-y-4">
            {skills.map((skill, index) => (
              <div key={`${skill.name}-${index}`}>
                <p className="mb-2 text-sm font-medium text-gray-800">
                  {skill.name}
                </p>
                <SkillBar level={skill.level} />
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </aside>
  );
}
