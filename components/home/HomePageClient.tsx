'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { HomeAuthForm, type HomeAuthMode } from '@/components/auth/HomeAuthForm';
import { HomeAccountPanel } from '@/components/auth/HomeAccountPanel';
import { BottomNavBar } from '@/components/navigation/BottomNavBar';
import { getMainNavItems } from '@/components/navigation/mainNavItems';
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
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [authPanel, setAuthPanel] = useState<HomeAuthMode | null>(null);
  const [accountPanelOpen, setAccountPanelOpen] = useState(false);
  const [formClosing, setFormClosing] = useState(false);
  const [accountClosing, setAccountClosing] = useState(false);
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

  function openAccountPanel() {
    if (accountClosing) {
      return;
    }

    setCloseFinished(false);
    setAccountClosing(false);
    setNavAnim('out');
    setAccountPanelOpen(true);
  }

  function beginCloseAccountPanel() {
    if (!accountPanelOpen || accountClosing) {
      return;
    }

    setCloseFinished(false);
    setAccountClosing(true);
    setNavAnim('in');
  }

  function finishCloseAccountPanel() {
    if (closeFinished) {
      return;
    }

    setCloseFinished(true);
    setAccountPanelOpen(false);
    setAccountClosing(false);
    setNavAnim(null);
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
    (user
      ? !accountPanelOpen || accountClosing || navAnim === 'out'
      : authPanel === null || formClosing || navAnim === 'out');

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

      {accountPanelOpen ? (
        <HomeAccountPanel
          isClosing={accountClosing}
          onClose={beginCloseAccountPanel}
          onClosed={finishCloseAccountPanel}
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
                  ? getMainNavItems(pathname, openAccountPanel)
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
