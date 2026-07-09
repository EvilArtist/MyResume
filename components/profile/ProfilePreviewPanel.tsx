'use client';

import type { CvData, ThemeConfig } from '@/types/cv';
import { ProfileThemeSettingsGrid } from '@/components/profile/ProfileThemeSettingsGrid';
import { ScaledCvPreview } from '@/components/profile/ScaledCvPreview';

interface ProfilePreviewPanelProps {
  data: CvData;
  theme: ThemeConfig;
  onThemeChange: (updater: (current: ThemeConfig) => ThemeConfig) => void;
}

export function ProfilePreviewPanel({
  data,
  theme,
  onThemeChange,
}: ProfilePreviewPanelProps) {
  return (
    <div className="flex flex-col">
      <div className="bg-gray-50 p-4">
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-gray-500">
          Preview
        </p>
        <ScaledCvPreview data={data} theme={theme} />
      </div>

      <div className="p-4 pb-2">
        <ProfileThemeSettingsGrid theme={theme} onChange={onThemeChange} />
      </div>
    </div>
  );
}
