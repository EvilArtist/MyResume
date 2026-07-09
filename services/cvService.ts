import { getCv, updateCv } from './cvApiService';
import type { CvData, ThemeConfig } from '../types/cv';

export async function getCvData(cvId: string): Promise<CvData> {
  const cv = await getCv(cvId);
  return cv.cvData;
}

export async function getThemeConfig(cvId: string): Promise<ThemeConfig> {
  const cv = await getCv(cvId);
  return cv.themeConfig;
}

export async function saveCvData(cvId: string, data: CvData): Promise<void> {
  await updateCv(cvId, { cvData: data });
}

export async function saveThemeConfig(
  cvId: string,
  theme: ThemeConfig,
): Promise<void> {
  await updateCv(cvId, { themeConfig: theme });
}

export async function saveCv(
  cvId: string,
  data: CvData,
  theme: ThemeConfig,
): Promise<void> {
  await updateCv(cvId, { cvData: data, themeConfig: theme });
}
