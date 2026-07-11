import type { CvData } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';
import { SplitEntry } from './SplitEntry';

interface EducationSectionProps {
  education: CvData['education'];
}

function formatYearRange(startYear: number, endYear: number): string {
  return `${startYear} — ${endYear}`;
}

export function EducationSection({ education }: EducationSectionProps) {
  if (education.length === 0) {
    return null;
  }

  return (
    <section className="decker__section">
      <SectionHeading title="Education" />

      {education.map((item, index) => (
        <SplitEntry
          key={`${item.institution}-${item.degree}-${index}`}
          dates={formatYearRange(item.startYear, item.endYear)}
          title={item.degree}
          organization={item.institution}
        />
      ))}
    </section>
  );
}
