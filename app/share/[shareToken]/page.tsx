import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SharedCvBottomNav } from '@/components/cv/SharedCvBottomNav';
import { getSharedCv } from '@/lib/services/public.service';
import { renderTemplate } from '@/templates';
import type { CvData, ThemeConfig } from '@/types/cv';

interface PublicCvPageProps {
  params: Promise<{ shareToken: string }>;
}

export async function generateMetadata({
  params,
}: PublicCvPageProps): Promise<Metadata> {
  try {
    const { shareToken } = await params;
    const result = await getSharedCv(shareToken);
    const cvData = result.cvData as unknown as CvData;

    return {
      title: `${cvData.fullName} - CV`,
      description: cvData.jobTitle || 'Professional CV',
      openGraph: {
        title: `${cvData.fullName} - CV`,
        description: cvData.jobTitle || 'Professional CV',
        type: 'profile',
      },
    };
  } catch {
    return {
      title: 'CV not found',
    };
  }
}

export default async function PublicCvPage({ params }: PublicCvPageProps) {
  const { shareToken } = await params;

  try {
    const result = await getSharedCv(shareToken);
    const data = result.cvData as unknown as CvData;
    const theme = result.themeConfig as unknown as ThemeConfig;

    return (
      <>
        {renderTemplate(theme.templateId, { data, theme })}
        <SharedCvBottomNav />
      </>
    );
  } catch {
    notFound();
  }
}
