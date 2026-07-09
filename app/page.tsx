import { Suspense } from 'react';
import { HomePageClient } from '@/components/home/HomePageClient';
import { createHomePreviewData } from '@/data/cvData';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const previewData = createHomePreviewData();

  return (
    <Suspense fallback={null}>
      <HomePageClient previewData={previewData} />
    </Suspense>
  );
}
