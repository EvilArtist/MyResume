import type { ReactNode } from 'react';

interface SectionHeadingProps {
  title: string;
  icon: ReactNode;
  variant?: 'sidebar' | 'main';
}

export function SectionHeading({
  title,
  icon,
  variant = 'main',
}: SectionHeadingProps) {
  const titleColor =
    variant === 'sidebar' ? 'text-[var(--cv-accent)]' : 'text-gray-900';

  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--cv-accent)] text-gray-900">
        {icon}
      </span>
      <h2 className={`shrink-0 text-sm font-bold ${titleColor}`}>{title}</h2>
      <div
        className={`h-px flex-1 ${
          variant === 'sidebar' ? 'bg-gray-600' : 'bg-gray-300'
        }`}
      />
    </div>
  );
}
