'use client';

import { use } from 'react';
import { ResumeDetailPageClient } from '@/components/resume/ResumeDetailPageClient';

interface ResumeDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function ResumeDetailPage({ params }: ResumeDetailPageProps) {
  const { id } = use(params);
  return <ResumeDetailPageClient resumeId={id} />;
}
