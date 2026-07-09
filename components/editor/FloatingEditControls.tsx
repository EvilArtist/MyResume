import { Pencil, Save, X } from 'lucide-react';

interface FloatingEditControlsProps {
  isEditing: boolean;
  isSaving: boolean;
  onEdit: () => void;
  onSave: () => void;
  onClose: () => void;
}

export function FloatingEditControls({
  isEditing,
  isSaving,
  onEdit,
  onSave,
  onClose,
}: FloatingEditControlsProps) {
  return (
    <div className="fixed bottom-6 right-6 z-30 flex flex-col items-end gap-3 print:hidden">
      {isEditing ? (
        <>
          <button
            type="button"
            onClick={onSave}
            disabled={isSaving}
            aria-label="Save changes"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-white shadow-lg transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close editor"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg ring-1 ring-gray-200 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <X className="h-5 w-5" />
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit CV"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-white shadow-lg transition hover:bg-gray-800"
        >
          <Pencil className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
