import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { CvData } from '../../../types/cv';
import { EducationSection } from './EducationSection';
import { SkillsSection } from './SkillsSection';

interface CvSidebarProps {
  fullName: CvData['fullName'];
  profileImage?: CvData['profileImage'];
  contact: CvData['contact'];
  education: CvData['education'];
  skills: CvData['skills'];
}

export function CvSidebar({
  fullName,
  profileImage,
  contact,
  education,
  skills,
}: CvSidebarProps) {
  const hasProfileImage = Boolean(profileImage?.trim());
  const website = contact.links.find(
    (link) => link.type === 'website' && link.value.trim().length > 0,
  )?.value;

  const contactItems = [
    { icon: Phone, value: contact.phone.trim() },
    { icon: Mail, value: contact.email.trim() },
    { icon: Globe, value: website ?? '' },
    { icon: MapPin, value: contact.address.trim() },
  ].filter((item) => item.value.length > 0);

  return (
    <aside className="golden-charcoal__sidebar">
      <div className="golden-charcoal__triangle-top" aria-hidden="true" />

      {hasProfileImage ? (
        <div className="golden-charcoal__profile-wrap">
          <img
            src={profileImage!}
            alt={fullName}
            className="golden-charcoal__profile-image"
          />
        </div>
      ) : null}

      <div className="golden-charcoal__sidebar-timeline">
        {contactItems.length > 0 ? (
          <section className="golden-charcoal__sidebar-section">
            <h2 className="golden-charcoal__sidebar-heading">Contact Me</h2>
            {contactItems.map(({ icon: Icon, value }) => (
              <div key={value} className="golden-charcoal__contact-item golden-charcoal__item">
                <Icon
                  className="golden-charcoal__contact-icon"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{value}</span>
              </div>
            ))}
          </section>
        ) : null}

        <EducationSection education={education} />
        <SkillsSection skills={skills} />
      </div>
    </aside>
  );
}
