import type { CvData } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';

interface WorkExperienceProps {
  experience: CvData['experience'];
}

function formatYearRange(startYear: number, endYear: number | null): string {
  return `${startYear} – ${endYear ?? 'Present'}`;
}

export function WorkExperience({ experience }: WorkExperienceProps) {
  if (experience.length === 0) {
    return null;
  }

  return (
    <section className="classic-single-column__section">
      <SectionHeading title="Work Experience" />

      {experience.map((item) => {
        const visibleHighlights = item.highlights.filter(
          (highlight) => highlight.trim().length > 0,
        );

        return (
          <article
            key={`${item.title}-${item.company}-${item.startYear}`}
            className="classic-single-column__job-item"
          >
            <div className="classic-single-column__job-header">
              {item.company.trim() ? (
                <h3 className="classic-single-column__job-company">{item.company}</h3>
              ) : null}
              <span className="classic-single-column__job-dates">
                {formatYearRange(item.startYear, item.endYear)}
              </span>
            </div>

            {item.title.trim() ? (
              <p className="classic-single-column__job-title">{item.title}</p>
            ) : null}

            {item.summary.trim() ? (
              <p className="classic-single-column__job-summary">{item.summary}</p>
            ) : null}

            {visibleHighlights.length > 0 ? (
              <ul className="classic-single-column__job-highlights">
                {visibleHighlights.map((highlight, highlightIndex) => (
                  <li key={highlightIndex}>{highlight}</li>
                ))}
              </ul>
            ) : null}
          </article>
        );
      })}
    </section>
  );
}
