import { useEffect, useState } from 'react';
import { loadCustomTemplateBundle } from '@/lib/loadCustomTemplateBundle';

export function useCustomTemplateLoader(customTemplateUrl?: string): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const url = customTemplateUrl?.trim();
    if (!url) {
      setReady(false);
      return;
    }

    let cancelled = false;

    void loadCustomTemplateBundle(url)
      .then(() => {
        if (!cancelled) {
          setReady(true);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setReady(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [customTemplateUrl]);

  return ready;
}
