import type { ReactNode } from 'react';
import { ChevronDown, Trash2 } from 'lucide-react';

interface EditorAccordionItemProps {
  header: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  onRemove: () => void;
  removeLabel: string;
  children: ReactNode;
}

export function EditorAccordionItem({
  header,
  isOpen,
  onToggle,
  onRemove,
  removeLabel,
  children,
}: EditorAccordionItemProps) {
  return (
    <div className="overflow-hidden rounded-md border border-gray-200">
      <div className="flex items-center gap-2 bg-gray-50 px-2 py-2">
        <button
          type="button"
          onClick={onToggle}
          className="flex min-w-0 flex-1 items-center gap-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-800"
        >
          <ChevronDown
            className={`h-4 w-4 shrink-0 transition ${isOpen ? 'rotate-180' : ''}`}
          />
          <span className="min-w-0 flex-1">{header}</span>
        </button>
        <button
          type="button"
          aria-label={removeLabel}
          onClick={onRemove}
          className="shrink-0 rounded p-1 text-gray-500 transition hover:bg-gray-100 hover:text-red-600"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {isOpen ? <div className="space-y-3 p-3">{children}</div> : null}
    </div>
  );
}
