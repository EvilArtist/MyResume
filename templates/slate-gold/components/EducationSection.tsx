import type { EducationItem } from '../../../types/cv';

interface EducationSectionProps {
  education: EducationItem[];
}

export function EducationSection({ education }: EducationSectionProps) {
  if (education.length === 0) {
    return null;
  }

  return (
    <section className="slate-gold__main-section">
      <h2 className="slate-gold__main-heading">Education</h2>

      {education.map((item) => {
        const degreeLine = [item.degree, item.endYear]
          .filter((value) =>
            typeof value === 'number' ? true : value.trim().length > 0,
          )
          .join(' | ');

        return (
          <article
            key={`${item.degree}-${item.startYear}`}
            className="slate-gold__education-item"
          >
            <p className="slate-gold__education-degree">{degreeLine}</p>
            {item.institution.trim() ? (
              <p className="slate-gold__education-school">{item.institution}</p>
            ) : null}
          </article>
        );
      })}
    </section>
  );
}
