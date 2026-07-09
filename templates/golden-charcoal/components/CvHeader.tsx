interface CvHeaderProps {
  fullName: string;
  jobTitle: string;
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

export function CvHeader({ fullName, jobTitle }: CvHeaderProps) {
  const { first, last } = splitName(fullName);
  const hasJobTitle = jobTitle.trim().length > 0;

  return (
    <header className="golden-charcoal__header">
      <h1 className="golden-charcoal__name">
        <span className="golden-charcoal__name-first">{first}</span>
        {last ? (
          <>
            {' '}
            <span className="golden-charcoal__name-last">{last}</span>
          </>
        ) : null}
      </h1>
      {hasJobTitle ? (
        <p className="golden-charcoal__job-title">{jobTitle}</p>
      ) : null}
    </header>
  );
}
