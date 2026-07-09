import type { CvData } from '../../../types/cv';

interface SkillsSectionProps {
  skills: CvData['skills'];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  if (skills.length === 0) {
    return null;
  }

  return (
    <section className="golden-charcoal__sidebar-section">
      <h2 className="golden-charcoal__sidebar-heading">Skills</h2>
      {skills.map((skill, index) => {
        const percentage = (skill.level / 5) * 100;

        return (
          <div
            key={`${skill.name}-${index}`}
            className="golden-charcoal__skill-item golden-charcoal__item"
          >
            <p className="golden-charcoal__skill-name">{skill.name}</p>
            <div className="golden-charcoal__skill-bar">
              <div
                className="golden-charcoal__skill-fill"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </section>
  );
}
