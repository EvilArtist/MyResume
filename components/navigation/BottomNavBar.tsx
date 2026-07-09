'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';

export interface BottomNavItem {
  id: string;
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  active?: boolean;
}

interface BottomNavBarProps {
  items: BottomNavItem[];
  className?: string;
  compact?: boolean;
}

export function BottomNavBar({
  items,
  className = '',
  compact = false,
}: BottomNavBarProps) {
  return (
    <nav
      className={`fixed bottom-6 left-1/2 z-50 flex w-[calc(100vw-2rem)] max-w-[calc(100vw-2rem)] -translate-x-1/2 items-stretch overflow-x-auto rounded-full border border-white/40 shadow-lg print:hidden [scrollbar-width:none] md:w-auto [&::-webkit-scrollbar]:hidden ${className}`}
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.45)',
        backdropFilter: 'blur(20px) saturate(80%)',
        WebkitBackdropFilter: 'blur(20px) saturate(80%)',
      }}
      aria-label="Bottom navigation"
    >
      {items.map((item, index) => {
        const itemClassName = [
          compact
            ? 'flex h-auto w-1/4 shrink-0 flex-col items-center justify-center gap-1 px-2 py-3 text-xs font-semibold transition-colors md:min-w-[104px] md:w-auto md:px-4 md:py-4 md:text-sm'
            : 'flex h-auto w-1/4 shrink-0 flex-col items-center justify-center gap-1 px-2 py-3 text-xs font-medium transition-colors md:w-[150px] md:px-4 md:text-sm',
          item.disabled
            ? 'cursor-not-allowed opacity-50'
            : 'cursor-pointer hover:bg-white/30',
          item.active ? 'text-gray-900' : 'text-gray-600',
          index > 0 ? 'border-l border-white/30' : '',
        ]
          .filter(Boolean)
          .join(' ');

        const content = (
          <>
            {item.icon}
            <span>{item.label}</span>
          </>
        );

        if (item.href && !item.disabled) {
          return (
            <Link key={item.id} href={item.href} className={itemClassName}>
              {content}
            </Link>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            disabled={item.disabled}
            onClick={item.onClick}
            className={itemClassName}
          >
            {content}
          </button>
        );
      })}
    </nav>
  );
}
