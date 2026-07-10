'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { HoneypotField, useHoneypotField } from '@/components/auth/HoneypotField';
import {
  glassAuthButtonClassName,
  glassAuthFormClassName,
  glassAuthInputClassName,
  glassPanelStyle,
} from '@/components/navigation/glassPanelStyles';
import { useAuth } from '@/contexts/AuthContext';
import { changePassword } from '@/services/authService';
import { ApiError } from '@/services/apiClient';

interface HomeAccountPanelProps {
  isClosing: boolean;
  onClose: () => void;
  onClosed: () => void;
}

export function HomeAccountPanel({
  isClosing,
  onClose,
  onClosed,
}: HomeAccountPanelProps) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [website, setWebsite] = useHoneypotField();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    if (!isClosing) {
      return;
    }

    const timer = window.setTimeout(() => {
      onClosed();
    }, 320);

    return () => window.clearTimeout(timer);
  }, [isClosing, onClosed]);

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

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout();
      onClose();
      router.push('/');
    } finally {
      setLoggingOut(false);
    }
  }

  function handleAnimationEnd() {
    if (isClosing) {
      onClosed();
    }
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-[5%] print:hidden">
      <div
        className={`pointer-events-auto relative w-full max-w-[450px] px-6 py-6 ${glassAuthFormClassName} ${
          isClosing ? 'home-auth-form--exit' : 'home-auth-form--enter'
        }`}
        style={glassPanelStyle}
        role="dialog"
        aria-modal="true"
        aria-label="Account"
        onAnimationEnd={handleAnimationEnd}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 cursor-pointer rounded-full p-1 text-gray-600 transition-colors hover:bg-white/30 hover:text-gray-900"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between gap-3 pr-8">
            <p className="min-w-0 truncate text-sm text-gray-700">
              Signed in as:{' '}
              <span className="font-medium text-gray-900">{user?.email}</span>
            </p>
            <button
              type="button"
              onClick={() => void handleLogout()}
              disabled={loggingOut}
              className="shrink-0 cursor-pointer text-sm font-medium text-gray-900 underline-offset-2 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loggingOut ? 'Logging out...' : 'Logout'}
            </button>
          </div>

          <hr className="border-white/40" />

          <form
            onSubmit={(event) => void handleSubmit(event)}
            className="space-y-4"
          >
            <h2 className="text-xl font-semibold text-gray-900">
              Change Password
            </h2>

            <HoneypotField value={website} onChange={setWebsite} />

            <div>
              <label
                htmlFor="account-current-password"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Current Password
              </label>
              <input
                id="account-current-password"
                type="password"
                required
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                className={glassAuthInputClassName}
              />
            </div>

            <div>
              <label
                htmlFor="account-new-password"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                New Password
              </label>
              <input
                id="account-new-password"
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                className={glassAuthInputClassName}
              />
            </div>

            {message ? <p className="text-sm text-green-600">{message}</p> : null}
            {error ? <p className="text-sm text-red-600">{error}</p> : null}

            <button
              type="submit"
              disabled={submitting}
              className={`mt-2 w-full cursor-pointer ${glassAuthButtonClassName}`}
              style={glassPanelStyle}
            >
              {submitting ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
