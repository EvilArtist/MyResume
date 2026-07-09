import { Plus, Trash2 } from 'lucide-react';
import type { CvData } from '../../../types/cv';
import type { CvFormFieldErrors } from '@/lib/validation/cvFormValidation';
import { FormField, TextInput } from '../FormField';

interface EducationFormSectionProps {
  data: CvData;
  onChange: (updater: (current: CvData) => CvData) => void;
  errors?: CvFormFieldErrors['education'];
}

const emptyEducation = {
  startYear: new Date().getFullYear(),
  endYear: new Date().getFullYear(),
  degree: '',
  institution: '',
};

export function EducationFormSection({
  data,
  onChange,
  errors,
}: EducationFormSectionProps) {
  return (
    <div className="space-y-4">
      {data.education.map((item, index) => (
        <div
          key={`education-${index}`}
          className="space-y-3 rounded-md border border-gray-200 p-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
              Education {index + 1}
            </p>
            <button
              type="button"
              aria-label={`Remove education ${index + 1}`}
              onClick={() =>
                onChange((current) => ({
                  ...current,
                  education: current.education.filter((_, i) => i !== index),
                }))
              }
              className="rounded p-1 text-gray-500 transition hover:bg-gray-100 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <FormField label="Start year">
              <TextInput
                type="number"
                value={item.startYear}
                onChange={(event) =>
                  onChange((current) => ({
                    ...current,
                    education: current.education.map((entry, i) =>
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
                value={item.endYear}
                onChange={(event) =>
                  onChange((current) => ({
                    ...current,
                    education: current.education.map((entry, i) =>
                      i === index
                        ? { ...entry, endYear: Number(event.target.value) }
                        : entry,
                    ),
                  }))
                }
              />
            </FormField>
          </div>

          <FormField label="Degree" error={errors?.[index]?.degree}>
            <TextInput
              value={item.degree}
              hasError={Boolean(errors?.[index]?.degree)}
              onChange={(event) =>
                onChange((current) => ({
                  ...current,
                  education: current.education.map((entry, i) =>
                    i === index ? { ...entry, degree: event.target.value } : entry,
                  ),
                }))
              }
            />
          </FormField>

          <FormField label="Institution" error={errors?.[index]?.institution}>
            <TextInput
              value={item.institution}
              hasError={Boolean(errors?.[index]?.institution)}
              onChange={(event) =>
                onChange((current) => ({
                  ...current,
                  education: current.education.map((entry, i) =>
                    i === index
                      ? { ...entry, institution: event.target.value }
                      : entry,
                  ),
                }))
              }
            />
          </FormField>
        </div>
      ))}

      <button
        type="button"
        onClick={() =>
          onChange((current) => ({
            ...current,
            education: [...current.education, { ...emptyEducation }],
          }))
        }
        className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-gray-300 px-3 py-2 text-sm text-gray-700 transition hover:border-gray-400 hover:bg-gray-50"
      >
        <Plus className="h-4 w-4" />
        Add education
      </button>
    </div>
  );
}
