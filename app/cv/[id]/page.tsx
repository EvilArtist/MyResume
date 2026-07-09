'use client';

import { use, useState } from 'react';
import { Download, Pencil, Share2 } from 'lucide-react';
import { BottomNavBar } from '@/components/navigation/BottomNavBar';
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
  const [shareOpen, setShareOpen] = useState(false);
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
      {renderTemplate(displayTheme.templateId, {
        data: displayData,
        theme: displayTheme,
      })}

      <ShareControls
        cvId={cvId}
        initialShareToken={shareToken}
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
      />

      <FloatingEditControls
        isEditing={editor.isEditing}
        isSaving={editor.isSaving}
        onSave={() => void editor.save()}
        onClose={editor.closeEdit}
      />

      <BottomNavBar
        items={[
          {
            id: 'edit',
            label: 'Edit',
            icon: <Pencil className="h-4 w-4" />,
            active: editor.isEditing,
            disabled: editor.isEditing,
            onClick: editor.startEdit,
          },
          {
            id: 'share',
            label: 'Share',
            icon: <Share2 className="h-4 w-4" />,
            active: shareOpen,
            onClick: () => setShareOpen((open) => !open),
          },
          {
            id: 'export',
            label: 'Export',
            icon: <Download className="h-4 w-4" />,
            onClick: () => window.print(),
          },
        ]}
      />

      {editor.isEditing && editor.draftData && editor.draftTheme ? (
        <EditDrawer
          isOpen={editor.isEditing}
          draftData={editor.draftData}
          draftTheme={editor.draftTheme}
          fieldErrors={editor.fieldErrors}
          onClose={editor.closeEdit}
          onDataChange={editor.updateDraftData}
          onThemeChange={editor.updateDraftTheme}
        />
      ) : null}
    </>
  );
}
