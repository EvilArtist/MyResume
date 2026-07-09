import type { CvData } from '../../../types/cv';

interface WorkExperienceProps {
  experience: CvData['experience'];
}

function formatYearRange(startYear: number, endYear: number | null): string {
  return `${startYear} - ${endYear ?? 'Present'}`;
}

export function WorkExperience({ experience }: WorkExperienceProps) {
  if (experience.length === 0) {
    return null;
  }

  return (
    <div>
      {experience.map((item) => {
        const visibleHighlights = item.highlights.filter(
          (highlight) => highlight.trim().length > 0,
        );
        const companyLine = [item.company, item.location]
          .filter((value) => value.trim().length > 0)
          .join(' / ');

        return (
          <article
            key={`${item.title}-${item.startYear}`}
            className="golden-charcoal__job-item golden-charcoal__item"
          >
            <div className="golden-charcoal__job-header">
              <h3 className="golden-charcoal__job-title">{item.title}</h3>
              <span className="golden-charcoal__job-dates">
                {formatYearRange(item.startYear, item.endYear)}
              </span>
            </div>
            {companyLine ? (
              <p className="golden-charcoal__job-company">{companyLine}</p>
            ) : null}
            {item.summary.trim() ? (
              <p className="golden-charcoal__job-summary">{item.summary}</p>
            ) : null}
            {visibleHighlights.length > 0 ? (
              <ul className="golden-charcoal__job-highlights">
                {visibleHighlights.map((highlight, highlightIndex) => (
                  <li key={highlightIndex}>{highlight}</li>
                ))}
              </ul>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
