'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { cvData } from '@/data/cvData';
import { defaultTheme } from '@/data/themeConfig';
import { listProfiles, createProfile, deleteProfile } from '@/services/profileService';
import { listCvs, createCv, deleteCv } from '@/services/cvApiService';
import type { CvListItem } from '@/services/cvApiService';
import type { ProfileRecord } from '@/services/profileService';
import { ApiError } from '@/services/apiClient';

const MAX_PROFILES = 3;
const MAX_CVS = 3;

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [profiles, setProfiles] = useState<ProfileRecord[]>([]);
  const [cvs, setCvs] = useState<CvListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  async function loadData() {
    setLoading(true);
    setError(null);
    try {
      const [profileList, cvList] = await Promise.all([listProfiles(), listCvs()]);
      setProfiles(profileList);
      setCvs(cvList);
    } catch (loadError) {
      setError(
        loadError instanceof ApiError
          ? loadError.message
          : 'Failed to load dashboard data',
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  async function handleCreateProfile() {
    setActionError(null);
    try {
      const profile = await createProfile({
        name: `Profile ${profiles.length + 1}`,
        cvData,
      });
      setProfiles((current) => [profile, ...current]);
    } catch (createError) {
      setActionError(
        createError instanceof ApiError
          ? createError.message
          : 'Failed to create profile',
      );
    }
  }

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
      await loadData();
      router.push(`/cv/${cv.id}`);
    } catch (createError) {
      setActionError(
        createError instanceof ApiError
          ? createError.message
          : 'Failed to create CV',
      );
    }
  }

  async function handleDeleteProfile(id: string) {
    if (!window.confirm('Delete this profile?')) return;
    setActionError(null);
    try {
      await deleteProfile(id);
      await loadData();
    } catch (deleteError) {
      setActionError(
        deleteError instanceof ApiError
          ? deleteError.message
          : 'Failed to delete profile',
      );
    }
  }

  async function handleDeleteCv(id: string) {
    if (!window.confirm('Delete this CV?')) return;
    setActionError(null);
    try {
      await deleteCv(id);
      await loadData();
    } catch (deleteError) {
      setActionError(
        deleteError instanceof ApiError
          ? deleteError.message
          : 'Failed to delete CV',
      );
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 text-sm text-gray-600">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-600">
              Signed in as {user?.email}
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/account"
              className="rounded border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              Account
            </Link>
            <button
              type="button"
              onClick={() => {
                void logout().then(() => router.push('/login'));
              }}
              className="rounded bg-gray-900 px-4 py-2 text-sm text-white"
            >
              Logout
            </button>
          </div>
        </div>

        {error ? <p className="mb-4 text-sm text-red-600">{error}</p> : null}
        {actionError ? (
          <p className="mb-4 text-sm text-red-600">{actionError}</p>
        ) : null}

        <section className="mb-8 rounded-lg bg-white p-6 shadow">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-medium text-gray-900">
              Profiles ({profiles.length}/{MAX_PROFILES})
            </h2>
            <button
              type="button"
              disabled={profiles.length >= MAX_PROFILES}
              onClick={() => void handleCreateProfile()}
              className="rounded bg-gray-900 px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              New profile
            </button>
          </div>

          {profiles.length === 0 ? (
            <p className="text-sm text-gray-500">No profiles yet.</p>
          ) : (
            <ul className="space-y-3">
              {profiles.map((profile) => (
                <li
                  key={profile.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded border border-gray-200 p-4"
                >
                  <div>
                    <p className="font-medium text-gray-900">{profile.name}</p>
                    <p className="text-sm text-gray-500">
                      {profile.cvData.fullName || 'Unnamed'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => void handleCreateCv(profile.id)}
                      disabled={cvs.length >= MAX_CVS}
                      className="rounded border border-gray-300 px-3 py-1 text-sm disabled:opacity-50"
                    >
                      Create CV from profile
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteProfile(profile.id)}
                      className="rounded border border-red-200 px-3 py-1 text-sm text-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-lg bg-white p-6 shadow">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-medium text-gray-900">
              CVs ({cvs.length}/{MAX_CVS})
            </h2>
            <button
              type="button"
              disabled={cvs.length >= MAX_CVS}
              onClick={() => void handleCreateCv()}
              className="rounded bg-gray-900 px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              New CV
            </button>
          </div>

          {cvs.length === 0 ? (
            <p className="text-sm text-gray-500">No CVs yet.</p>
          ) : (
            <ul className="space-y-3">
              {cvs.map((cv) => (
                <li
                  key={cv.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded border border-gray-200 p-4"
                >
                  <div>
                    <p className="font-medium text-gray-900">{cv.name}</p>
                    <p className="text-sm text-gray-500">
                      {cv.shareToken ? 'Sharing enabled' : 'Private'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/cv/${cv.id}`}
                      className="rounded bg-gray-900 px-3 py-1 text-sm text-white"
                    >
                      Open
                    </Link>
                    <button
                      type="button"
                      onClick={() => void handleDeleteCv(cv.id)}
                      className="rounded border border-red-200 px-3 py-1 text-sm text-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
