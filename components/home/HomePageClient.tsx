'use client';

import { usePathname, useRouter } from 'next/navigation';
import { FileText, LogOut, Settings } from 'lucide-react';
import { BottomNavBar } from '@/components/navigation/BottomNavBar';
import { useAuth } from '@/contexts/AuthContext';
import { cvData } from '@/data/cvData';
import { defaultTheme } from '@/data/themeConfig';
import { renderTemplate } from '@/templates';

export function HomePageClient() {
  const { user, loading: authLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <>
      {renderTemplate(defaultTheme.templateId, {
        data: cvData,
        theme: defaultTheme,
      })}

      {user ? (
        <div className="fixed right-4 top-4 z-30 rounded-full border border-white/40 bg-white/70 px-4 py-2 text-xs text-gray-700 shadow backdrop-blur-md">
          Signed in as {user.email}
        </div>
      ) : null}

      <BottomNavBar
        items={
          authLoading
            ? []
            : user
              ? [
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
                    href: '/account',
                  },
                  {
                    id: 'logout',
                    label: 'Logout',
                    icon: <LogOut className="h-4 w-4" />,
                    onClick: () => {
                      void logout().then(() => router.push('/login'));
                    },
                  },
                ]
              : [
                  { id: 'login', label: 'Login', href: '/login' },
                  { id: 'register', label: 'Register', href: '/register' },
                ]
        }
      />
    </>
  );
}
