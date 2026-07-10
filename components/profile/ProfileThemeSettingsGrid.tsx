import type { PageBackground, PatternName, ThemeConfig } from '@/types/cv';
import { backgroundPatternRegister } from '@/data/backgroundPatternRegister';
import '@/data/registerTemplates';
import { ColorInput, FormField, SelectInput, TextInput } from '@/components/editor/FormField';

interface ProfileThemeSettingsGridProps {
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

export function ProfileThemeSettingsGrid({
  theme,
  onChange,
}: ProfileThemeSettingsGridProps) {
  const pageBackground = theme.pageBackground;
  const backgroundPatterns = backgroundPatternRegister.getAll();

  return (
    <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
      <FormField label="Accent color" layout="inline">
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

      <FormField label="Sidebar background" layout="inline">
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

      <FormField label="Header background" layout="inline">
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
        <FormField label="Background color" layout="inline">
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
