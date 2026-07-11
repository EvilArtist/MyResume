'use client';

import { useEffect, useState } from 'react';
import { TemplateGalleryGrid } from '@/components/cv/TemplateGalleryGrid';
import type { TemplateOption } from '@/components/profile/themeUtils';
import type { CvData, TemplateId } from '@/types/cv';

interface TemplatePickerModalProps {
  isOpen: boolean;
  data: CvData;
  templates: TemplateOption[];
  currentTemplateId: TemplateId;
  onClose: () => void;
  onApply: (templateId: TemplateId) => void;
}

export function TemplatePickerModal({
  isOpen,
  data,
  templates,
  currentTemplateId,
  onClose,
  onApply,
}: TemplatePickerModalProps) {
  const [pendingTemplateId, setPendingTemplateId] =
    useState<TemplateId>(currentTemplateId);

  useEffect(() => {
    if (isOpen) {
      setPendingTemplateId(currentTemplateId);
    }
  }, [currentTemplateId, isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        aria-label="Close template picker"
        className="fixed inset-0 z-[60] bg-black/40 print:hidden"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="template-picker-title"
        className="fixed inset-0 z-[60] flex flex-col bg-white md:inset-auto md:left-1/2 md:top-1/2 md:h-[90%] md:w-full md:max-w-5xl md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-xl md:shadow-xl"
      >
        <div className="shrink-0 border-b border-gray-200 px-4 py-3">
          <h2
            id="template-picker-title"
            className="text-base font-semibold text-gray-900"
          >
            Choose template
          </h2>
          <p className="mt-0.5 text-sm text-gray-500">
            Select a template, then click Apply
          </p>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
          <TemplateGalleryGrid
            key={isOpen ? 'open' : 'closed'}
            data={data}
            templates={templates}
            selectedTemplateId={pendingTemplateId}
            onSelect={setPendingTemplateId}
            showTagFilter
          />
        </div>

        <div className="flex shrink-0 items-center justify-end gap-2 border-t border-gray-200 bg-white px-4 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onApply(pendingTemplateId)}
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Apply
          </button>
        </div>
      </div>
    </>
  );
}
