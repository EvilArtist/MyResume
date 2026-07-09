import { Briefcase } from 'lucide-react';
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
    <section className="mb-10">
      <SectionHeading
        title="Experience"
        icon={<Briefcase className="h-4 w-4" strokeWidth={2} />}
      />

      <div className="relative pl-6">
        <span className="absolute bottom-2 left-[7px] top-2 w-px bg-gray-300" />

        <div className="space-y-8">
          {experience.map((item) => {
            const visibleHighlights = item.highlights.filter(
              (highlight) => highlight.trim().length > 0,
            );
            const companyLine = [item.company, item.location]
              .filter((value) => value.trim().length > 0)
              .join(' | ');

            return (
              <article key={`${item.title}-${item.startYear}`} className="relative">
                <span className="absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--cv-accent)] bg-white" />

                <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
                {companyLine ? (
                  <p className="mt-1 text-sm text-gray-700">{companyLine}</p>
                ) : null}
                <p className="mt-1 text-xs text-gray-500">
                  {formatYearRange(item.startYear, item.endYear)}
                </p>
                {item.summary.trim() ? (
                  <p className="mt-3 text-sm leading-7 text-gray-700">
                    {item.summary}
                  </p>
                ) : null}
                {visibleHighlights.length > 0 ? (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-gray-700">
                    {visibleHighlights.map((highlight, highlightIndex) => (
                      <li key={highlightIndex}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
