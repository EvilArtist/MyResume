import type { CvData } from '../../../types/cv';
import { ContactPanel } from './ContactPanel';

interface CvHeaderProps {
  fullName: CvData['fullName'];
  jobTitle: CvData['jobTitle'];
  profileImage?: CvData['profileImage'];
  contact: CvData['contact'];
}

export function CvHeader({
  fullName,
  jobTitle,
  profileImage,
  contact,
}: CvHeaderProps) {
  const hasProfileImage = Boolean(profileImage?.trim());
  const hasJobTitle = jobTitle.trim().length > 0;

  return (
    <header className="flex flex-col gap-8 px-0 py-6 lg:grid lg:grid-cols-[auto_1fr_320px] lg:items-center lg:py-8 print:grid print:grid-cols-[auto_1fr_320px] print:items-center print:py-8">
      <div className="flex items-stretch gap-4 px-6 pl-0 lg:contents print:contents">
        <div
          className={`flex min-w-2 shrink-0 items-center justify-center self-stretch bg-[var(--cv-accent)] lg:h-full lg:min-w-16 print:h-full print:min-w-16 ${
            hasProfileImage ? 'w-auto' : ''
          }`}
        >
          {hasProfileImage ? (
            <img
              src={profileImage ?? undefined}
              alt={fullName}
              className="h-[100px] w-[100px] object-cover lg:h-[180px] lg:w-[180px] print:h-[180px] print:w-[180px]"
            />
          ) : null}
        </div>

        <div className="flex flex-col justify-center bg-white">
          <h1 className="text-3xl font-bold uppercase tracking-[0.08em] text-gray-900 md:text-4xl print:text-4xl">
            {fullName}
          </h1>
          {hasJobTitle ? (
            <p className="mt-2 text-sm font-light uppercase tracking-[0.25em] text-gray-700">
              {jobTitle}
            </p>
          ) : null}
        </div>
      </div>

      <ContactPanel contact={contact} />
    </header>
  );
}
