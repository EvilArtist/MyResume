import type { CvData } from '../../../types/cv';

interface EducationSectionProps {
  education: CvData['education'];
}

export function EducationSection({ education }: EducationSectionProps) {
  if (education.length === 0) {
    return null;
  }

  return (
    <section className="golden-charcoal__sidebar-section">
      <h2 className="golden-charcoal__sidebar-heading">Education</h2>
      {education.map((item) => (
        <div
          key={`${item.institution}-${item.startYear}`}
          className="golden-charcoal__education-item golden-charcoal__item"
        >
          <p className="golden-charcoal__education-school">{item.institution}</p>
          <p className="golden-charcoal__education-detail">
            {item.degree}
            <br />
            {item.startYear} - {item.endYear}
          </p>
        </div>
      ))}
    </section>
  );
}
