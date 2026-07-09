import type { CvData } from '../../../types/cv';
import { ContactSection } from './ContactSection';
import { SkillsSection } from './SkillsSection';

interface CvSidebarProps {
  contact: CvData['contact'];
  skills: CvData['skills'];
}

export function CvSidebar({ contact, skills }: CvSidebarProps) {
  return (
    <aside className="slate-gold__sidebar">
      <ContactSection contact={contact} />
      <SkillsSection skills={skills} />
    </aside>
  );
}
