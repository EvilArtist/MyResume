'use client';

import type { ProfileRecord } from '@/services/profileService';

const MAX_PROFILES = 3;

interface ProfileListProps {
  profiles: ProfileRecord[];
  onNewProfile: () => void;
  onEditProfile: (profile: ProfileRecord) => void;
  onDeleteProfile: (id: string) => void;
}

export function ProfileList({
  profiles,
  onNewProfile,
  onEditProfile,
  onDeleteProfile,
}: ProfileListProps) {
  return (
    <div className="mx-auto max-w-5xl rounded-xl bg-white p-6 shadow-lg print:max-w-none">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Profiles</h1>
          <p className="text-sm text-gray-500">
            {profiles.length}/{MAX_PROFILES} profiles
          </p>
        </div>
        <button
          type="button"
          disabled={profiles.length >= MAX_PROFILES}
          onClick={onNewProfile}
          className="rounded bg-gray-900 px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          New Profile
        </button>
      </div>

      {profiles.length === 0 ? (
        <p className="text-sm text-gray-500">No profiles yet.</p>
      ) : (
        <ul className="space-y-3">
          {profiles.map((profile) => (
            <li
              key={profile.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-gray-900">
                  {profile.name}
                </p>
                <p className="truncate text-sm text-gray-500">
                  {profile.cvData.fullName || 'Unnamed'}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => onEditProfile(profile)}
                  className="rounded border border-gray-300 px-3 py-1 text-sm text-gray-700 hover:bg-gray-50"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteProfile(profile.id)}
                  className="rounded border border-red-200 px-3 py-1 text-sm text-red-600 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
