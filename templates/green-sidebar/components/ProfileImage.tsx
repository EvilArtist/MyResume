interface ProfileImageProps {
  src: string;
  alt: string;
}

export function ProfileImage({ src, alt }: ProfileImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className="mx-auto block h-28 w-28 rounded-full object-cover lg:h-32 lg:w-32 print:h-32 print:w-32"
    />
  );
}
