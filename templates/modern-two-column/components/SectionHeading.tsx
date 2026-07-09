import type { ReactNode } from 'react';

interface SectionHeadingProps {
  title: string;
  icon: ReactNode;
}

export function SectionHeading({ title, icon }: SectionHeadingProps) {
  return (
    <div className="mb-4 flex items-center justify-between border-b border-gray-300 pb-2">
      <h2 className="text-sm font-bold tracking-[0.2em] text-gray-900">
        {title}
      </h2>
      <span className="text-[var(--cv-accent)]">{icon}</span>
    </div>
  );
}
