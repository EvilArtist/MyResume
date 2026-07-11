import type { CvData, ThemeConfig } from '../../types/cv';
import type { CvFormFieldErrors } from '@/lib/validation/cvFormValidation';
import { SectionSwiper } from './SectionSwiper';
import { EducationFormSection } from './sections/EducationFormSection';
import { ContactFormSection } from './sections/ContactFormSection';
import { CertificationsFormSection } from './sections/CertificationsFormSection';
import { ExperienceFormSection } from './sections/ExperienceFormSection';
import { ProfileFormSection } from './sections/ProfileFormSection';
import { SkillsFormSection } from './sections/SkillsFormSection';
import { ThemeFormSection } from './sections/ThemeFormSection';

type SectionId =
  | 'profile'
  | 'contact'
  | 'education'
  | 'skills'
  | 'certifications'
  | 'experience'
  | 'theme';

interface EditDrawerProps {
  isOpen: boolean;
  draftData: CvData;
  draftTheme: ThemeConfig;
  fieldErrors?: CvFormFieldErrors;
  onClose: () => void;
  onDataChange: (updater: (current: CvData) => CvData) => void;
  onThemeChange: (updater: (current: ThemeConfig) => ThemeConfig) => void;
}

const sections: { id: SectionId; label: string }[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'contact', label: 'Contact' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'experience', label: 'Experience' },
  { id: 'theme', label: 'Theme' },
];

export function EditDrawer({
  isOpen,
  draftData,
  draftTheme,
  fieldErrors,
  onClose,
  onDataChange,
  onThemeChange,
}: EditDrawerProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        aria-label="Close editor"
        onClick={onClose}
        className="fixed inset-0 z-20 bg-black/30 print:hidden lg:bg-transparent"
      />

      <aside className="fixed inset-y-0 right-0 z-20 flex w-[min(400px,90vw)] flex-col border-l border-gray-200 bg-white shadow-xl print:hidden">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="text-sm font-bold uppercase tracking-wide text-gray-900">
            Edit CV
          </h2>
          <p className="mt-1 text-xs text-gray-600">
            Changes preview live on the CV.
          </p>
        </div>

        <SectionSwiper
          sections={sections}
          renderSection={(section) => {
            switch (section.id) {
              case 'profile':
                return (
                  <ProfileFormSection
                    data={draftData}
                    errors={fieldErrors}
                    onChange={onDataChange}
                  />
                );
              case 'contact':
                return (
                  <ContactFormSection
                    data={draftData}
                    errors={fieldErrors}
                    onChange={onDataChange}
                  />
                );
              case 'education':
                return (
                  <EducationFormSection
                    data={draftData}
                    errors={fieldErrors?.education}
                    onChange={onDataChange}
                  />
                );
              case 'skills':
                return (
                  <SkillsFormSection
                    data={draftData}
                    errors={fieldErrors?.skills}
                    onChange={onDataChange}
                  />
                );
              case 'certifications':
                return (
                  <CertificationsFormSection
                    data={draftData}
                    errors={fieldErrors?.certifications}
                    onChange={onDataChange}
                  />
                );
              case 'experience':
                return (
                  <ExperienceFormSection
                    data={draftData}
                    errors={fieldErrors?.experience}
                    onChange={onDataChange}
                  />
                );
              case 'theme':
                return (
                  <ThemeFormSection
                    theme={draftTheme}
                    previewData={draftData}
                    onChange={onThemeChange}
                  />
                );
              default:
                return null;
            }
          }}
        />
      </aside>
    </>
  );
}
