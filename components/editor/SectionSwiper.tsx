import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export interface SwiperSection {
  id: string;
  label: string;
}

interface SectionSwiperProps {
  sections: SwiperSection[];
  renderSection: (section: SwiperSection, index: number) => ReactNode;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  hideHeader?: boolean;
}

function getIndexFromScroll(container: HTMLDivElement): number {
  const width = container.clientWidth;

  if (width <= 0) {
    return 0;
  }

  return Math.max(
    0,
    Math.min(
      Math.round(container.scrollLeft / width),
      container.children.length - 1,
    ),
  );
}

function scrollContainerToIndex(
  container: HTMLDivElement,
  index: number,
  behavior: ScrollBehavior = 'smooth',
) {
  container.scrollTo({
    left: index * container.clientWidth,
    behavior,
  });
}

export function SectionSwiper({
  sections,
  renderSection,
  activeIndex: controlledIndex,
  onActiveIndexChange,
  hideHeader = false,
}: SectionSwiperProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const activeIndex = controlledIndex ?? internalIndex;

  const setActiveIndex = useCallback(
    (index: number) => {
      if (controlledIndex === undefined) {
        setInternalIndex(index);
      }
      onActiveIndexChange?.(index);
    },
    [controlledIndex, onActiveIndexChange],
  );
  const headerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const isProgrammaticScrollRef = useRef(false);

  const syncFromContainer = useCallback(
    (source: HTMLDivElement, target: HTMLDivElement | null) => {
      if (isProgrammaticScrollRef.current) {
        return;
      }

      const index = getIndexFromScroll(source);
      setActiveIndex(index);

      if (target) {
        isProgrammaticScrollRef.current = true;
        scrollContainerToIndex(target, index, 'auto');
        window.setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 0);
      }
    },
    [setActiveIndex],
  );

  const goToIndex = useCallback(
    (index: number) => {
      const nextIndex = Math.max(0, Math.min(index, sections.length - 1));

      isProgrammaticScrollRef.current = true;
      setActiveIndex(nextIndex);

      if (!hideHeader && headerRef.current) {
        scrollContainerToIndex(headerRef.current, nextIndex);
      }

      if (bodyRef.current) {
        scrollContainerToIndex(bodyRef.current, nextIndex);
      }
    },
    [hideHeader, sections.length, setActiveIndex],
  );

  useEffect(() => {
    if (controlledIndex === undefined) {
      return;
    }

    isProgrammaticScrollRef.current = true;

    if (!hideHeader && headerRef.current) {
      scrollContainerToIndex(headerRef.current, controlledIndex, 'auto');
    }

    if (bodyRef.current) {
      scrollContainerToIndex(bodyRef.current, controlledIndex, 'auto');
    }

    window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 0);
  }, [controlledIndex, hideHeader]);

  useEffect(() => {
    const header = headerRef.current;
    const body = bodyRef.current;

    const releaseProgrammaticScroll = () => {
      isProgrammaticScrollRef.current = false;
    };

    const handleHeaderScrollEnd = () => {
      if (header) {
        syncFromContainer(header, body);
      }
    };

    const handleBodyScrollEnd = () => {
      if (body) {
        syncFromContainer(body, header);
      }
    };

    header?.addEventListener('scrollend', handleHeaderScrollEnd);
    body?.addEventListener('scrollend', handleBodyScrollEnd);
    header?.addEventListener('scrollend', releaseProgrammaticScroll);
    body?.addEventListener('scrollend', releaseProgrammaticScroll);

    return () => {
      header?.removeEventListener('scrollend', handleHeaderScrollEnd);
      body?.removeEventListener('scrollend', handleBodyScrollEnd);
      header?.removeEventListener('scrollend', releaseProgrammaticScroll);
      body?.removeEventListener('scrollend', releaseProgrammaticScroll);
    };
  }, [syncFromContainer]);

  const canGoPrev = activeIndex > 0;
  const canGoNext = activeIndex < sections.length - 1;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {hideHeader ? null : (
      <div className="flex items-center border-b border-gray-200 px-2 py-3">
        <button
          type="button"
          aria-label="Previous section"
          disabled={!canGoPrev}
          onClick={() => goToIndex(activeIndex - 1)}
          className="rounded p-2 text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={headerRef}
          className="flex min-w-0 flex-1 snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {sections.map((section) => (
            <div
              key={section.id}
              className="w-full shrink-0 snap-center px-2 text-center"
            >
              <p className="truncate text-sm font-semibold uppercase tracking-wide text-gray-900">
                {section.label}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Next section"
          disabled={!canGoNext}
          onClick={() => goToIndex(activeIndex + 1)}
          className="rounded p-2 text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      )}

      <div
        ref={bodyRef}
        className="flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sections.map((section, index) => (
          <div
            key={section.id}
            className="h-full w-full shrink-0 snap-start overflow-y-auto px-3 py-3"
          >
            {renderSection(section, index)}
          </div>
        ))}
      </div>
    </div>
  );
}
