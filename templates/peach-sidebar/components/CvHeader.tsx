import type { CvData } from '../../../types/cv';

interface CvHeaderProps {
  fullName: CvData['fullName'];
  profileImage?: CvData['profileImage'];
  contact: CvData['contact'];
}

export function CvHeader({ fullName, profileImage, contact }: CvHeaderProps) {
  const hasProfileImage = Boolean(profileImage?.trim());
  const website = contact.links.find(
    (link) => link.type === 'website' && link.value.trim().length > 0,
  )?.value;
  const contactLines = [
    contact.phone.trim(),
    contact.email.trim(),
    website ?? '',
  ].filter((value) => value.length > 0);

  return (
    <header className="flex flex-col items-center px-0 pb-4 pt-8 lg:flex-row lg:items-center lg:px-8 lg:pb-8 print:flex-row print:items-center print:px-8 print:pb-8">
      {hasProfileImage ? (
        <div className="relative z-10 shrink-0 rounded-full bg-white p-0.5">
          <img
            src={profileImage ?? undefined}
            alt={fullName}
            className="block h-28 w-28 rounded-full object-cover shadow-sm lg:h-32 lg:w-32 print:h-32 print:w-32"
          />
        </div>
      ) : null}

      <div
        className={`min-w-0 w-full flex-1 rounded-[2rem] bg-[var(--cv-header-bg)] px-8 py-6 ${
          hasProfileImage
            ? '-mt-6 ml-0 lg:mt-0 lg:ml-[calc(var(--spacing)*-8)] lg:pl-20 lg:pr-8 print:mt-0 print:ml-[calc(var(--spacing)*-8)] print:pl-20 print:pr-8'
            : 'ml-0'
        }`}
      >
        <h1 className="text-2xl font-bold uppercase tracking-wide text-gray-900 lg:text-3xl print:text-3xl">
          {fullName}
        </h1>

        {contactLines.length > 0 ? (
          <div className="mt-3 space-y-1 text-sm text-gray-800">
            {contactLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  );
}
