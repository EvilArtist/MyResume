import { Plus } from 'lucide-react';
import { useState } from 'react';
import type { CvData } from '../../../types/cv';
import { EditorAccordionItem } from '../EditorAccordionItem';
import { truncateText } from '../editorUtils';
import type { CvFormFieldErrors } from '@/lib/validation/cvFormValidation';
import { FormField, TextArea, TextInput } from '../FormField';

interface ExperienceFormSectionProps {
  data: CvData;
  onChange: (updater: (current: CvData) => CvData) => void;
  errors?: CvFormFieldErrors['experience'];
}

const emptyExperience = {
  startYear: new Date().getFullYear(),
  endYear: null as number | null,
  title: '',
  company: '',
  location: '',
  summary: '',
  highlights: [''],
};

function highlightsToText(highlights: string[]): string {
  return highlights.join('\n');
}

function textToHighlights(text: string): string[] {
  if (!text) {
    return [];
  }

  return text.split('\n');
}

function formatYearRange(startYear: number, endYear: number | null): string {
  return `${startYear}-${endYear ?? 'Present'}`;
}

export function ExperienceFormSection({
  data,
  onChange,
  errors,
}: ExperienceFormSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {data.experience.map((item, index) => {
        const isOpen = openIndex === index;
        const header = `${formatYearRange(item.startYear, item.endYear)}: ${truncateText(item.title, 24)}`;

        return (
          <EditorAccordionItem
            key={`experience-${index}`}
            header={header}
            isOpen={isOpen}
            onToggle={() => setOpenIndex(isOpen ? null : index)}
            onRemove={() => {
              onChange((current) => ({
                ...current,
                experience: current.experience.filter((_, i) => i !== index),
              }));
              setOpenIndex((current) =>
                current === index ? null : current !== null && current > index ? current - 1 : current,
              );
            }}
            removeLabel={`Remove experience ${index + 1}`}
          >
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Start year">
                <TextInput
                  type="number"
                  value={item.startYear}
                  onChange={(event) =>
                    onChange((current) => ({
                      ...current,
                      experience: current.experience.map((entry, i) =>
                        i === index
                          ? { ...entry, startYear: Number(event.target.value) }
                          : entry,
                      ),
                    }))
                  }
                />
              </FormField>

              <FormField label="End year">
                <TextInput
                  type="number"
                  value={item.endYear ?? ''}
                  placeholder="Present"
                  onChange={(event) =>
                    onChange((current) => ({
                      ...current,
                      experience: current.experience.map((entry, i) =>
                        i === index
                          ? {
                              ...entry,
                              endYear: event.target.value
                                ? Number(event.target.value)
                                : null,
                            }
                          : entry,
                      ),
                    }))
                  }
                />
              </FormField>
            </div>

            <FormField label="Title" error={errors?.[index]?.title}>
              <TextInput
                value={item.title}
                hasError={Boolean(errors?.[index]?.title)}
                onChange={(event) =>
                  onChange((current) => ({
                    ...current,
                    experience: current.experience.map((entry, i) =>
                      i === index ? { ...entry, title: event.target.value } : entry,
                    ),
                  }))
                }
              />
            </FormField>

            <FormField label="Company" error={errors?.[index]?.company}>
              <TextInput
                value={item.company}
                hasError={Boolean(errors?.[index]?.company)}
                onChange={(event) =>
                  onChange((current) => ({
                    ...current,
                    experience: current.experience.map((entry, i) =>
                      i === index ? { ...entry, company: event.target.value } : entry,
                    ),
                  }))
                }
              />
            </FormField>

            <FormField label="Location">
              <TextInput
                value={item.location}
                onChange={(event) =>
                  onChange((current) => ({
                    ...current,
                    experience: current.experience.map((entry, i) =>
                      i === index
                        ? { ...entry, location: event.target.value }
                        : entry,
                    ),
                  }))
                }
              />
            </FormField>

            <FormField label="Summary" error={errors?.[index]?.summary}>
              <TextArea
                value={item.summary}
                hasError={Boolean(errors?.[index]?.summary)}
                onChange={(event) =>
                  onChange((current) => ({
                    ...current,
                    experience: current.experience.map((entry, i) =>
                      i === index ? { ...entry, summary: event.target.value } : entry,
                    ),
                  }))
                }
              />
            </FormField>

            <FormField label="Highlights (one per line)">
              <TextArea
                value={highlightsToText(item.highlights)}
                onChange={(event) =>
                  onChange((current) => ({
                    ...current,
                    experience: current.experience.map((entry, i) =>
                      i === index
                        ? {
                            ...entry,
                            highlights: textToHighlights(event.target.value),
                          }
                        : entry,
                    ),
                  }))
                }
              />
            </FormField>
          </EditorAccordionItem>
        );
      })}

      <button
        type="button"
        onClick={() => {
          onChange((current) => ({
            ...current,
            experience: [...current.experience, { ...emptyExperience }],
          }));
          setOpenIndex(data.experience.length);
        }}
        className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-gray-300 px-3 py-2 text-sm text-gray-700 transition hover:border-gray-400 hover:bg-gray-50"
      >
        <Plus className="h-4 w-4" />
        Add experience
      </button>
    </div>
  );
}
