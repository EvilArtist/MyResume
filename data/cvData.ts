import type { CvData } from '../types/cv';

const DEMO_PROFILE_IMAGES = [
  '/assets/man_profile.png',
  '/assets/women_profile.png',
] as const;

export function pickRandomProfileImage(): string {
  return DEMO_PROFILE_IMAGES[
    Math.floor(Math.random() * DEMO_PROFILE_IMAGES.length)
  ];
}

export const emptyCvData: CvData = {
  fullName: '',
  jobTitle: '',
  profileImage: null,
  profile: '',
  contact: {
    phone: '',
    email: '',
    address: '',
    links: [],
  },
  education: [],
  skills: [],
  certifications: [],
  experience: [],
};

export const cvData: CvData = {
  fullName: 'My Resume',
  jobTitle: 'Build your professional CV.',
  profileImage: DEMO_PROFILE_IMAGES[0],
  profile:
    'Introduce My Resume — a modern CV builder that helps you create, customize, and share a professional resume in minutes. Pick a built-in or third-party template, edit your content, publish a shareable link recruiters can open instantly, and let AI agents read or update your CV through a secure API.',
  contact: {
    phone: '',
    email: 'hello@myresume.app',
    address: 'Available online — create your CV anywhere',
    links: [
      { id: 'contact-website', type: 'website', value: 'www.myresume.app' },
      { id: 'contact-github', type: 'github', value: 'github.com/myresume' },
    ],
  },
  education: [],
  skills: [
    { name: 'AI Agent API', level: 5 },
    { name: 'Template SDK', level: 5 },
    { name: 'Sharing', level: 4 },
    { name: 'Customize', level: 4 },
    { name: 'Template Design', level: 5 },
    { name: 'Real-time Preview', level: 5 },
    { name: 'Print Ready', level: 4 },
    { name: 'Recruiter-Ready Formatting', level: 5 },
  ],
  certifications: [],
  experience: [
    {
      startYear: 2026,
      endYear: null,
      title: 'AI Agent Support',
      company: 'V1.0.2',
      location: 'My Resume',
      summary:
        'Added secure API access so AI agents such as Claude can list, read, create, and update resumes as JSON using short-lived tokens generated from the Account panel.',
      highlights: [
        'Added Generate Token in Account panel — issues a 10-minute Bearer token for agent API access.',
        'Enabled Bearer auth on resume CRUD endpoints: list, get details, create, and update cvData JSON.',
        'Shipped Python CLI scripts and a Cursor skill for agents to manage CVs without hand-rolled HTTP calls.',
        'Documented cvData schema, token workflows, and example payloads for AI assistant integrations.',
      ],
    },
    {
      startYear: 2026,
      endYear: 2026,
      title: 'Template SDK & Custom Templates',
      company: 'V1.0.1',
      location: 'My Resume',
      summary:
        'Extended My Resume with a Template SDK so third-party developers can build and host custom CV templates as JavaScript bundles that register at runtime.',
      highlights: [
        'Added Template SDK with example bundle, source maps, and local dev server for template authors.',
        'Enabled custom template URL loading from the resume Template Config tab.',
        'Fixed share links and editor preview to render a built-in fallback first, then apply custom templates on the client.',
        'Exposed window.templateRegister and window.React for third-party template bundles.',
      ],
    },
    {
      startYear: 2026,
      endYear: 2026,
      title: 'First Release',
      company: 'V1.0.0',
      location: 'My Resume',
      summary:
        'The first public release of My Resume — a full-stack CV builder with multiple templates, live editing, profile image uploads, and one-click public sharing.',
      highlights: [
        'Launched the modern two-column template with light gray diagonal background.',
        'Added cookie-based auth, dashboard, and CV editor with real-time preview.',
        'Enabled public share links with server-rendered CV pages for fast recruiter access.',
        'Integrated Vercel Blob storage for profile images and PostgreSQL for persistent CV data.',
      ],
    },
  ],
};

export function createHomePreviewData(): CvData {
  return {
    ...cvData,
    profileImage: pickRandomProfileImage(),
  };
}
