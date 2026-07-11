import type { CvData } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';
import { SplitEntry } from './SplitEntry';

interface WorkExperienceSectionProps {
  experience: CvData['experience'];
}

function formatYearRange(startYear: number, endYear: number | null): string {
  return `${startYear} — ${endYear ?? 'Present'}`;
}

export function WorkExperienceSection({ experience }: WorkExperienceSectionProps) {
  if (experience.length === 0) {
    return null;
  }

  return (
    <section className="decker__section">
      <SectionHeading title="Work Experience" />

      {experience.map((item) => (
        <SplitEntry
          key={`${item.title}-${item.company}-${item.startYear}`}
          dates={formatYearRange(item.startYear, item.endYear)}
          location={item.location}
          title={item.title}
          organization={item.company}
          summary={item.summary}
          highlights={item.highlights}
        />
      ))}
    </section>
  );
}
