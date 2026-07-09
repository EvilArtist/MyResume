import type { CvData } from '../../../types/cv';
import { CertificationsSection } from './CertificationsSection';
import { ContactSection } from './ContactSection';
import { ProfileImage } from './ProfileImage';
import { SidebarSectionHeading } from './SidebarSectionHeading';
import { SkillRating } from './SkillRating';

interface CvSidebarProps {
  fullName: CvData['fullName'];
  profileImage?: CvData['profileImage'];
  contact: CvData['contact'];
  skills: CvData['skills'];
  certifications: CvData['certifications'];
}

export function CvSidebar({
  fullName,
  profileImage,
  contact,
  skills,
  certifications,
}: CvSidebarProps) {
  const hasProfileImage = Boolean(profileImage?.trim());
  const hasSkills = skills.length > 0;

  return (
    <aside className="bg-[var(--cv-sidebar-bg)] px-6 py-8 text-white lg:px-8 lg:py-10 print:px-8 print:py-10">
      {hasProfileImage ? (
        <div className="mb-6">
          <ProfileImage src={profileImage!} alt={fullName} />
        </div>
      ) : null}

      <h1 className="mb-8 text-center text-2xl font-bold text-white lg:text-3xl print:text-3xl">
        {fullName}
      </h1>

      <ContactSection contact={contact} />

      {hasSkills ? (
        <section className="mb-8">
          <SidebarSectionHeading title="Skills" />
          <div className="space-y-4">
            {skills.map((skill, index) => (
              <div key={`${skill.name}-${index}`}>
                <p className="mb-2 text-xs text-white">{skill.name}</p>
                <SkillRating level={skill.level} />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <CertificationsSection certifications={certifications} />
    </aside>
  );
}
