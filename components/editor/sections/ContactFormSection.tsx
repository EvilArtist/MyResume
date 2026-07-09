import { Plus, Trash2 } from 'lucide-react';
import type { CvData } from '../../../types/cv';
import {
  createContactId,
  guessContactTypeFromValue,
  OPTIONAL_CONTACT_FIELD_LABELS,
} from '../editorUtils';
import type { CvFormFieldErrors } from '@/lib/validation/cvFormValidation';
import { FormField, TextArea, TextInput } from '../FormField';

interface ContactFormSectionProps {
  data: CvData;
  onChange: (updater: (current: CvData) => CvData) => void;
  errors?: Pick<CvFormFieldErrors, 'phone' | 'email' | 'contactLinks'>;
}

export function ContactFormSection({
  data,
  onChange,
  errors,
}: ContactFormSectionProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-3 rounded-md border border-gray-200 p-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
          Required
        </p>

        <FormField label="Phone" error={errors?.phone}>
          <TextInput
            type="tel"
            value={data.contact.phone}
            hasError={Boolean(errors?.phone)}
            onChange={(event) =>
              onChange((current) => ({
                ...current,
                contact: { ...current.contact, phone: event.target.value },
              }))
            }
          />
        </FormField>

        <FormField label="Email" error={errors?.email}>
          <TextInput
            type="email"
            value={data.contact.email}
            hasError={Boolean(errors?.email)}
            onChange={(event) =>
              onChange((current) => ({
                ...current,
                contact: { ...current.contact, email: event.target.value },
              }))
            }
          />
        </FormField>

        <FormField label="Address">
          <TextArea
            value={data.contact.address}
            onChange={(event) =>
              onChange((current) => ({
                ...current,
                contact: { ...current.contact, address: event.target.value },
              }))
            }
          />
        </FormField>
      </div>

      {data.contact.links.map((item, index) => {
        const guessedType = guessContactTypeFromValue(item.value);

        return (
          <div
            key={item.id}
            className="space-y-3 rounded-md border border-gray-200 p-3"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
                {OPTIONAL_CONTACT_FIELD_LABELS[guessedType]}
              </p>
              <button
                type="button"
                aria-label={`Remove ${OPTIONAL_CONTACT_FIELD_LABELS[guessedType]} contact`}
                onClick={() =>
                  onChange((current) => ({
                    ...current,
                    contact: {
                      ...current.contact,
                      links: current.contact.links.filter((_, i) => i !== index),
                    },
                  }))
                }
                className="rounded p-1 text-gray-500 transition hover:bg-gray-100 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <FormField label="Value" error={errors?.contactLinks?.[index]}>
              <TextInput
                value={item.value}
                hasError={Boolean(errors?.contactLinks?.[index])}
                placeholder="URL, username, or phone number"
                onChange={(event) => {
                  const value = event.target.value;
                  const type = guessContactTypeFromValue(value);

                  onChange((current) => ({
                    ...current,
                    contact: {
                      ...current.contact,
                      links: current.contact.links.map((entry, i) =>
                        i === index ? { ...entry, value, type } : entry,
                      ),
                    },
                  }));
                }}
              />
            </FormField>
          </div>
        );
      })}

      <button
        type="button"
        onClick={() =>
          onChange((current) => ({
            ...current,
            contact: {
              ...current.contact,
              links: [
                ...current.contact.links,
                {
                  id: createContactId(),
                  type: 'website',
                  value: '',
                },
              ],
            },
          }))
        }
        className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-gray-300 px-3 py-2 text-sm text-gray-700 transition hover:border-gray-400 hover:bg-gray-50"
      >
        <Plus className="h-4 w-4" />
        Add link
      </button>
    </div>
  );
}
