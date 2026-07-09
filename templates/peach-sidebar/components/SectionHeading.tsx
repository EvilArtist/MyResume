interface SectionHeadingProps {
  title: string;
}

export function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <h2 className="mb-4 text-base font-bold text-gray-900">{title}</h2>
  );
}
