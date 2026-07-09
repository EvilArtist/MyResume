import type { SkillItem } from '../../../types/cv';

interface SkillsSectionProps {
  skills: SkillItem[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const visibleSkills = skills.filter((skill) => skill.name.trim().length > 0);

  if (visibleSkills.length === 0) {
    return null;
  }

  return (
    <section className="slate-gold__sidebar-section">
      <h2 className="slate-gold__sidebar-heading">Skills</h2>
      <ul className="slate-gold__bullet-list">
        {visibleSkills.map((skill) => (
          <li key={skill.name}>{skill.name}</li>
        ))}
      </ul>
    </section>
  );
}
