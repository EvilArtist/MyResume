interface SectionHeadingProps {
  title: string;
}

export function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <div className="mb-5 border-b border-gray-300 pb-2">
      <h2 className="text-base font-bold text-[var(--cv-accent)]">{title}</h2>
    </div>
  );
}
