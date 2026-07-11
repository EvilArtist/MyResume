'use client';

import { TemplateGalleryGrid } from '@/components/cv/TemplateGalleryGrid';
import {
  TEMPLATE_OPTIONS,
} from '@/components/profile/themeUtils';
import type { CvData, TemplateId } from '@/types/cv';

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
  return (
    <section className="relative z-10 px-4 py-10 pb-32">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-2 text-center text-lg font-semibold text-gray-800">
          Template gallery
        </h2>
        <p className="mb-6 text-center text-sm text-gray-500">
          Click a template to preview it above
        </p>

        <TemplateGalleryGrid
          data={data}
          templates={TEMPLATE_OPTIONS}
          selectedTemplateId={activeTemplateId}
          onSelect={onSelect}
        />
      </div>
    </section>
  );
}
