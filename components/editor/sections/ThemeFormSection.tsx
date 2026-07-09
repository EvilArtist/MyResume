import type { PageBackground, PatternName, TemplateId, ThemeConfig } from '../../../types/cv';
import { ColorInput, FormField, SelectInput, TextInput } from '../FormField';
import {
  applyTemplateDefaults,
  TEMPLATE_OPTIONS,
} from '@/components/profile/themeUtils';

interface ThemeFormSectionProps {
  theme: ThemeConfig;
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

export function ThemeFormSection({ theme, onChange }: ThemeFormSectionProps) {
  const pageBackground = theme.pageBackground;

  return (
    <div className="space-y-4">
      <FormField label="Template">
        <SelectInput
          value={theme.templateId}
          onChange={(event) =>
            onChange((current) => ({
              ...current,
              templateId: event.target.value as TemplateId,
              ...applyTemplateDefaults(event.target.value as TemplateId),
            }))
          }
        >
          {TEMPLATE_OPTIONS.map((template) => (
            <option key={template.id} value={template.id}>
              {template.label}
            </option>
          ))}
        </SelectInput>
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

      {theme.templateId === 'peach-sidebar' ||
      theme.templateId === 'yellow-sidebar' ||
      theme.templateId === 'green-sidebar' ||
      theme.templateId === 'golden-charcoal' ||
      theme.templateId === 'slate-gold' ? (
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
      ) : null}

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
            <option value="light-gray-diagonal">Light gray diagonal</option>
            <option value="brown-eggs">Brown eggs</option>
            <option value="deep-ocean-glow">Deep ocean glow</option>
            <option value="wood-001">Wood - Light birch</option>
            <option value="wood-002">Wood - Dark walnut</option>
            <option value="wood-003">Wood - Natural maple</option>
            <option value="wood-004">Wood - Medium oak</option>
            <option value="wood-005">Wood - Cherry red</option>
            <option value="wood-006">Wood - Ebony dark</option>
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
