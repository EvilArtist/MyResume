import { useEffect, useState } from 'react';
import {
  disableShare,
  enableShare,
  regenerateShare,
} from '../../services/cvApiService';

interface ShareControlsProps {
  cvId: string;
  initialShareToken: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ShareControls({
  cvId,
  initialShareToken,
  isOpen,
  onClose,
}: ShareControlsProps) {
  const [shareToken, setShareToken] = useState<string | null>(initialShareToken);
  const [shareUrl, setShareUrl] = useState<string | null>(
    initialShareToken ? `${window.location.origin}/share/${initialShareToken}` : null,
  );
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setShareToken(initialShareToken);
    setShareUrl(
      initialShareToken
        ? `${window.location.origin}/share/${initialShareToken}`
        : null,
    );
  }, [initialShareToken]);

  async function handleEnable() {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const result = await enableShare(cvId);
      setShareToken(result.shareToken);
      setShareUrl(result.shareUrl);
      setMessage('Sharing enabled');
    } catch (enableError) {
      setError(
        enableError instanceof Error
          ? enableError.message
          : 'Failed to enable sharing',
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleDisable() {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      await disableShare(cvId);
      setShareToken(null);
      setShareUrl(null);
      setMessage('Sharing disabled');
    } catch (disableError) {
      setError(
        disableError instanceof Error
          ? disableError.message
          : 'Failed to disable sharing',
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleRegenerate() {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const result = await regenerateShare(cvId);
      setShareToken(result.shareToken);
      setShareUrl(result.shareUrl);
      setMessage('Share link regenerated');
    } catch (regenerateError) {
      setError(
        regenerateError instanceof Error
          ? regenerateError.message
          : 'Failed to regenerate link',
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleCopy() {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    setMessage('Link copied to clipboard');
  }

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        aria-label="Close share panel"
        className="fixed inset-0 z-40 bg-black/20 print:hidden"
        onClick={onClose}
      />
      <div className="fixed bottom-24 left-1/2 z-50 w-80 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-lg bg-white p-4 shadow-lg print:hidden">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-900">Share CV</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded px-2 py-1 text-xs text-gray-500 hover:bg-gray-100"
          >
            Close
          </button>
        </div>

      {shareUrl ? (
        <div className="space-y-2">
          <input
            readOnly
            value={shareUrl}
            className="w-full rounded border border-gray-300 px-2 py-1 text-xs"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleCopy()}
              className="rounded bg-gray-900 px-3 py-1 text-xs text-white disabled:opacity-50"
            >
              Copy link
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleRegenerate()}
              className="rounded border border-gray-300 px-3 py-1 text-xs disabled:opacity-50"
            >
              Regenerate
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleDisable()}
              className="rounded border border-red-200 px-3 py-1 text-xs text-red-600 disabled:opacity-50"
            >
              Disable
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={busy}
          onClick={() => void handleEnable()}
          className="rounded bg-gray-900 px-3 py-1 text-xs text-white disabled:opacity-50"
        >
          Enable public link
        </button>
      )}

      {message ? <p className="mt-2 text-xs text-green-600">{message}</p> : null}
      {error ? <p className="mt-2 text-xs text-red-600">{error}</p> : null}
      {shareToken ? (
        <p className="mt-2 text-xs text-gray-500">
          Anyone with this link can view this CV.
        </p>
      ) : null}
      </div>
    </>
  );
}
