import { AppError } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';

export async function getSharedCv(shareToken: string) {
  const cv = await prisma.cv.findUnique({
    where: { shareToken },
    select: { cvData: true, themeConfig: true },
  });

  if (!cv) {
    throw new AppError('CV not found', 404);
  }

  return {
    cvData: cv.cvData,
    themeConfig: cv.themeConfig,
  };
}
