'use client';

import { useMemo, useState } from 'react';
import { ScaledCvPreview } from '@/components/profile/ScaledCvPreview';
import {
  buildThemeForTemplate,
  type TemplateOption,
} from '@/components/profile/themeUtils';
import { TEMPLATE_TAG_INFO, TEMPLATE_TAGS, type TemplateTag } from '@/data/templateTags';
import type { CvData, TemplateId } from '@/types/cv';

const DEFAULT_MAX_TEMPLATES = 16;

interface TemplateGalleryGridProps {
  data: CvData;
  templates: TemplateOption[];
  selectedTemplateId: TemplateId;
  onSelect: (templateId: TemplateId) => void;
  maxTemplates?: number;
  showTagFilter?: boolean;
}

export function TemplateGalleryGrid({
  data,
  templates,
  selectedTemplateId,
  onSelect,
  maxTemplates = DEFAULT_MAX_TEMPLATES,
  showTagFilter = false,
}: TemplateGalleryGridProps) {
  const [activeTags, setActiveTags] = useState<TemplateTag[]>([]);

  const availableTags = useMemo(() => {
    const tagSet = new Set<TemplateTag>();
    for (const template of templates) {
      for (const tag of template.tags) {
        tagSet.add(tag);
      }
    }
    return TEMPLATE_TAGS.filter((tag) => tagSet.has(tag));
  }, [templates]);

  const visibleTemplates = useMemo(() => {
    const limited = templates.slice(0, maxTemplates);
    if (!showTagFilter || activeTags.length === 0) {
      return limited;
    }
    return limited.filter((template) =>
      template.tags.some((tag) => activeTags.includes(tag)),
    );
  }, [activeTags, maxTemplates, showTagFilter, templates]);

  function toggleTag(tag: TemplateTag) {
    setActiveTags((current) =>
      current.includes(tag)
        ? current.filter((item) => item !== tag)
        : [...current, tag],
    );
  }

  return (
    <div className="space-y-4">
      {showTagFilter && availableTags.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {availableTags.map((tag) => {
            const isActive = activeTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                title={TEMPLATE_TAG_INFO[tag]}
                aria-pressed={isActive}
                onClick={() => toggleTag(tag)}
                className={[
                  'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                  isActive
                    ? 'border-gray-900 bg-gray-900 text-white'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400',
                ].join(' ')}
              >
                {tag}
              </button>
            );
          })}
        </div>
      ) : null}

      {visibleTemplates.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">
          No templates match the selected tags.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {visibleTemplates.map((template) => {
            const isSelected = selectedTemplateId === template.id;
            const theme = buildThemeForTemplate(template.id);

            return (
              <button
                key={template.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(template.id)}
                className={[
                  'group flex flex-col overflow-hidden rounded-xl border bg-white text-left shadow-sm transition-all',
                  'hover:border-gray-300 hover:shadow-md',
                  isSelected
                    ? 'border-gray-900 ring-2 ring-gray-900 ring-offset-2'
                    : 'border-gray-200',
                ].join(' ')}
              >
                <div className="pointer-events-none relative p-2">
                  <ScaledCvPreview
                    data={data}
                    theme={theme}
                    containerFill={0.92}
                  />
                  {template.tags.length > 0 ? (
                    <div className="absolute inset-x-2 top-2 flex flex-wrap gap-1">
                      {template.tags.map((tag) => (
                        <span
                          key={tag}
                          title={TEMPLATE_TAG_INFO[tag] ?? tag}
                          className="rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-medium leading-tight text-white shadow-sm backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
                <span
                  className={[
                    'border-t px-3 py-2 text-xs font-medium transition-colors',
                    isSelected
                      ? 'border-gray-900 bg-gray-900 text-white'
                      : 'border-gray-100 text-gray-700 group-hover:bg-gray-50',
                  ].join(' ')}
                >
                  {template.label}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
