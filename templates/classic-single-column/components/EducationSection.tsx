import type { CvData } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';

interface EducationSectionProps {
  education: CvData['education'];
}

function formatEducationLine(item: CvData['education'][number]): string {
  return [item.degree, item.institution]
    .map((value) => value.trim())
    .filter((value) => value.length > 0)
    .join(', ');
}

function formatEducationDate(item: CvData['education'][number]): string {
  if (item.endYear) {
    return String(item.endYear);
  }

  if (item.startYear) {
    return String(item.startYear);
  }

  return '';
}

export function EducationSection({ education }: EducationSectionProps) {
  if (education.length === 0) {
    return null;
  }

  return (
    <section className="classic-single-column__section">
      <SectionHeading title="Education" />

      {education.map((item, index) => {
        const degreeLine = formatEducationLine(item);
        const dateLine = formatEducationDate(item);

        return (
          <div
            key={`${item.institution}-${item.degree}-${index}`}
            className="classic-single-column__education-item"
          >
            {degreeLine ? (
              <p className="classic-single-column__education-degree">{degreeLine}</p>
            ) : null}
            {dateLine ? (
              <span className="classic-single-column__education-date">{dateLine}</span>
            ) : null}
          </div>
        );
      })}
    </section>
  );
}
