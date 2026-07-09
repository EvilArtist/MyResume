'use client';

import { ScaledCvPreview } from '@/components/profile/ScaledCvPreview';
import {
  TEMPLATE_OPTIONS,
  buildThemeForTemplate,
} from '@/components/profile/themeUtils';
import type { CvData, TemplateId } from '@/types/cv';

const MAX_TEMPLATES = 16;

interface TemplateGalleryProps {
  data: CvData;
  activeTemplateId: TemplateId;
  onSelect: (templateId: TemplateId) => void;
}

export function TemplateGallery({
  data,
  activeTemplateId,
  onSelect,
}: TemplateGalleryProps) {
  const templates = TEMPLATE_OPTIONS.slice(0, MAX_TEMPLATES);

  return (
    <section className="relative z-10 bg-gray-100 px-4 py-10 pb-32">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-2 text-center text-lg font-semibold text-gray-800">
          Template gallery
        </h2>
        <p className="mb-6 text-center text-sm text-gray-500">
          Click a template to preview it above
        </p>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {templates.map((template) => {
            const isActive = activeTemplateId === template.id;
            const theme = buildThemeForTemplate(template.id);

            return (
              <button
                key={template.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelect(template.id)}
                className={[
                  'group flex flex-col overflow-hidden rounded-xl border bg-white text-left shadow-sm transition-all',
                  'hover:border-gray-300 hover:shadow-md',
                  isActive
                    ? 'border-gray-900 ring-2 ring-gray-900 ring-offset-2'
                    : 'border-gray-200',
                ].join(' ')}
              >
                <div className="pointer-events-none p-2">
                  <ScaledCvPreview
                    data={data}
                    theme={theme}
                    containerFill={0.92}
                  />
                </div>
                <span
                  className={[
                    'border-t px-3 py-2 text-xs font-medium transition-colors',
                    isActive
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
      </div>
    </section>
  );
}
