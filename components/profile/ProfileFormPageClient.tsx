'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { BottomNavBar } from '@/components/navigation/BottomNavBar';
import { FormField, TextInput } from '@/components/editor/FormField';
import { SectionSwiper } from '@/components/editor/SectionSwiper';
import { CertificationsFormSection } from '@/components/editor/sections/CertificationsFormSection';
import { ContactFormSection } from '@/components/editor/sections/ContactFormSection';
import { EducationFormSection } from '@/components/editor/sections/EducationFormSection';
import { ExperienceFormSection } from '@/components/editor/sections/ExperienceFormSection';
import { ProfileFormSection } from '@/components/editor/sections/ProfileFormSection';
import { SkillsFormSection } from '@/components/editor/sections/SkillsFormSection';
import { ProfilePreviewPanel } from '@/components/profile/ProfilePreviewPanel';
import { PROFILE_FORM_SECTIONS } from '@/components/profile/profileSections';
import {
  applyTemplateDefaults,
  TEMPLATE_OPTIONS,
} from '@/components/profile/themeUtils';
import { cvData } from '@/data/cvData';
import { defaultTheme } from '@/data/themeConfig';
import {
  createProfile,
  getProfile,
  updateProfile,
} from '@/services/profileService';
import { ApiError } from '@/services/apiClient';
import type { CvData, TemplateId, ThemeConfig } from '@/types/cv';

interface ProfileFormPageClientProps {
  profileId?: string;
}

export function ProfileFormPageClient({ profileId }: ProfileFormPageClientProps) {
  const router = useRouter();
  const isNew = !profileId;

  const [loading, setLoading] = useState(!isNew);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [draftData, setDraftData] = useState<CvData>(cvData);
  const [profileName, setProfileName] = useState('New Profile');
  const [theme, setTheme] = useState<ThemeConfig>(defaultTheme);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [mode, setMode] = useState<'edit' | 'preview'>('edit');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (!profileId) return;

    void (async () => {
      setLoading(true);
      setLoadError(null);

      try {
        const profile = await getProfile(profileId);
        setDraftData(profile.cvData);
        setProfileName(profile.name);
      } catch (error) {
        setLoadError(
          error instanceof ApiError ? error.message : 'Failed to load profile',
        );
      } finally {
        setLoading(false);
      }
    })();
  }, [profileId]);

  async function handleSave() {
    setSaving(true);
    setSaveError(null);

    try {
      if (isNew) {
        await createProfile({ name: profileName, cvData: draftData });
      } else {
        await updateProfile(profileId, {
          name: profileName,
          cvData: draftData,
        });
      }
      router.push('/profiles');
    } catch (error) {
      setSaveError(
        error instanceof ApiError ? error.message : 'Failed to save profile',
      );
    } finally {
      setSaving(false);
    }
  }

  function handleTemplateChange(templateId: TemplateId) {
    setTheme((current) => ({
      ...current,
      templateId,
      ...applyTemplateDefaults(templateId),
    }));
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 text-sm text-gray-600">
        Loading profile...
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-100 px-4 text-sm text-red-600">
        <p>{loadError}</p>
        <Link href="/profiles" className="text-blue-600 hover:underline">
          Back to profiles
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-4 pb-28">
      <div className="mx-auto max-w-5xl rounded-xl bg-white p-6 shadow-lg print:max-w-none">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-1">
            <Link
              href="/profiles"
              aria-label="Back to profiles"
              className="rounded p-1 text-gray-700 transition hover:bg-gray-200"
            >
              <ChevronLeft className="h-6 w-6" />
            </Link>
            <h1 className="truncate text-lg font-semibold text-gray-900">
              {isNew ? 'New Profile' : profileName}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setMode((current) => (current === 'edit' ? 'preview' : 'edit'))
              }
              className="rounded border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
            >
              {mode === 'edit' ? 'Preview' : 'Edit'}
            </button>
            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={saving}
              className="rounded bg-gray-900 px-3 py-1.5 text-sm text-white disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>

        {saveError ? (
          <p className="mb-4 text-sm text-red-600">{saveError}</p>
        ) : null}

        <div
          className={`flex flex-col overflow-hidden rounded-lg border border-gray-200 ${
            mode === 'edit' ? 'min-h-[calc(100vh-11rem)]' : ''
          }`}
        >
          {mode === 'preview' ? (
            <ProfilePreviewPanel
              data={draftData}
              theme={theme}
              onThemeChange={(updater) =>
                setTheme((current) => updater(current))
              }
            />
          ) : (
            <SectionSwiper
              sections={PROFILE_FORM_SECTIONS}
              activeIndex={activeSectionIndex}
              onActiveIndexChange={setActiveSectionIndex}
              hideHeader
              renderSection={(section) => {
                switch (section.id) {
                  case 'general':
                    return (
                      <div className="space-y-4">
                        <FormField label="Profile name">
                          <TextInput
                            value={profileName}
                            onChange={(event) =>
                              setProfileName(event.target.value)
                            }
                          />
                        </FormField>
                        <ProfileFormSection
                          data={draftData}
                          onChange={(updater) =>
                            setDraftData((current) => updater(current))
                          }
                        />
                      </div>
                    );
                  case 'contact':
                    return (
                      <ContactFormSection
                        data={draftData}
                        onChange={(updater) =>
                          setDraftData((current) => updater(current))
                        }
                      />
                    );
                  case 'education':
                    return (
                      <EducationFormSection
                        data={draftData}
                        onChange={(updater) =>
                          setDraftData((current) => updater(current))
                        }
                      />
                    );
                  case 'skills':
                    return (
                      <SkillsFormSection
                        data={draftData}
                        onChange={(updater) =>
                          setDraftData((current) => updater(current))
                        }
                      />
                    );
                  case 'certifications':
                    return (
                      <CertificationsFormSection
                        data={draftData}
                        onChange={(updater) =>
                          setDraftData((current) => updater(current))
                        }
                      />
                    );
                  case 'experience':
                    return (
                      <ExperienceFormSection
                        data={draftData}
                        onChange={(updater) =>
                          setDraftData((current) => updater(current))
                        }
                      />
                    );
                  default:
                    return null;
                }
              }}
            />
          )}
        </div>
      </div>

      {mode === 'edit' ? (
        <BottomNavBar
          compact
          items={PROFILE_FORM_SECTIONS.map((section, index) => ({
            id: section.id,
            label: section.label,
            active: activeSectionIndex === index,
            onClick: () => setActiveSectionIndex(index),
          }))}
        />
      ) : null}

      {mode === 'preview' ? (
        <BottomNavBar
          compact
          items={TEMPLATE_OPTIONS.map((template) => ({
            id: template.id,
            label: template.navLabel,
            active: theme.templateId === template.id,
            onClick: () => handleTemplateChange(template.id),
          }))}
        />
      ) : null}
    </div>
  );
}
