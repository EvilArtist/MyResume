import type { CSSProperties } from 'react';

export const glassPanelStyle: CSSProperties = {
  backgroundColor: 'rgba(255, 255, 255, 0.25)',
  backdropFilter: 'blur(10px) saturate(80%)',
  WebkitBackdropFilter: 'blur(10px) saturate(80%)',
};

export const glassPanelClassName =
  'rounded-full border border-white/40 shadow-lg';

export const glassAuthFormClassName =
  'rounded-[20px] border border-white/40 shadow-lg';

export const glassAuthInputClassName =
  'w-full rounded-[20px] border border-gray-300 bg-white/60 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-gray-400';

export const glassButtonClassName =
  'rounded-full border border-white/40 px-4 py-3 text-sm font-semibold text-gray-900 shadow-lg transition-colors hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50';

export const glassAuthButtonClassName =
  'rounded-[20px] border border-white/40 px-4 py-3 text-sm font-semibold text-gray-900 shadow-lg transition-colors hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50';
