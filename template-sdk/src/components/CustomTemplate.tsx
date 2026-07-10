import type { CSSProperties } from 'react';
import type { TemplateProps } from '../../@type';

export function CustomTemplate({ data, theme }: TemplateProps) {
  const themeStyle = {
    '--cv-accent': theme.accentColor,
    '--cv-sidebar-bg': theme.sidebarBackground,
    '--cv-header-bg': theme.headerBackground,
  } as CSSProperties;

  return (
    <div style={themeStyle} className="min-h-screen bg-gray-100 py-8 print:py-0">
      <article className="mx-auto max-w-3xl bg-white p-8 shadow-lg print:max-w-none print:shadow-none">
        <header
          className="mb-6 border-b-4 pb-4"
          style={{ borderColor: theme.accentColor, backgroundColor: theme.headerBackground }}
        >
          <h1 className="text-3xl font-bold text-gray-900">{data.fullName}</h1>
          {data.jobTitle ? (
            <p className="mt-1 text-lg text-gray-700">{data.jobTitle}</p>
          ) : null}
          <p className="mt-2 text-sm text-gray-600">
            {[data.contact.email, data.contact.phone, data.contact.address]
              .filter(Boolean)
              .join(' · ')}
          </p>
        </header>

        {data.profile ? (
          <section className="mb-6">
            <h2
              className="mb-2 text-sm font-semibold uppercase tracking-wide"
              style={{ color: theme.accentColor }}
            >
              Profile
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">{data.profile}</p>
          </section>
        ) : null}

        {data.experience.length > 0 ? (
          <section className="mb-6">
            <h2
              className="mb-3 text-sm font-semibold uppercase tracking-wide"
              style={{ color: theme.accentColor }}
            >
              Experience
            </h2>
            <ul className="space-y-4">
              {data.experience.map((item, index) => (
                <li key={`${item.company}-${item.title}-${item.startYear}-${index}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <span className="text-xs text-gray-500">
                      {item.startYear} – {item.endYear ?? 'Present'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {item.company}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>
                  <p className="mt-1 text-sm text-gray-700">{item.summary}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {data.skills.length > 0 ? (
          <section>
            <h2
              className="mb-2 text-sm font-semibold uppercase tracking-wide"
              style={{ color: theme.accentColor }}
            >
              Skills
            </h2>
            <p className="text-sm text-gray-700">
              {data.skills.map((skill) => skill.name).join(', ')}
            </p>
          </section>
        ) : null}
      </article>
    </div>
  );
}
