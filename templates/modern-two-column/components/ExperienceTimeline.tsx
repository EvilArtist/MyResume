import { FlaskConical } from 'lucide-react';
import type { ExperienceItem } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';

interface ExperienceTimelineProps {
  experience: ExperienceItem[];
}

function formatYearRange(startYear: number, endYear: number | null): string {
  return `${startYear} - ${endYear ?? 'Present'}`;
}

export function ExperienceTimeline({ experience }: ExperienceTimelineProps) {
  if (experience.length === 0) {
    return null;
  }

  return (
    <section className="bg-white px-6 py-10 lg:px-8 print:px-8">
      <SectionHeading
        title="Work Experience"
        icon={<FlaskConical className="h-4 w-4" />}
      />

      <div className="relative">
        {experience.map((item, index) => {
          const visibleHighlights = item.highlights.filter(
            (highlight) => highlight.trim().length > 0,
          );
          const companyLine = [item.company, item.location]
            .filter((value) => value.trim().length > 0)
            .join(' | ');

          return (
            <article
              key={`${item.title}-${item.startYear}`}
              className={`relative grid grid-cols-1 gap-4 py-8 md:grid-cols-[96px_24px_1fr] print:grid-cols-[96px_24px_1fr] ${
                index < experience.length - 1 ? 'border-b border-gray-200' : ''
              }`}
            >
              <p className="text-xs font-medium text-gray-600 md:text-right md:pt-1 print:text-right print:pt-1">
                {formatYearRange(item.startYear, item.endYear)}
              </p>

              <div className="relative hidden md:flex md:justify-center print:flex print:justify-center">
                <span className="absolute top-4 h-full w-px bg-gray-300" />
                <span className="relative z-10 mt-1 h-3 w-3 rounded-full border-2 border-[var(--cv-accent)] bg-white" />
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide text-gray-900">
                  {item.title}
                </h3>
                {companyLine ? (
                  <p className="mt-1 text-xs text-gray-700">{companyLine}</p>
                ) : null}
                {item.summary.trim() ? (
                  <p className="mt-4 text-justify text-xs leading-6 text-gray-700">
                    {item.summary}
                  </p>
                ) : null}
                {visibleHighlights.length > 0 ? (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-xs leading-6 text-gray-700">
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
