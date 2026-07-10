'use client';

import { useEffect, useRef, useState } from 'react';
import type { CvData, ThemeConfig } from '@/types/cv';
import { CvTemplateView } from '@/components/cv/CvTemplateView';

const DEFAULT_CONTAINER_FILL = 0.42;
const CV_NATURAL_WIDTH_PX = 1024;

interface ScaledCvPreviewProps {
  data: CvData;
  theme: ThemeConfig;
  /** Fraction of container width the preview should occupy (default 0.42) */
  containerFill?: number;
}

export function ScaledCvPreview({
  data,
  theme,
  containerFill = DEFAULT_CONTAINER_FILL,
}: ScaledCvPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(containerFill);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    function updateDimensions() {
      if (!containerRef.current || !innerRef.current) return;

      const containerWidth = containerRef.current.clientWidth;
      const nextScale = Math.min(
        (containerWidth * containerFill) / CV_NATURAL_WIDTH_PX,
        1,
      );
      setScale(nextScale);
      setHeight(innerRef.current.offsetHeight * nextScale);
    }

    updateDimensions();

    const observer = new ResizeObserver(updateDimensions);
    observer.observe(container);
    observer.observe(inner);

    return () => observer.disconnect();
  }, [containerFill, data, theme]);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-inner"
      style={{ height: height ?? 'auto' }}
    >
      <div
        ref={innerRef}
        className="origin-top-left"
        style={{
          transform: `scale(${scale})`,
          width: scale > 0 ? `${100 / scale}%` : '100%',
        }}
      >
        <CvTemplateView data={data} theme={theme} />
      </div>
    </div>
  );
}
