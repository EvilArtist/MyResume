'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { HomeAccountPanel } from '@/components/auth/HomeAccountPanel';
import { BottomNavBar } from '@/components/navigation/BottomNavBar';
import { getMainNavItems } from '@/components/navigation/mainNavItems';
import { AddResumeCard, ResumeCard } from '@/components/resume/ResumeCard';
import { useToast } from '@/components/toast/ToastProvider';
import {
  deleteCv,
  getCv,
  listCvs,
  type CvListItem,
  type CvRecord,
} from '@/services/cvApiService';
import { ApiError } from '@/services/apiClient';

const MAX_RESUMES = 3;

export function ResumesPageClient() {
  const { showError } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const [resumeList, setResumeList] = useState<CvListItem[]>([]);
  const [resumeDetails, setResumeDetails] = useState<CvRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [accountPanelOpen, setAccountPanelOpen] = useState(false);
  const [accountClosing, setAccountClosing] = useState(false);
  const [navAnim, setNavAnim] = useState<'in' | 'out' | null>(null);
  const [closeFinished, setCloseFinished] = useState(false);

  const loadResumes = useCallback(async () => {
    setLoading(true);

    try {
      const list = await listCvs();
      setResumeList(list);

      const details = await Promise.all(list.map((item) => getCv(item.id)));
      setResumeDetails(details);
    } catch (loadError) {
      showError(
        loadError instanceof ApiError
          ? loadError.message
          : 'Failed to load resumes',
      );
    } finally {
      setLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    void loadResumes();
  }, [loadResumes]);

  async function handleCreateResume() {
    if (resumeList.length >= MAX_RESUMES) return;

    router.push('/resumes/new');
  }

  async function handleDeleteResume(id: string) {
    if (!window.confirm('Delete this resume?')) return;

    try {
      await deleteCv(id);
      await loadResumes();
    } catch (deleteError) {
      showError(
        deleteError instanceof ApiError
          ? deleteError.message
          : 'Failed to delete resume',
      );
    }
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

  const showBottomNav =
    !accountPanelOpen || accountClosing || navAnim === 'out';

  const bottomNavAnimClass =
    navAnim === 'out'
      ? 'bottom-nav--exit'
      : navAnim === 'in'
        ? 'bottom-nav--enter'
        : '';

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8 pb-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Resumes</h1>
          <p className="text-sm text-gray-500">
            {resumeList.length}/{MAX_RESUMES} resumes
          </p>
        </div>

        {loading ? (
          <p className="text-sm text-gray-600">Loading resumes...</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resumeDetails.map((resume) => (
              <ResumeCard
                key={resume.id}
                name={resume.name}
                data={resume.cvData}
                theme={resume.themeConfig}
                onClick={() => router.push(`/resumes/${resume.id}`)}
                onDelete={() => void handleDeleteResume(resume.id)}
              />
            ))}
            <AddResumeCard
              disabled={resumeList.length >= MAX_RESUMES}
              onClick={() => void handleCreateResume()}
            />
          </div>
        )}
      </div>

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
          <BottomNavBar items={getMainNavItems(pathname, openAccountPanel)} />
        </div>
      ) : null}
    </div>
  );
}
