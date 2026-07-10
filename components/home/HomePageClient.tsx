'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { FileText, LogOut, Settings } from 'lucide-react';
import { HomeAuthForm, type HomeAuthMode } from '@/components/auth/HomeAuthForm';
import { BottomNavBar } from '@/components/navigation/BottomNavBar';
import { useAuth } from '@/contexts/AuthContext';
import { TemplateGallery } from '@/components/home/TemplateGallery';
import { applyTemplateDefaults } from '@/components/profile/themeUtils';
import { defaultTheme } from '@/data/themeConfig';
import { renderTemplate } from '@/templates';
import type { CvData, TemplateId, ThemeConfig } from '@/types/cv';

function parseAuthMode(value: string | null): HomeAuthMode | null {
  if (value === 'login' || value === 'register') {
    return value;
  }

  return null;
}

export function HomePageClient({
  previewData,
}: {
  previewData: CvData;
}) {
  const { user, loading: authLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [authPanel, setAuthPanel] = useState<HomeAuthMode | null>(null);
  const [formClosing, setFormClosing] = useState(false);
  const [navAnim, setNavAnim] = useState<'in' | 'out' | null>(null);
  const [closeFinished, setCloseFinished] = useState(false);
  const [theme, setTheme] = useState<ThemeConfig>(defaultTheme);

  useEffect(() => {
    if (user) {
      if (!formClosing) {
        setAuthPanel(null);
        setFormClosing(false);
        setNavAnim(null);
        setCloseFinished(false);
      }
      return;
    }

    if (formClosing) {
      return;
    }

    const mode = parseAuthMode(searchParams.get('auth'));
    if (mode) {
      setAuthPanel(mode);
      setCloseFinished(false);
      setNavAnim('out');
      return;
    }

    setAuthPanel(null);
    setNavAnim(null);
  }, [searchParams, user, formClosing]);

  function openAuthPanel(mode: HomeAuthMode) {
    if (formClosing) {
      return;
    }

    setCloseFinished(false);
    setFormClosing(false);
    setNavAnim('out');
    setAuthPanel(mode);
    router.replace(`/?auth=${mode}`, { scroll: false });
  }

  function beginCloseAuthPanel() {
    if (!authPanel || formClosing) {
      return;
    }

    setCloseFinished(false);
    setFormClosing(true);
    setNavAnim('in');
    router.replace('/', { scroll: false });
  }

  function finishCloseAuthPanel() {
    if (closeFinished) {
      return;
    }

    setCloseFinished(true);
    setAuthPanel(null);
    setFormClosing(false);
    setNavAnim(null);
  }

  function switchAuthMode(mode: HomeAuthMode) {
    if (formClosing) {
      return;
    }

    setAuthPanel(mode);
    router.replace(`/?auth=${mode}`, { scroll: false });
  }

  function handleAuthSuccess() {
    beginCloseAuthPanel();
  }

  function handleNavAnimationEnd() {
    if (navAnim === 'out') {
      setNavAnim(null);
    }
  }

  function handleTemplateSelect(templateId: TemplateId) {
    setTheme((current) => ({
      ...current,
      templateId,
      ...applyTemplateDefaults(templateId),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const showBottomNav =
    !authLoading &&
    (user !== null || authPanel === null || formClosing || navAnim === 'out');

  const bottomNavAnimClass =
    navAnim === 'out'
      ? 'bottom-nav--exit'
      : navAnim === 'in'
        ? 'bottom-nav--enter'
        : '';

  return (
    <>
      <div id="home-main-preview" className="[&_.cv-theme]:min-h-0">
        {renderTemplate(theme.templateId, {
          data: previewData,
          theme,
        })}
      </div>

      <TemplateGallery
        data={previewData}
        activeTemplateId={theme.templateId}
        onSelect={handleTemplateSelect}
      />

      {user ? (
        <div className="fixed right-4 top-4 z-30 rounded-full border border-white/40 bg-white/70 px-4 py-2 text-xs text-gray-700 shadow backdrop-blur-md">
          Signed in as {user.email}
        </div>
      ) : null}

      {authPanel ? (
        <HomeAuthForm
          mode={authPanel}
          isClosing={formClosing}
          onClose={beginCloseAuthPanel}
          onSwitchMode={switchAuthMode}
          onSuccess={handleAuthSuccess}
          onClosed={finishCloseAuthPanel}
        />
      ) : null}

      {showBottomNav ? (
        <div
          className={bottomNavAnimClass}
          onAnimationEnd={handleNavAnimationEnd}
        >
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
                          void logout().then(() => router.push('/'));
                        },
                      },
                    ]
                  : [
                      {
                        id: 'login',
                        label: 'Login',
                        onClick: () => openAuthPanel('login'),
                      },
                      {
                        id: 'register',
                        label: 'Register',
                        onClick: () => openAuthPanel('register'),
                      },
                    ]
            }
          />
        </div>
      ) : null}
    </>
  );
}
