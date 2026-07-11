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
import { changePassword, generateAgentToken } from '@/services/authService';
import type { AgentTokenResponse } from '@/services/authService';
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
  const [agentToken, setAgentToken] = useState<AgentTokenResponse | null>(null);
  const [tokenError, setTokenError] = useState<string | null>(null);
  const [tokenMessage, setTokenMessage] = useState<string | null>(null);
  const [generatingToken, setGeneratingToken] = useState(false);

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

  async function handleGenerateToken() {
    setGeneratingToken(true);
    setTokenError(null);
    setTokenMessage(null);

    try {
      const result = await generateAgentToken();
      setAgentToken(result);
      setTokenMessage('Token generated. It expires in 10 minutes.');
    } catch (generateError) {
      setAgentToken(null);
      setTokenError(
        generateError instanceof ApiError
          ? generateError.message
          : 'Failed to generate token',
      );
    } finally {
      setGeneratingToken(false);
    }
  }

  async function handleCopyToken() {
    if (!agentToken?.token) {
      return;
    }

    await navigator.clipboard.writeText(agentToken.token);
    setTokenMessage('Token copied to clipboard');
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

          <hr className="border-white/40" />

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">
              AI Agent Token
            </h2>
            <p className="text-sm text-gray-600">
              Generate a short-lived token for AI agents to list, create, edit,
              and read your resumes as JSON via the API.
            </p>

            {agentToken ? (
              <div className="space-y-2">
                <label
                  htmlFor="agent-token"
                  className="block text-sm font-medium text-gray-700"
                >
                  Token (expires {new Date(agentToken.expiresAt).toLocaleTimeString()})
                </label>
                <input
                  id="agent-token"
                  readOnly
                  value={agentToken.token}
                  className={`${glassAuthInputClassName} font-mono text-xs`}
                />
                <p className="text-xs text-gray-500">
                  Use header:{' '}
                  <code className="rounded bg-white/40 px-1">
                    Authorization: Bearer &lt;token&gt;
                  </code>
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopyToken()}
                    className={`cursor-pointer px-4 py-2 text-sm ${glassAuthButtonClassName}`}
                    style={glassPanelStyle}
                  >
                    Copy Token
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleGenerateToken()}
                    disabled={generatingToken}
                    className="cursor-pointer rounded-full border border-white/50 bg-white/20 px-4 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {generatingToken ? 'Generating...' : 'Regenerate'}
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void handleGenerateToken()}
                disabled={generatingToken}
                className={`w-full cursor-pointer ${glassAuthButtonClassName}`}
                style={glassPanelStyle}
              >
                {generatingToken ? 'Generating...' : 'Generate Token'}
              </button>
            )}

            {tokenMessage ? (
              <p className="text-sm text-green-600">{tokenMessage}</p>
            ) : null}
            {tokenError ? (
              <p className="text-sm text-red-600">{tokenError}</p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
