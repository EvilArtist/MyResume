interface ProfileImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ProfileImage({ src, alt, className = '' }: ProfileImageProps) {
  return (
    <div
      className={`shrink-0 rounded-full border-[3px] border-[var(--cv-accent)] bg-[var(--cv-sidebar-bg)] p-1 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="block h-24 w-24 rounded-full object-cover lg:h-32 lg:w-32 print:h-32 print:w-32"
      />
    </div>
  );
}
