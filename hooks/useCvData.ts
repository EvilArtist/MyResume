import { useEffect, useState } from 'react';
import { getCv } from '../services/cvApiService';
import type { CvData, ThemeConfig } from '../types/cv';

interface UseCvDataResult {
  data: CvData | null;
  theme: ThemeConfig | null;
  shareToken: string | null;
  loading: boolean;
  error: string | null;
  setData: (data: CvData) => void;
  setTheme: (theme: ThemeConfig) => void;
}

export function useCvData(cvId: string): UseCvDataResult {
  const [data, setData] = useState<CvData | null>(null);
  const [theme, setTheme] = useState<ThemeConfig | null>(null);
  const [shareToken, setShareToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadCv() {
      try {
        setLoading(true);
        setError(null);

        const cv = await getCv(cvId);

        if (!cancelled) {
          setData(cv.cvData);
          setTheme(cv.themeConfig);
          setShareToken(cv.shareToken);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Failed to load CV data',
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadCv();

    return () => {
      cancelled = true;
    };
  }, [cvId]);

  return {
    data,
    theme,
    shareToken,
    loading,
    error,
    setData,
    setTheme,
  };
}
