import { Save, X } from 'lucide-react';

interface FloatingEditControlsProps {
  isEditing: boolean;
  isSaving: boolean;
  onSave: () => void;
  onClose: () => void;
}

export function FloatingEditControls({
  isEditing,
  isSaving,
  onSave,
  onClose,
}: FloatingEditControlsProps) {
  if (!isEditing) {
    return null;
  }

  return (
    <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end gap-3 print:hidden">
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
    </div>
  );
}
