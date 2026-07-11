interface SplitEntryProps {
  dates: string;
  location?: string;
  title: string;
  organization: string;
  summary?: string;
  highlights?: string[];
}

export function SplitEntry({
  dates,
  location,
  title,
  organization,
  summary,
  highlights = [],
}: SplitEntryProps) {
  const visibleHighlights = highlights.filter(
    (highlight) => highlight.trim().length > 0,
  );

  return (
    <article className="decker__entry">
      <div className="decker__entry-meta">
        {dates ? <p className="decker__entry-dates">{dates}</p> : null}
        {location?.trim() ? (
          <p className="decker__entry-location">{location.trim()}</p>
        ) : null}
      </div>

      <div className="decker__entry-body">
        {title.trim() ? <h3 className="decker__entry-title">{title}</h3> : null}
        {organization.trim() ? (
          <p className="decker__entry-organization">{organization}</p>
        ) : null}
        {summary?.trim() ? (
          <p className="decker__entry-summary">{summary.trim()}</p>
        ) : null}
        {visibleHighlights.length > 0 ? (
          <ul className="decker__entry-highlights">
            {visibleHighlights.map((highlight, highlightIndex) => (
              <li key={highlightIndex}>{highlight}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
