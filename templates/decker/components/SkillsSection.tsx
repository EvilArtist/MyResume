import type { CvData } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';

interface SkillsSectionProps {
  skills: CvData['skills'];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const visibleSkills = skills.filter((skill) => skill.name.trim().length > 0);

  if (visibleSkills.length === 0) {
    return null;
  }

  return (
    <section className="decker__section">
      <SectionHeading title="Skills" />

      <div className="decker__skills-grid">
        {visibleSkills.map((skill) => (
          <span key={skill.name} className="decker__skill-item">
            {skill.name}
          </span>
        ))}
      </div>
    </section>
  );
}
