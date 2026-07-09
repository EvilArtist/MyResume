import { Plus } from 'lucide-react';
import { useState } from 'react';
import type { CvData, SkillItem } from '../../../types/cv';
import { EditorAccordionItem } from '../EditorAccordionItem';
import { truncateText } from '../editorUtils';
import type { CvFormFieldErrors } from '@/lib/validation/cvFormValidation';
import { FormField, TextInput } from '../FormField';
import { SkillLevelPicker } from '../SkillLevelPicker';

interface SkillsFormSectionProps {
  data: CvData;
  onChange: (updater: (current: CvData) => CvData) => void;
  errors?: CvFormFieldErrors['skills'];
}

const emptySkill: SkillItem = {
  name: '',
  level: 1,
};

export function SkillsFormSection({
  data,
  onChange,
  errors,
}: SkillsFormSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {data.skills.map((item, index) => {
        const isOpen = openIndex === index;
        const header = (
          <span className="flex min-w-0 flex-1 items-center justify-between gap-3">
            <span className="truncate">{truncateText(item.name, 20)}</span>
            <span className="shrink-0 text-gray-500">Level {item.level}</span>
          </span>
        );

        return (
          <EditorAccordionItem
            key={`skill-${index}`}
            header={header}
            isOpen={isOpen}
            onToggle={() => setOpenIndex(isOpen ? null : index)}
            onRemove={() => {
              onChange((current) => ({
                ...current,
                skills: current.skills.filter((_, i) => i !== index),
              }));
              setOpenIndex((current) =>
                current === index ? null : current !== null && current > index ? current - 1 : current,
              );
            }}
            removeLabel={`Remove skill ${index + 1}`}
          >
            <FormField label="Name" error={errors?.[index]?.name}>
              <TextInput
                value={item.name}
                hasError={Boolean(errors?.[index]?.name)}
                onChange={(event) =>
                  onChange((current) => ({
                    ...current,
                    skills: current.skills.map((entry, i) =>
                      i === index ? { ...entry, name: event.target.value } : entry,
                    ),
                  }))
                }
              />
            </FormField>

            <SkillLevelPicker
              level={item.level}
              onChange={(level) =>
                onChange((current) => ({
                  ...current,
                  skills: current.skills.map((entry, i) =>
                    i === index ? { ...entry, level } : entry,
                  ),
                }))
              }
            />
          </EditorAccordionItem>
        );
      })}

      <button
        type="button"
        onClick={() => {
          onChange((current) => ({
            ...current,
            skills: [...current.skills, { ...emptySkill }],
          }));
          setOpenIndex(data.skills.length);
        }}
        className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-gray-300 px-3 py-2 text-sm text-gray-700 transition hover:border-gray-400 hover:bg-gray-50"
      >
        <Plus className="h-4 w-4" />
        Add skill
      </button>
    </div>
  );
}
