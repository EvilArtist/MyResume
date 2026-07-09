import { useCallback, useEffect, useMemo, useState } from 'react';
import { saveCv } from '../services/cvService';
import type { CvData, ThemeConfig } from '../types/cv';

function cloneCvData(data: CvData): CvData {
  return structuredClone(data);
}

function cloneTheme(theme: ThemeConfig): ThemeConfig {
  return structuredClone(theme);
}

interface UseCvEditorOptions {
  onSaved?: (data: CvData, theme: ThemeConfig) => void;
}

interface UseCvEditorResult {
  displayData: CvData | null;
  displayTheme: ThemeConfig | null;
  draftData: CvData | null;
  draftTheme: ThemeConfig | null;
  isEditing: boolean;
  isSaving: boolean;
  saveError: string | null;
  startEdit: () => void;
  closeEdit: () => void;
  save: () => Promise<void>;
  updateDraftData: (updater: (current: CvData) => CvData) => void;
  updateDraftTheme: (updater: (current: ThemeConfig) => ThemeConfig) => void;
}

export function useCvEditor(
  cvId: string,
  savedData: CvData | null,
  savedTheme: ThemeConfig | null,
  options: UseCvEditorOptions = {},
): UseCvEditorResult {
  const [localData, setLocalData] = useState<CvData | null>(null);
  const [localTheme, setLocalTheme] = useState<ThemeConfig | null>(null);
  const [draftData, setDraftData] = useState<CvData | null>(null);
  const [draftTheme, setDraftTheme] = useState<ThemeConfig | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (savedData) {
      setLocalData(savedData);
    }
  }, [savedData]);

  useEffect(() => {
    if (savedTheme) {
      setLocalTheme(savedTheme);
    }
  }, [savedTheme]);

  const startEdit = useCallback(() => {
    if (!localData || !localTheme) {
      return;
    }

    setDraftData(cloneCvData(localData));
    setDraftTheme(cloneTheme(localTheme));
    setSaveError(null);
    setIsEditing(true);
  }, [localData, localTheme]);

  const closeEdit = useCallback(() => {
    if (draftData && draftTheme) {
      setLocalData(cloneCvData(draftData));
      setLocalTheme(cloneTheme(draftTheme));
    }

    setDraftData(null);
    setDraftTheme(null);
    setSaveError(null);
    setIsEditing(false);
  }, [draftData, draftTheme]);

  const save = useCallback(async () => {
    if (!draftData || !draftTheme) {
      return;
    }

    setIsSaving(true);
    setSaveError(null);

    try {
      await saveCv(cvId, draftData, draftTheme);

      setLocalData(cloneCvData(draftData));
      setLocalTheme(cloneTheme(draftTheme));
      options.onSaved?.(draftData, draftTheme);
      setDraftData(null);
      setDraftTheme(null);
      setIsEditing(false);
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : 'Failed to save changes',
      );
    } finally {
      setIsSaving(false);
    }
  }, [cvId, draftData, draftTheme, options]);

  const updateDraftData = useCallback(
    (updater: (current: CvData) => CvData) => {
      setDraftData((current) => {
        if (!current) {
          return current;
        }

        return updater(current);
      });
    },
    [],
  );

  const updateDraftTheme = useCallback(
    (updater: (current: ThemeConfig) => ThemeConfig) => {
      setDraftTheme((current) => {
        if (!current) {
          return current;
        }

        return updater(current);
      });
    },
    [],
  );

  const displayData = useMemo(
    () => (isEditing ? draftData : localData),
    [draftData, isEditing, localData],
  );

  const displayTheme = useMemo(
    () => (isEditing ? draftTheme : localTheme),
    [draftTheme, isEditing, localTheme],
  );

  return {
    displayData,
    displayTheme,
    draftData,
    draftTheme,
    isEditing,
    isSaving,
    saveError,
    startEdit,
    closeEdit,
    save,
    updateDraftData,
    updateDraftTheme,
  };
}
