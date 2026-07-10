import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SharedCvBottomNav } from '@/components/cv/SharedCvBottomNav';
import { SharedCvView } from '@/components/cv/SharedCvView';
import { getSharedCv } from '@/lib/services/public.service';
import { getSharedCvServerTheme } from '@/lib/sharedCvTemplate';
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

  let result;
  try {
    result = await getSharedCv(shareToken);
  } catch {
    notFound();
  }

  const data = result.cvData as unknown as CvData;
  const theme = result.themeConfig as unknown as ThemeConfig;
  const serverTheme = getSharedCvServerTheme(theme);
  const serverRenderedCv = renderTemplate(serverTheme.templateId, {
    data,
    theme: serverTheme,
  });

  return (
    <>
      <SharedCvView data={data} theme={theme}>
        {serverRenderedCv}
      </SharedCvView>
      <SharedCvBottomNav />
    </>
  );
}
