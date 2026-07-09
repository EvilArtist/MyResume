'use client';

import Link from 'next/link';
import { use } from 'react';
import { EditDrawer } from '@/components/editor/EditDrawer';
import { FloatingEditControls } from '@/components/editor/FloatingEditControls';
import { ShareControls } from '@/components/cv/ShareControls';
import { useCvData } from '@/hooks/useCvData';
import { useCvEditor } from '@/hooks/useCvEditor';
import { renderTemplate } from '@/templates';
import type { CvData, ThemeConfig } from '@/types/cv';

interface CvEditorPageProps {
  params: Promise<{ id: string }>;
}

export default function CvEditorPage({ params }: CvEditorPageProps) {
  const { id: cvId } = use(params);
  const { data, theme, loading, error, setData, setTheme, shareToken } =
    useCvData(cvId);
  const editor = useCvEditor(cvId, data, theme, {
    onSaved: (savedData: CvData, savedTheme: ThemeConfig) => {
      setData(savedData);
      setTheme(savedTheme);
    },
  });

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 text-sm text-gray-600">
        Loading CV...
      </div>
    );
  }

  if (error || !data || !theme) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 text-sm text-red-600">
        {error ?? 'Unable to load CV data.'}
      </div>
    );
  }

  const displayData = editor.displayData ?? data;
  const displayTheme = editor.displayTheme ?? theme;

  return (
    <>
      <div className="fixed left-4 top-4 z-40">
        <Link
          href="/dashboard"
          className="rounded bg-white px-3 py-2 text-sm text-gray-700 shadow hover:bg-gray-50"
        >
          Back to dashboard
        </Link>
      </div>

      {renderTemplate(displayTheme.templateId, {
        data: displayData,
        theme: displayTheme,
      })}

      <ShareControls cvId={cvId} initialShareToken={shareToken} />

      <FloatingEditControls
        isEditing={editor.isEditing}
        isSaving={editor.isSaving}
        onEdit={editor.startEdit}
        onSave={() => void editor.save()}
        onClose={editor.closeEdit}
      />

      {editor.isEditing && editor.draftData && editor.draftTheme ? (
        <EditDrawer
          isOpen={editor.isEditing}
          draftData={editor.draftData}
          draftTheme={editor.draftTheme}
          saveError={editor.saveError}
          onClose={editor.closeEdit}
          onDataChange={editor.updateDraftData}
          onThemeChange={editor.updateDraftTheme}
        />
      ) : null}
    </>
  );
}
