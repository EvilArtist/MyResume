'use client';

import { Download, Home } from 'lucide-react';
import { BottomNavBar } from '@/components/navigation/BottomNavBar';

export function SharedCvBottomNav() {
  return (
    <BottomNavBar
      items={[
        {
          id: 'home',
          label: 'Home Page',
          icon: <Home className="h-4 w-4" />,
          href: '/',
        },
        {
          id: 'export',
          label: 'Export',
          icon: <Download className="h-4 w-4" />,
          onClick: () => window.print(),
        },
      ]}
    />
  );
}
