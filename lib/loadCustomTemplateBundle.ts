const loadedScriptUrls = new Map<string, Promise<void>>();

export function loadCustomTemplateBundle(url: string): Promise<void> {
  const trimmed = url.trim();
  if (!trimmed) {
    return Promise.resolve();
  }

  const existing = loadedScriptUrls.get(trimmed);
  if (existing) {
    return existing;
  }

  const promise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = trimmed;
    script.async = true;
    script.dataset.cvCustomTemplate = 'true';
    script.onload = () => resolve();
    script.onerror = () => {
      loadedScriptUrls.delete(trimmed);
      reject(new Error(`Failed to load custom template bundle from ${trimmed}`));
    };
    document.head.appendChild(script);
  });

  loadedScriptUrls.set(trimmed, promise);
  return promise;
}
