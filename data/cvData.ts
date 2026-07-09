import type { CvData } from '../types/cv';

export const cvData: CvData = {
  fullName: 'Truong Thi Thanh Phuong',
  jobTitle: 'Senior Software Developer',
  profileImage: "/assets/profile.png",
  profile:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  contact: {
    phone: '+123 4567 893',
    email: 'yourmailid@domain.com',
    address: 'street, state/country, zip code Number with country 4568 USA',
    links: [
      { id: 'contact-website', type: 'website', value: 'www.yourwebsite.com' },
      { id: 'contact-linkedin', type: 'linkedin', value: 'linkedin.com/in/yourprofile' },
      { id: 'contact-github', type: 'github', value: 'github.com/yourusername' },
      { id: 'contact-facebook', type: 'facebook', value: 'facebook.com/yourprofile' },
      { id: 'contact-zalo', type: 'zalo', value: '0123456789' },
    ],
  },
  education: [
    {
      startYear: 2012,
      endYear: 2015,
      degree: 'Masters in Computer Engi.',
      institution: 'University / College Name',
    },
    {
      startYear: 2009,
      endYear: 2012,
      degree: 'Bachelors in Computer Engi.',
      institution: 'University / College Name',
    },
    {
      startYear: 2005,
      endYear: 2009,
      degree: 'Diploma in Computer Engi.',
      institution: 'University / College Name',
    },
  ],
  skills: [
    { name: 'MS Office', level: 4 },
    { name: 'Creative Suite', level: 2 },
    { name: 'Email Marketing', level: 3 },
    { name: 'AutoCAD (3D)', level: 4 },
    { name: 'Email Marketing', level: 3 },
    { name: 'AutoCAD (3D)', level: 4 },
  ],
  certifications: [
    {
      name: 'Certified Sales Professional',
      organization: 'National Association of Sales Professionals',
    },
    {
      name: 'CRM Specialist',
      organization: 'Salesforce Academy',
    },
  ],
  experience: [
    {
      startYear: 2004,
      endYear: null,
      title: 'Job Position / Title',
      company: 'Company Name',
      location: 'Washington Dc, Usa',
      summary:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      highlights: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      ],
    },
    {
      startYear: 2000,
      endYear: 2004,
      title: 'Job Position / Title',
      company: 'Company Name',
      location: 'Washington Dc, Usa',
      summary:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      highlights: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      ],
    },
    {
      startYear: 1996,
      endYear: 2000,
      title: 'Job Position / Title',
      company: 'Company Name',
      location: 'Washington Dc, Usa',
      summary:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      highlights: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      ],
    },
  ],
};
