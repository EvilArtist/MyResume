interface SectionHeadingProps {
  title: string;
}

export function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <div className="decker__section-heading">
      <h2 className="decker__section-title">{title}</h2>
    </div>
  );
}
