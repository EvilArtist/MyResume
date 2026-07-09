interface CvHeaderProps {
  fullName: string;
  jobTitle: string;
  profile: string;
  profileImage?: string | null;
}

function splitName(fullName: string): { first: string; last: string } {
  const trimmed = fullName.trim();
  const lastSpace = trimmed.lastIndexOf(' ');

  if (lastSpace <= 0) {
    return { first: trimmed, last: '' };
  }

  return {
    first: trimmed.slice(0, lastSpace),
    last: trimmed.slice(lastSpace + 1),
  };
}

export function CvHeader({
  fullName,
  jobTitle,
  profile,
  profileImage,
}: CvHeaderProps) {
  const { first, last } = splitName(fullName);
  const hasProfileImage = Boolean(profileImage?.trim());
  const hasJobTitle = jobTitle.trim().length > 0;
  const hasProfile = profile.trim().length > 0;

  return (
    <header
      className={`slate-gold__header${hasProfileImage ? '' : ' slate-gold__header--no-image'}`}
    >
      <div className="slate-gold__header-top">
        {hasProfileImage ? (
          <img
            src={profileImage!}
            alt={fullName}
            className="slate-gold__profile-image"
          />
        ) : null}

        <div className="slate-gold__header-identity">
          <h1 className="slate-gold__name">
            <span className="slate-gold__name-first">{first}</span>
            {last ? (
              <>
                {' '}
                <span className="slate-gold__name-last">{last}</span>
              </>
            ) : null}
          </h1>

          {hasJobTitle ? (
            <p className="slate-gold__job-title">{jobTitle}</p>
          ) : null}
        </div>
      </div>

      {hasProfile ? (
        <p className="slate-gold__profile-text">{profile}</p>
      ) : null}
    </header>
  );
}
