'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Download,
  Eye,
  Pencil,
  Save,
  Share2,
} from 'lucide-react';
import { BottomNavBar, type BottomNavItem } from '@/components/navigation/BottomNavBar';
import { ShareControls } from '@/components/cv/ShareControls';
import { FormField, TextInput } from '@/components/editor/FormField';
import { SectionSwiper } from '@/components/editor/SectionSwiper';
import { CertificationsFormSection } from '@/components/editor/sections/CertificationsFormSection';
import { ContactFormSection } from '@/components/editor/sections/ContactFormSection';
import { EducationFormSection } from '@/components/editor/sections/EducationFormSection';
import { ExperienceFormSection } from '@/components/editor/sections/ExperienceFormSection';
import { ProfileFormSection } from '@/components/editor/sections/ProfileFormSection';
import { SkillsFormSection } from '@/components/editor/sections/SkillsFormSection';
import { ThemeFormSection } from '@/components/editor/sections/ThemeFormSection';
import { FormSectionTabs } from '@/components/resume/FormSectionTabs';
import { RESUME_FORM_SECTIONS } from '@/components/resume/resumeSections';
import { ScaledCvPreview } from '@/components/profile/ScaledCvPreview';
import { useToast } from '@/components/toast/ToastProvider';
import { emptyCvData } from '@/data/cvData';
import { defaultTheme } from '@/data/themeConfig';
import { createCv, getCv, updateCv } from '@/services/cvApiService';
import { ApiError } from '@/services/apiClient';
import {
  getFirstInvalidResumeSectionIndex,
  validateCvFormData,
  type CvFormFieldErrors,
} from '@/lib/validation/cvFormValidation';
import { renderTemplate } from '@/templates';
import type { CvData, ThemeConfig } from '@/types/cv';

interface ResumeDetailPageClientProps {
  resumeId: string;
}

