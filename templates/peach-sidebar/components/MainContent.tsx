import type { CvData } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';

interface MainContentProps {
  education: CvData['education'];
  experience: CvData['experience'];
}

function formatYearRange(startYear: number, endYear: number | null): string {
  return `${startYear} - ${endYear ?? 'Present'}`;
}

export function MainContent({ education, experience }: MainContentProps) {
  const hasEducation = education.length > 0;
  const hasExperience = experience.length > 0;

  if (!hasEducation && !hasExperience) {
    return null;
  }

  return (
    <div className="bg-white px-8 py-10">
      {hasEducation ? (
        <section className="mb-10">
          <SectionHeading title="Education" />
          <div className="space-y-6">
            {education.map((item) => (
              <div key={`${item.degree}-${item.startYear}`}>
                <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                  {item.institution}
                </p>
                <p className="mt-1 text-sm text-gray-800">{item.degree}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {hasExperience ? (
        <section>
          <SectionHeading title="Experience" />
          <div>
            {experience.map((item, index) => {
              const visibleHighlights = item.highlights.filter(
                (highlight) => highlight.trim().length > 0,
              );
              const companyLine = [item.company, item.location]
                .filter((value) => value.trim().length > 0)
                .join(' & ');

              return (
                <div key={`${item.title}-${item.startYear}`}>
                  <article className={index === 0 ? '' : 'pt-8'}>
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-700">
                      {formatYearRange(item.startYear, item.endYear)}
                    </p>
                    {companyLine ? (
                      <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-gray-900">
                        {companyLine}
                      </p>
                    ) : null}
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
                  {index < experience.length - 1 ? (
                    <hr className="mt-8 border-t border-gray-200" />
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
