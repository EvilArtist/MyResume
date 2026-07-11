interface SectionHeadingProps {
  title: string;
  framed?: boolean;
}

export function SectionHeading({ title, framed = false }: SectionHeadingProps) {
  return (
    <div
      className={`classic-single-column__section-heading${
        framed ? ' classic-single-column__section-heading--framed' : ''
      }`}
    >
      <h2 className="classic-single-column__section-title">{title}</h2>
    </div>
  );
}