export function ResumeDetailPageClient({
  resumeId,
}: ResumeDetailPageClientProps) {
  const router = useRouter();
  const { showError } = useToast();
  const isNewResume = resumeId === 'new';
  const canShare = !isNewResume;

  const [loading, setLoading] = useState(!isNewResume);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [draftData, setDraftData] = useState<CvData | null>(
    isNewResume ? emptyCvData : null,
  );
  const [draftTheme, setDraftTheme] = useState<ThemeConfig | null>(
    isNewResume ? defaultTheme : null,
  );
  const [resumeName, setResumeName] = useState('');
  const [shareToken, setShareToken] = useState<string | null>(null);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [mode, setMode] = useState<'edit' | 'preview'>('edit');
  const [shareOpen, setShareOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<CvFormFieldErrors>({});

  useEffect(() => {
    if (isNewResume) {
      setShareOpen(false);
      return;
    }

    void (async () => {
      setLoading(true);
      setLoadError(null);

      try {
        const resume = await getCv(resumeId);
        setDraftData(resume.cvData);
        setDraftTheme(resume.themeConfig);
        setResumeName(resume.name);
        setShareToken(resume.shareToken);
      } catch (error) {
        setLoadError(
          error instanceof ApiError ? error.message : 'Failed to load resume',
        );
      } finally {
        setLoading(false);
      }
    })();
  }, [isNewResume, resumeId]);

  async function handleSave() {
    if (!draftData || !draftTheme) return;

    const validation = validateCvFormData(draftData);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      if (validation.message) {
        showError(validation.message);
      }
      setActiveSectionIndex(getFirstInvalidResumeSectionIndex(validation.errors));
      setMode('edit');
      return;
    }

    setSaving(true);
    setFieldErrors({});

    try {
      if (isNewResume) {
        const resume = await createCv({
          name: resumeName,
          cvData: draftData,
          themeConfig: draftTheme,
        });
        router.replace(`/resumes/${resume.id}`);
        return;
      }

      const resume = await updateCv(resumeId, {
        name: resumeName,
        cvData: draftData,
        themeConfig: draftTheme,
      });
      setShareToken(resume.shareToken);
    } catch (error) {
      showError(
        error instanceof ApiError ? error.message : 'Failed to save resume',
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 text-sm text-gray-600">
        Loading resume...
      </div>
    );
  }

  if (loadError || !draftData || !draftTheme) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-100 px-4 text-sm text-red-600">
        <p>{loadError ?? 'Unable to load resume.'}</p>
        <Link href="/resumes" className="text-blue-600 hover:underline">
          Back to resumes
        </Link>
      </div>
    );
  }

  const isPreviewMode = mode === 'preview';
  const isEditMode = mode === 'edit';

  const bottomNavItems: BottomNavItem[] = [
    ...(isEditMode
      ? [
          {
            id: 'preview',
            label: 'Preview',
            icon: <Eye className="h-4 w-4" />,
            onClick: () => setMode('preview'),
          },
        ]
      : [
          {
            id: 'edit',
            label: 'Edit',
            icon: <Pencil className="h-4 w-4" />,
            onClick: () => setMode('edit'),
          },
        ]),
    {
      id: 'export',
      label: 'Export',
      icon: <Download className="h-4 w-4" />,
      onClick: () => window.print(),
    },
    ...(canShare
      ? [
          {
            id: 'share',
            label: 'Share',
            icon: <Share2 className="h-4 w-4" />,
            active: shareOpen,
            onClick: () => setShareOpen((open) => !open),
          },
        ]
      : []),
    {
      id: 'save',
      label: saving ? 'Saving...' : 'Save',
      icon: <Save className="h-4 w-4" />,
      disabled: saving,
      onClick: () => void handleSave(),
    },
  ];

  return (
    <>
      <div className="hidden print:block">
        {renderTemplate(draftTheme.templateId, {
          data: draftData,
          theme: draftTheme,
        })}
      </div>

      <div className="flex h-screen flex-col bg-gray-100 print:hidden">
        <header className="z-[1] flex shrink-0 items-center border-b border-gray-200 bg-white px-4 py-3">
          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 flex-1 items-center gap-1.5 text-sm text-gray-600"
          >
            <Link href="/" className="shrink-0 hover:text-gray-900">
              🏠 Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/resumes" className="shrink-0 hover:text-gray-900">
              My Resumes
            </Link>
            <span aria-hidden="true">/</span>
            <span className="min-w-0 truncate font-semibold text-gray-900">
              {resumeName || (isNewResume ? 'New Resume' : 'Resume')}
            </span>
          </nav>
        </header>

        <div className="flex min-h-0 flex-1">
          <div
            className={[
              'min-h-0 overflow-y-auto bg-gray-50 pb-28',
              isPreviewMode
                ? 'w-full'
                : 'hidden md:block md:w-1/2 md:border-r md:border-gray-200',
            ].join(' ')}
          >
            <div className="flex h-full items-start justify-center p-4">
              {isPreviewMode ? (
                <div className="mx-auto max-w-4xl">
                  {renderTemplate(draftTheme.templateId, {
                    data: draftData,
                    theme: draftTheme,
                  })}
                </div>
              ) : (
                <ScaledCvPreview
                  data={draftData}
                  theme={draftTheme}
                  containerFill={0.9}
                />
              )}
            </div>
          </div>

          <div
            className={[
              'flex min-h-0 flex-col bg-white pb-28',
              isEditMode ? 'w-full md:w-1/2' : 'hidden',
            ].join(' ')}
          >
            <FormSectionTabs
              sections={RESUME_FORM_SECTIONS}
              activeIndex={activeSectionIndex}
              onChange={setActiveSectionIndex}
            />

            <div className="min-h-0 flex-1">
              <SectionSwiper
                sections={RESUME_FORM_SECTIONS}
                activeIndex={activeSectionIndex}
                onActiveIndexChange={setActiveSectionIndex}
                hideHeader
                renderSection={(section) => {
                  switch (section.id) {
                    case 'general':
                      return (
                        <div className="space-y-4">
                          <FormField label="Resume name">
                            <TextInput
                              value={resumeName}
                              onChange={(event) =>
                                setResumeName(event.target.value)
                              }
                            />
                          </FormField>
                          <ProfileFormSection
                            data={draftData}
                            errors={fieldErrors}
                            onChange={(updater) => {
                              setFieldErrors((current) => ({
                                ...current,
                                fullName: undefined,
                              }));
                              setDraftData((current) =>
                                current ? updater(current) : current,
                              );
                            }}
                          />
                        </div>
                      );
                    case 'contact':
                      return (
                        <ContactFormSection
                          data={draftData}
                          errors={fieldErrors}
                          onChange={(updater) => {
                            setFieldErrors((current) => ({
                              ...current,
                              phone: undefined,
                              email: undefined,
                              contactLinks: undefined,
                            }));
                            setDraftData((current) =>
                              current ? updater(current) : current,
                            );
                          }}
                        />
                      );
                    case 'education':
                      return (
                        <EducationFormSection
                          data={draftData}
                          errors={fieldErrors.education}
                          onChange={(updater) => {
                            setFieldErrors((current) => ({
                              ...current,
                              education: undefined,
                            }));
                            setDraftData((current) =>
                              current ? updater(current) : current,
                            );
                          }}
                        />
                      );
                    case 'skills':
                      return (
                        <SkillsFormSection
                          data={draftData}
                          errors={fieldErrors.skills}
                          onChange={(updater) => {
                            setFieldErrors((current) => ({
                              ...current,
                              skills: undefined,
                            }));
                            setDraftData((current) =>
                              current ? updater(current) : current,
                            );
                          }}
                        />
                      );
                    case 'certifications':
                      return (
                        <CertificationsFormSection
                          data={draftData}
                          errors={fieldErrors.certifications}
                          onChange={(updater) => {
                            setFieldErrors((current) => ({
                              ...current,
                              certifications: undefined,
                            }));
                            setDraftData((current) =>
                              current ? updater(current) : current,
                            );
                          }}
                        />
                      );
                    case 'experience':
                      return (
                        <ExperienceFormSection
                          data={draftData}
                          errors={fieldErrors.experience}
                          onChange={(updater) => {
                            setFieldErrors((current) => ({
                              ...current,
                              experience: undefined,
                            }));
                            setDraftData((current) =>
                              current ? updater(current) : current,
                            );
                          }}
                        />
                      );
                    case 'template':
                      return (
                        <ThemeFormSection
                          theme={draftTheme}
                          onChange={(updater) =>
                            setDraftTheme((current) =>
                              current ? updater(current) : current,
                            )
                          }
                        />
                      );
                    default:
                      return null;
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {canShare ? (
        <ShareControls
          cvId={resumeId}
          initialShareToken={shareToken}
          isOpen={shareOpen}
          onClose={() => setShareOpen(false)}
        />
      ) : null}

      <BottomNavBar items={bottomNavItems} />
    </>
  );
}
