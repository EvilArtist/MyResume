'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FileText, LogOut, Settings, User } from 'lucide-react';
import { BottomNavBar } from '@/components/navigation/BottomNavBar';
import { ProfileList } from '@/components/profile/ProfileList';
import { useAuth } from '@/contexts/AuthContext';
import {
  deleteProfile,
  listProfiles,
  type ProfileRecord,
} from '@/services/profileService';
import { ApiError } from '@/services/apiClient';

export function ProfilesPageClient() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [profiles, setProfiles] = useState<ProfileRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProfiles = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const profileList = await listProfiles();
      setProfiles(profileList);
    } catch (loadError) {
      setError(
        loadError instanceof ApiError
          ? loadError.message
          : 'Failed to load profiles',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProfiles();
  }, [loadProfiles]);

  async function handleDeleteProfile(id: string) {
    if (!window.confirm('Delete this profile?')) return;
    setError(null);

    try {
      await deleteProfile(id);
      await loadProfiles();
    } catch (deleteError) {
      setError(
        deleteError instanceof ApiError
          ? deleteError.message
          : 'Failed to delete profile',
      );
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8 pb-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" className="text-sm text-blue-600 hover:underline">
            Back to home
          </Link>
          {user ? (
            <p className="text-xs text-gray-500">{user.email}</p>
          ) : null}
        </div>

        {loading ? (
          <p className="text-sm text-gray-600">Loading profiles...</p>
        ) : (
          <>
            {error ? (
              <p className="mb-4 text-sm text-red-600">{error}</p>
            ) : null}
            <ProfileList
              profiles={profiles}
              onNewProfile={() => router.push('/profiles/new')}
              onEditProfile={(profile) =>
                router.push(`/profiles/${profile.id}`)
              }
              onDeleteProfile={(id) => void handleDeleteProfile(id)}
            />
          </>
        )}
      </div>

      <BottomNavBar
        items={[
          {
            id: 'profile',
            label: 'Profile',
            icon: <User className="h-4 w-4" />,
            href: '/profiles',
            active: pathname === '/profiles',
          },
          {
            id: 'cv',
            label: 'CV',
            icon: <FileText className="h-4 w-4" />,
            href: '/',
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
        ]}
      />
    </div>
  );
}
