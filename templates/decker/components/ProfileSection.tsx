import { SectionHeading } from './SectionHeading';

interface ProfileSectionProps {
  profile: string;
}

export function ProfileSection({ profile }: ProfileSectionProps) {
  if (!profile.trim()) {
    return null;
  }

  return (
    <section className="decker__section">
      <SectionHeading title="Profile" />
      <p className="decker__profile-text">{profile}</p>
    </section>
  );
}
