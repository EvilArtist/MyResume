import { FileText, Home, Settings } from 'lucide-react';
import type { BottomNavItem } from '@/components/navigation/BottomNavBar';

export function getMainNavItems(
  pathname: string,
  onAccountClick: () => void,
): BottomNavItem[] {
  return [
    {
      id: 'home',
      label: 'Home',
      icon: <Home className="h-4 w-4" />,
      href: '/',
      active: pathname === '/',
    },
    {
      id: 'resumes',
      label: 'Resumes',
      icon: <FileText className="h-4 w-4" />,
      href: '/resumes',
      active: pathname.startsWith('/resumes'),
    },
    {
      id: 'account',
      label: 'Account',
      icon: <Settings className="h-4 w-4" />,
      onClick: onAccountClick,
    },
  ];
}
