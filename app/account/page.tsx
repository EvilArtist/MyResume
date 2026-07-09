'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { changePassword } from '@/services/authService';
import { HoneypotField, useHoneypotField } from '@/components/auth/HoneypotField';
import { ApiError } from '@/services/apiClient';

export default function AccountPage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [website, setWebsite] = useHoneypotField();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setMessage(null);

    try {
      const result = await changePassword({
        currentPassword,
        newPassword,
        website: website || undefined,
      });
      setMessage(result.message);
      setCurrentPassword('');
      setNewPassword('');
    } catch (submitError) {
      setError(
        submitError instanceof ApiError
          ? submitError.message
          : 'Failed to change password',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto max-w-md">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">Account</h1>
          <Link href="/" className="text-sm text-blue-600 hover:underline">
            Back to home
          </Link>
        </div>

        <form
          onSubmit={(event) => void handleSubmit(event)}
          className="relative space-y-4 rounded-lg bg-white p-6 shadow"
        >
          <h2 className="text-lg font-medium text-gray-900">Change password</h2>
          <HoneypotField value={website} onChange={setWebsite} />

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Current password
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              New password (min 8 characters)
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2"
            />
          </div>

          {message ? <p className="text-sm text-green-600">{message}</p> : null}
          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded bg-gray-900 px-4 py-2 text-white disabled:opacity-50"
          >
            {submitting ? 'Updating...' : 'Update password'}
          </button>
        </form>
      </div>
    </div>
  );
}
