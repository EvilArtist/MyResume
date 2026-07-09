import type { ExperienceItem } from '../../../types/cv';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

function formatYearRange(startYear: number, endYear: number | null): string {
  return `${startYear} - ${endYear ?? 'Present'}`;
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  if (experience.length === 0) {
    return null;
  }

  return (
    <section className="slate-gold__main-section">
      <h2 className="slate-gold__main-heading">Experience</h2>

      {experience.map((item) => {
        const visibleHighlights = item.highlights.filter(
          (highlight) => highlight.trim().length > 0,
        );
        const companyLine = [item.company, item.location]
          .filter((value) => value.trim().length > 0)
          .join(', ');
        const metaParts = [companyLine, formatYearRange(item.startYear, item.endYear)]
          .filter((value) => value.length > 0)
          .join(' | ');

        return (
          <article
            key={`${item.title}-${item.startYear}`}
            className="slate-gold__job-item"
          >
            <h3 className="slate-gold__job-title">{item.title}</h3>
            {metaParts ? (
              <p className="slate-gold__job-meta">{metaParts}</p>
            ) : null}
            {item.summary.trim() ? (
              <p className="slate-gold__job-summary">{item.summary}</p>
            ) : null}
            {visibleHighlights.length > 0 ? (
              <ul className="slate-gold__job-highlights">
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
