'use client';

import type { SwiperSection } from '@/components/editor/SectionSwiper';

interface FormSectionTabsProps {
  sections: SwiperSection[];
  activeIndex: number;
  onChange: (index: number) => void;
}

export function FormSectionTabs({
  sections,
  activeIndex,
  onChange,
}: FormSectionTabsProps) {
  return (
    <div
      className="flex shrink-0 gap-1 overflow-x-auto border-b border-gray-200 px-2 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      role="tablist"
      aria-label="Form sections"
    >
      {sections.map((section, index) => (
        <button
          key={section.id}
          type="button"
          role="tab"
          aria-selected={activeIndex === index}
          onClick={() => onChange(index)}
          className={[
            'shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
            activeIndex === index
              ? 'bg-gray-900 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
          ].join(' ')}
        >
          {section.label}
        </button>
      ))}
    </div>
  );
}
