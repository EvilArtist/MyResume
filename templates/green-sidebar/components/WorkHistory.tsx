import type { ExperienceItem } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';

interface WorkHistoryProps {
  experience: ExperienceItem[];
}

function formatYearRange(startYear: number, endYear: number | null): string {
  return `${startYear} - ${endYear ?? 'Present'}`;
}

export function WorkHistory({ experience }: WorkHistoryProps) {
  if (experience.length === 0) {
    return null;
  }

  return (
    <section className="mb-10">
      <SectionHeading title="Work History" />

      <div className="space-y-8">
        {experience.map((item) => {
          const visibleHighlights = item.highlights.filter(
            (highlight) => highlight.trim().length > 0,
          );
          const companyLine = [item.company, item.location]
            .filter((value) => value.trim().length > 0)
            .join(', ');

          return (
            <article
              key={`${item.title}-${item.startYear}`}
              className="grid grid-cols-1 gap-3 md:grid-cols-[110px_1fr] print:grid-cols-[110px_1fr]"
            >
              <p className="text-xs text-gray-500">
                {formatYearRange(item.startYear, item.endYear)}
              </p>

              <div>
                <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
                {companyLine ? (
                  <p className="mt-1 text-xs italic text-gray-600">{companyLine}</p>
                ) : null}
                {item.summary.trim() ? (
                  <p className="mt-3 text-xs leading-6 text-gray-700">
                    {item.summary}
                  </p>
                ) : null}
                {visibleHighlights.length > 0 ? (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-6 text-gray-700">
                    {visibleHighlights.map((highlight, highlightIndex) => (
                      <li key={highlightIndex}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
