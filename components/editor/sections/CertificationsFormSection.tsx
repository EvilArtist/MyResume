import { Plus, Trash2 } from 'lucide-react';
import type { CertificationItem, CvData } from '../../../types/cv';
import { FormField, TextInput } from '../FormField';

interface CertificationsFormSectionProps {
  data: CvData;
  onChange: (updater: (current: CvData) => CvData) => void;
}

const emptyCertification: CertificationItem = {
  name: '',
  organization: '',
};

export function CertificationsFormSection({
  data,
  onChange,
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

          <FormField label="Name">
            <TextInput
              value={item.name}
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

          <FormField label="Organization">
            <TextInput
              value={item.organization}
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
