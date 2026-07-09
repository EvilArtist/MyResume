import { Plus, Trash2 } from 'lucide-react';
import type { CertificationItem, CvData } from '../../../types/cv';
import type { CvFormFieldErrors } from '@/lib/validation/cvFormValidation';
import { FormField, TextInput } from '../FormField';

interface CertificationsFormSectionProps {
  data: CvData;
  onChange: (updater: (current: CvData) => CvData) => void;
  errors?: CvFormFieldErrors['certifications'];
}

const emptyCertification: CertificationItem = {
  name: '',
  organization: '',
};

export function CertificationsFormSection({
  data,
  onChange,
  errors,
}: CertificationsFormSectionProps) {
  return (
    <div className="space-y-4">
      {data.certifications.map((item, index) => (
        <div
          key={`certification-${index}`}
          className="space-y-3 rounded-md border border-gray-200 p-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
              Certification {index + 1}
            </p>
            <button
              type="button"
              aria-label={`Remove certification ${index + 1}`}
              onClick={() =>
                onChange((current) => ({
                  ...current,
                  certifications: current.certifications.filter((_, i) => i !== index),
                }))
              }
              className="rounded p-1 text-gray-500 transition hover:bg-gray-100 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          <FormField label="Name" error={errors?.[index]?.name}>
            <TextInput
              value={item.name}
              hasError={Boolean(errors?.[index]?.name)}
              onChange={(event) =>
                onChange((current) => ({
                  ...current,
                  certifications: current.certifications.map((entry, i) =>
                    i === index ? { ...entry, name: event.target.value } : entry,
                  ),
                }))
              }
            />
          </FormField>

          <FormField label="Organization" error={errors?.[index]?.organization}>
            <TextInput
              value={item.organization}
              hasError={Boolean(errors?.[index]?.organization)}
              onChange={(event) =>
                onChange((current) => ({
                  ...current,
                  certifications: current.certifications.map((entry, i) =>
                    i === index
                      ? { ...entry, organization: event.target.value }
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
            certifications: [...current.certifications, { ...emptyCertification }],
          }))
        }
        className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-gray-300 px-3 py-2 text-sm text-gray-700 transition hover:border-gray-400 hover:bg-gray-50"
      >
        <Plus className="h-4 w-4" />
        Add certification
      </button>
    </div>
  );
}
