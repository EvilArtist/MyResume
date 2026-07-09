'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { cvData } from '@/data/cvData';
import { defaultTheme } from '@/data/themeConfig';
import { createCv, deleteCv, type CvListItem } from '@/services/cvApiService';
import type { ProfileRecord } from '@/services/profileService';
import { ApiError } from '@/services/apiClient';

const MAX_CVS = 3;

interface CvListPanelProps {
  cvs: CvListItem[];
  profiles: ProfileRecord[];
  onClose: () => void;
  onCvsChanged: () => void;
}

export function CvListPanel({
  cvs,
  profiles,
  onClose,
  onCvsChanged,
  actionError,
  setActionError,
}: CvListPanelProps & {
  actionError: string | null;
  setActionError: (error: string | null) => void;
}) {
  const router = useRouter();

  async function handleCreateCv(profileId?: string) {
    setActionError(null);

    try {
      let seedData = cvData;
      if (profileId) {
        const source = profiles.find((profile) => profile.id === profileId);
        if (source) {
          seedData = source.cvData;
        }
      }

      const cv = await createCv({
        name: `CV ${cvs.length + 1}`,
        cvData: seedData,
        themeConfig: defaultTheme,
        profileId,
      });
      onCvsChanged();
      router.push(`/cv/${cv.id}`);
    } catch (createError) {
      setActionError(
        createError instanceof ApiError
          ? createError.message
          : 'Failed to create CV',
      );
    }
  }

  async function handleDeleteCv(id: string) {
    if (!window.confirm('Delete this CV?')) return;
    setActionError(null);

    try {
      await deleteCv(id);
      onCvsChanged();
    } catch (deleteError) {
      setActionError(
        deleteError instanceof ApiError
          ? deleteError.message
          : 'Failed to delete CV',
      );
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Close CV list"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/30"
      />

      <div className="fixed inset-x-4 top-16 bottom-24 z-50 mx-auto flex max-w-lg flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
          <div>
            <h2 className="text-base font-semibold text-gray-900">CVs</h2>
            <p className="text-xs text-gray-500">
              {cvs.length}/{MAX_CVS} CVs
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={cvs.length >= MAX_CVS}
              onClick={() => void handleCreateCv()}
              className="rounded bg-gray-900 px-3 py-1.5 text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              New CV
            </button>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="rounded p-2 text-gray-600 transition hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {actionError ? (
          <p className="border-b border-red-100 bg-red-50 px-4 py-2 text-sm text-red-600">
            {actionError}
          </p>
        ) : null}

        <div className="flex-1 overflow-y-auto p-4">
          {cvs.length === 0 ? (
            <p className="text-sm text-gray-500">No CVs yet.</p>
          ) : (
            <ul className="space-y-3">
              {cvs.map((cv) => (
                <li
                  key={cv.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 p-4"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-gray-900">
                      {cv.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {cv.shareToken ? 'Sharing enabled' : 'Private'}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Link
                      href={`/cv/${cv.id}`}
                      className="rounded bg-gray-900 px-3 py-1 text-sm text-white"
                    >
                      Open
                    </Link>
                    <button
                      type="button"
                      onClick={() => void handleDeleteCv(cv.id)}
                      className="rounded border border-red-200 px-3 py-1 text-sm text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {profiles.length > 0 && cvs.length < MAX_CVS ? (
            <div className="mt-6 border-t border-gray-100 pt-4">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
                Create from profile
              </p>
              <ul className="space-y-2">
                {profiles.map((profile) => (
                  <li key={profile.id}>
                    <button
                      type="button"
                      onClick={() => void handleCreateCv(profile.id)}
                      className="w-full rounded border border-gray-200 px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
                    >
                      {profile.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
