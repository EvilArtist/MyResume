import { SectionHeading } from './SectionHeading';

interface ProfessionalSummaryProps {
  profile: string;
}

export function ProfessionalSummary({ profile }: ProfessionalSummaryProps) {
  if (!profile.trim()) {
    return null;
  }

  return (
    <section className="classic-single-column__section">
      <SectionHeading title="Professional Summary" framed />
      <p className="classic-single-column__summary-text">{profile}</p>
    </section>
  );
}
