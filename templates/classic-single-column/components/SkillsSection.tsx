import type { CvData } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';

interface SkillsSectionProps {
  skills: CvData['skills'];
}

function splitIntoColumns<T>(items: T[], columnCount: number): T[][] {
  const columns: T[][] = Array.from({ length: columnCount }, () => []);
  items.forEach((item, index) => {
    columns[index % columnCount].push(item);
  });
  return columns;
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const visibleSkills = skills.filter((skill) => skill.name.trim().length > 0);

  if (visibleSkills.length === 0) {
    return null;
  }

  const columns = splitIntoColumns(visibleSkills, 3);

  return (
    <section className="classic-single-column__section">
      <SectionHeading title="Skills" />

      <div className="classic-single-column__skills-grid">
        {columns.map((column, columnIndex) => (
          <ul key={columnIndex} className="classic-single-column__skills-column">
            {column.map((skill) => (
              <li key={skill.name}>{skill.name}</li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
