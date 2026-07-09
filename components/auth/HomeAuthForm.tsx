'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { HoneypotField, useHoneypotField } from '@/components/auth/HoneypotField';
import {
  glassAuthButtonClassName,
  glassAuthFormClassName,
  glassPanelStyle,
} from '@/components/navigation/glassPanelStyles';
import { ApiError } from '@/services/apiClient';

export type HomeAuthMode = 'login' | 'register';

interface HomeAuthFormProps {
  mode: HomeAuthMode;
  isClosing: boolean;
  onClose: () => void;
  onSwitchMode: (mode: HomeAuthMode) => void;
  onSuccess: () => void;
  onClosed: () => void;
}

export function HomeAuthForm({
  mode,
  isClosing,
  onClose,
  onSwitchMode,
  onSuccess,
  onClosed,
}: HomeAuthFormProps) {
  const { login, register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [website, setWebsite] = useHoneypotField();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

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

    try {
      if (mode === 'login') {
        await login(email.trim(), password, website || undefined);
      } else {
        await register(
          email.trim(),
          password,
          name || undefined,
          website || undefined,
        );
      }

      onSuccess();
    } catch (submitError) {
      setError(
        submitError instanceof ApiError
          ? submitError.message
          : mode === 'login'
            ? 'Login failed'
            : 'Registration failed',
      );
    } finally {
      setSubmitting(false);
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
        aria-label={mode === 'login' ? 'Login' : 'Register'}
        onAnimationEnd={handleAnimationEnd}
      >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 rounded-full p-1 text-gray-600 transition-colors hover:bg-white/30 hover:text-gray-900"
      >
        <X className="h-5 w-5" />
      </button>

      <form
        onSubmit={(event) => void handleSubmit(event)}
        className="space-y-4 pt-2"
      >
        <h2 className="pr-8 text-xl font-semibold text-gray-900">
          {mode === 'login' ? 'Login' : 'Register'}
        </h2>

        <HoneypotField value={website} onChange={setWebsite} />

        {mode === 'register' ? (
          <div>
            <label
              htmlFor="home-auth-name"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Name (optional)
            </label>
            <input
              id="home-auth-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-[20px] border border-white/50 bg-white/60 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-white/80"
            />
          </div>
        ) : null}

        <div>
          <label
            htmlFor="home-auth-email"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            id="home-auth-email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-[20px] border border-white/50 bg-white/60 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-white/80"
          />
        </div>

        <div>
          <label
            htmlFor="home-auth-password"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            {mode === 'login'
              ? 'Password'
              : 'Password (min 8 characters)'}
          </label>
          <input
            id="home-auth-password"
            type="password"
            required
            minLength={mode === 'register' ? 8 : undefined}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-[20px] border border-white/50 bg-white/60 px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-white/80"
          />
        </div>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={submitting}
          className={`mt-4 w-full ${glassAuthButtonClassName}`}
          style={glassPanelStyle}
        >
          {submitting
            ? mode === 'login'
              ? 'Signing in...'
              : 'Creating account...'
            : mode === 'login'
              ? 'Sign in'
              : 'Create account'}
        </button>

        <p className="text-center text-sm text-gray-600">
          {mode === 'login' ? (
            <>
              No account?{' '}
              <button
                type="button"
                onClick={() => onSwitchMode('register')}
                className="font-medium text-gray-900 underline-offset-2 hover:underline"
              >
                Register
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => onSwitchMode('login')}
                className="font-medium text-gray-900 underline-offset-2 hover:underline"
              >
                Login
              </button>
            </>
          )}
        </p>
      </form>
      </div>
    </div>
  );
}
