import { Lightbulb } from 'lucide-react';
import type { CvData } from '../../../types/cv';
import { ContactSection } from './ContactSection';
import { ProfileImage } from './ProfileImage';
import { SectionHeading } from './SectionHeading';
import { SkillBar } from './SkillBar';

interface CvSidebarProps {
  fullName: CvData['fullName'];
  jobTitle: CvData['jobTitle'];
  profileImage?: CvData['profileImage'];
  contact: CvData['contact'];
  skills: CvData['skills'];
}

export function CvSidebar({
  fullName,
  jobTitle,
  profileImage,
  contact,
  skills,
}: CvSidebarProps) {
  const hasProfileImage = Boolean(profileImage?.trim());
  const hasJobTitle = jobTitle.trim().length > 0;
  const hasSkills = skills.length > 0;

  return (
    <aside className="bg-[var(--cv-sidebar-bg)] text-white">
      <div className="relative hidden lg:block print:block">
        <div className="h-24 bg-[var(--cv-accent)]" />
        {hasProfileImage ? (
          <div className="absolute left-1/2 top-8 -translate-x-1/2">
            <ProfileImage src={profileImage!} alt={fullName} />
          </div>
        ) : null}
      </div>

      <div className="px-6 pb-8 pt-6 lg:px-8 lg:pb-10 lg:pt-20 print:px-8 print:pb-10 print:pt-20">
        <div className="relative mb-8 rounded-lg bg-[var(--cv-sidebar-bg)] lg:mb-6 lg:rounded-none lg:bg-transparent print:mb-6 print:rounded-none print:bg-transparent">
          {hasProfileImage ? (
            <div className="absolute right-0 top-0 lg:hidden print:hidden">
              <ProfileImage src={profileImage!} alt={fullName} />
            </div>
          ) : null}

          <div className={hasProfileImage ? 'pr-28 lg:pr-0 print:pr-0' : ''}>
            <h1 className="text-2xl font-bold text-[var(--cv-accent)] lg:text-center lg:text-3xl print:text-center print:text-3xl">
              {fullName}
            </h1>
            {hasJobTitle ? (
              <p className="mt-1 text-sm text-white lg:mt-2 lg:text-center print:mt-2 print:text-center">
                {jobTitle}
              </p>
            ) : null}
          </div>
        </div>

        <ContactSection contact={contact} />

        {hasSkills ? (
          <section>
            <SectionHeading
              title="Skills"
              icon={<Lightbulb className="h-4 w-4" strokeWidth={2} />}
              variant="sidebar"
            />
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <div key={`${skill.name}-${index}`}>
                  <p className="mb-2 text-sm text-white">{skill.name}</p>
                  <SkillBar level={skill.level} />
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </aside>
  );
}
