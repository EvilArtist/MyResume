'use client';

import { useEffect, useState } from 'react';
import type { ToastItem } from '@/components/toast/ToastProvider';

export const TOAST_DURATION_MS = 3000;

interface ToastProps {
  toast: ToastItem;
}

function Toast({ toast }: ToastProps) {
  const [phase, setPhase] = useState<'entering' | 'visible' | 'leaving'>(
    'entering',
  );

  useEffect(() => {
    const enterTimer = window.setTimeout(() => setPhase('visible'), 20);
    const leaveTimer = window.setTimeout(
      () => setPhase('leaving'),
      TOAST_DURATION_MS - 300,
    );

    return () => {
      window.clearTimeout(enterTimer);
      window.clearTimeout(leaveTimer);
    };
  }, []);

  const isError = toast.variant === 'error';

  return (
    <div
      role="alert"
      className={[
        'pointer-events-auto w-full max-w-sm rounded-xl border px-4 py-3 text-sm shadow-lg backdrop-blur-md transition-all duration-300',
        phase === 'entering' ? 'translate-y-3 opacity-0' : '',
        phase === 'visible' ? 'translate-y-0 opacity-100' : '',
        phase === 'leaving' ? 'translate-y-3 opacity-0' : '',
        isError
          ? 'border-red-200 bg-red-50/95 text-red-800'
          : 'border-green-200 bg-green-50/95 text-green-800',
      ].join(' ')}
    >
      {toast.message}
    </div>
  );
}

interface ToastViewportProps {
  toasts: ToastItem[];
}

export function ToastViewport({ toasts }: ToastViewportProps) {
  if (toasts.length === 0) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed bottom-24 left-1/2 z-[60] flex w-[min(100vw-2rem,24rem)] -translate-x-1/2 flex-col gap-2 print:hidden">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
