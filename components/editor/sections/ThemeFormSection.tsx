'use client';

import { useCallback, useEffect, useState } from 'react';
import type { CvData, PageBackground, PatternName, TemplateId, ThemeConfig } from '../../../types/cv';
import { backgroundPatternRegister } from '@/data/backgroundPatternRegister';
import '@/data/registerTemplates';
import { ColorInput, FormField, SelectInput, TextInput } from '../FormField';
import { TemplatePickerModal } from '@/components/cv/TemplatePickerModal';
import {
  applyTemplateDefaults,
  getTemplateOptions,
  type TemplateOption,
} from '@/components/profile/themeUtils';
import { loadCustomTemplateBundle } from '@/lib/loadCustomTemplateBundle';
import { useToast } from '@/components/toast/ToastProvider';

interface ThemeFormSectionProps {
  theme: ThemeConfig;
  previewData: CvData;
  onChange: (updater: (current: ThemeConfig) => ThemeConfig) => void;
}

function createPageBackground(type: PageBackground['type']): PageBackground {
  switch (type) {
    case 'solid':
      return { type: 'solid', color: '#f0f0f0' };
    case 'image':
      return { type: 'image', imageSrc: '' };
    case 'pattern':
      return { type: 'pattern', pattern: 'light-gray-diagonal' };
  }
}

export function ThemeFormSection({ theme, previewData, onChange }: ThemeFormSectionProps) {
  const { showError, showSuccess } = useToast();
  const pageBackground = theme.pageBackground;
  const backgroundPatterns = backgroundPatternRegister.getAll();
  const [templateOptions, setTemplateOptions] = useState<TemplateOption[]>(() =>
    getTemplateOptions(),
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const [loadingCustomTemplate, setLoadingCustomTemplate] = useState(false);
  const [customTemplateUrlInput, setCustomTemplateUrlInput] = useState(
    theme.customTemplateUrl ?? '',
  );

  const refreshTemplateOptions = useCallback(() => {
    setTemplateOptions(getTemplateOptions());
  }, []);

  useEffect(() => {
    setCustomTemplateUrlInput(theme.customTemplateUrl ?? '');
  }, [theme.customTemplateUrl]);

  useEffect(() => {
    const url = theme.customTemplateUrl?.trim();
    if (!url) {
      return;
    }

    void loadCustomTemplateBundle(url)
      .then(() => refreshTemplateOptions())
      .catch(() => {
        // ResumeDetailPageClient surfaces load errors when opening saved resumes.
      });
  }, [theme.customTemplateUrl, refreshTemplateOptions]);

  async function handleLoadCustomTemplate() {
    const url = customTemplateUrlInput.trim();
    if (!url) {
      showError('Enter a custom template bundle URL.');
      return;
    }

    setLoadingCustomTemplate(true);

    try {
      await loadCustomTemplateBundle(url);
      refreshTemplateOptions();
      onChange((current) => ({
        ...current,
        customTemplateUrl: url,
      }));
      showSuccess('Custom template loaded.');
    } catch (error) {
      showError(
        error instanceof Error ? error.message : 'Failed to load custom template bundle.',
      );
    } finally {
      setLoadingCustomTemplate(false);
    }
  }

  const selectedTemplateLabel =
    templateOptions.find((template) => template.id === theme.templateId)?.label ??
    theme.templateId;

  function handleApplyTemplate(templateId: TemplateId) {
    onChange((current) => ({
      ...current,
      templateId,
      ...applyTemplateDefaults(templateId),
    }));
    setPickerOpen(false);
  }

  return (
    <div className="space-y-4">
      <FormField label="Template">
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-left text-sm text-gray-900 hover:bg-gray-50"
        >
          {selectedTemplateLabel}
        </button>
      </FormField>

      <TemplatePickerModal
        isOpen={pickerOpen}
        data={previewData}
        templates={templateOptions}
        currentTemplateId={theme.templateId}
        onClose={() => setPickerOpen(false)}
        onApply={handleApplyTemplate}
      />

      <FormField label="Custom template URL">
        <div className="flex gap-2">
          <TextInput
            value={customTemplateUrlInput}
            placeholder="https://example.com/my-template.js"
            onChange={(event) => setCustomTemplateUrlInput(event.target.value)}
          />
          <button
            type="button"
            disabled={loadingCustomTemplate}
            onClick={() => void handleLoadCustomTemplate()}
            className="shrink-0 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loadingCustomTemplate ? 'Loading...' : 'Load template'}
          </button>
        </div>
      </FormField>

      <FormField label="Accent color">
        <ColorInput
          value={theme.accentColor}
          onChange={(event) =>
            onChange((current) => ({
              ...current,
              accentColor: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField label="Sidebar background">
        <ColorInput
          value={theme.sidebarBackground}
          onChange={(event) =>
            onChange((current) => ({
              ...current,
              sidebarBackground: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField label="Header background">
        <ColorInput
          value={theme.headerBackground}
          onChange={(event) =>
            onChange((current) => ({
              ...current,
              headerBackground: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField label="Page background type">
        <SelectInput
          value={pageBackground.type}
          onChange={(event) =>
            onChange((current) => ({
              ...current,
              pageBackground: createPageBackground(
                event.target.value as PageBackground['type'],
              ),
            }))
          }
        >
          <option value="pattern">Pattern</option>
          <option value="solid">Solid</option>
          <option value="image">Image</option>
        </SelectInput>
      </FormField>

      {pageBackground.type === 'pattern' ? (
        <FormField label="Pattern">
          <SelectInput
            value={pageBackground.pattern}
            onChange={(event) =>
              onChange((current) => ({
                ...current,
                pageBackground: {
                  type: 'pattern',
                  pattern: event.target.value as PatternName,
                },
              }))
            }
          >
            {backgroundPatterns.map((pattern) => (
              <option key={pattern.name} value={pattern.name}>
                {pattern.label}
              </option>
            ))}
          </SelectInput>
        </FormField>
      ) : null}

      {pageBackground.type === 'solid' ? (
        <FormField label="Background color">
          <ColorInput
            value={pageBackground.color}
            onChange={(event) =>
              onChange((current) => ({
                ...current,
                pageBackground: {
                  type: 'solid',
                  color: event.target.value,
                },
              }))
            }
          />
        </FormField>
      ) : null}

      {pageBackground.type === 'image' ? (
        <FormField label="Background image URL">
          <TextInput
            value={pageBackground.imageSrc}
            placeholder="https://..."
            onChange={(event) =>
              onChange((current) => ({
                ...current,
                pageBackground: {
                  type: 'image',
                  imageSrc: event.target.value,
                },
              }))
            }
          />
        </FormField>
      ) : null}
    </div>
  );
}
