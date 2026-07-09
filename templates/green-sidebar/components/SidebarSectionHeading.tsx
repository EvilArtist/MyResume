interface SidebarSectionHeadingProps {
  title: string;
}

export function SidebarSectionHeading({ title }: SidebarSectionHeadingProps) {
  return (
    <div className="-mx-6 mb-4 bg-[var(--cv-sidebar-section-bg)] px-6 py-2 lg:-mx-8 lg:px-8 print:-mx-8 print:px-8">
      <h2 className="text-sm font-bold text-white">{title}</h2>
    </div>
  );
}
