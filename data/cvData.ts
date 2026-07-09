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
    'Introduce My Resume — a modern CV builder that helps you create, customize, and share a professional resume in minutes. Pick a template, edit your content, and publish a shareable link recruiters can open instantly.',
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
    { name: 'Professional CV', level: 5 },
    { name: 'Sharing', level: 4 },
    { name: 'Customize', level: 4 },
    { name: 'Template Design', level: 5 },
    { name: 'ATS-Friendly Layout', level: 4 },
    { name: 'Real-time Preview', level: 5 },
    { name: 'Print Ready', level: 4 },
    { name: 'Recruiter-Ready Formatting', level: 5 },
  ],
  certifications: [],
  experience: [
    {
      startYear: 2026,
      endYear: null,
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
