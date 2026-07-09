import type { EducationItem } from '../../../types/cv';
import { SectionHeading } from './SectionHeading';

interface EducationSectionProps {
  education: EducationItem[];
}

export function EducationSection({ education }: EducationSectionProps) {
  if (education.length === 0) {
    return null;
  }

  return (
    <section>
      <SectionHeading title="Education" />

      <div className="space-y-6">
        {education.map((item) => (
          <article
            key={`${item.degree}-${item.startYear}`}
            className="grid grid-cols-1 gap-3 md:grid-cols-[110px_1fr] print:grid-cols-[110px_1fr]"
          >
            <p className="text-xs text-gray-500">{item.endYear}</p>

            <div>
              <h3 className="text-sm font-bold text-gray-900">{item.degree}</h3>
              <p className="mt-1 text-xs italic text-gray-600">
                {item.institution}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
