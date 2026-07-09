'use client';

import { Plus, Trash2 } from 'lucide-react';
import { ScaledCvPreview } from '@/components/profile/ScaledCvPreview';
import type { CvData, ThemeConfig } from '@/types/cv';

interface ResumeCardProps {
  name: string;
  data: CvData;
  theme: ThemeConfig;
  onClick: () => void;
  onDelete?: () => void;
}

export function ResumeCard({
  name,
  data,
  theme,
  onClick,
  onDelete,
}: ResumeCardProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:border-gray-300 hover:shadow-md">
      <button
        type="button"
        onClick={onClick}
        className="flex flex-1 flex-col text-left"
      >
        <div className="bg-gray-50 p-3">
          <ScaledCvPreview data={data} theme={theme} />
        </div>
        <div className="border-t border-gray-100 px-4 py-3">
          <p className="truncate text-sm font-semibold text-gray-900">{name}</p>
          <p className="truncate text-xs text-gray-500">
            {data.fullName || 'Unnamed'}
          </p>
        </div>
      </button>

      {onDelete ? (
        <button
          type="button"
          aria-label={`Delete ${name}`}
          onClick={(event) => {
            event.stopPropagation();
            onDelete();
          }}
          className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 text-gray-500 opacity-0 shadow transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}

interface AddResumeCardProps {
  disabled?: boolean;
  onClick: () => void;
}

export function AddResumeCard({ disabled, onClick }: AddResumeCardProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="flex min-h-[220px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-white p-6 text-gray-500 transition hover:border-gray-400 hover:bg-gray-50 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
        <Plus className="h-6 w-6" />
      </div>
      <span className="text-sm font-medium">Add Resume</span>
    </button>
  );
}
