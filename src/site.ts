export const site = {
  title: 'Aishwarya Elango', name: 'Aishwarya Elango', author: 'Aishwarya Elango',
  description: 'Software engineer building practical applications, operational tools, and data systems for real-world problems.',
  email: 'eaishwarya273@gmail.com', profileImage: '/images/profile-placeholder.svg', url: 'https://grymoon5.github.io',
  nav: [
    { label: 'Work', href: '/work' }, { label: 'Writing', href: '/writing' },
    { label: 'Speaking', href: '/speaking' }, { label: 'Awards & Media', href: '/recognition' },
    { label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/grymoon5' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aishwarya-elango/' },
    { label: 'Women Devs SG', href: 'https://womendevssg.netlify.app/' },
  ],
};

export const categories = {
  'build-in-public': { label: 'Build in Public', description: 'Engineering experiments, architectural decisions, trade-offs, and lessons from work in progress.' },
  'case-studies': { label: 'Case Studies', description: 'Close examinations of software, data, geospatial systems, and the real-world problems around them.' },
  career: { label: 'Career & Leadership', description: 'Notes on engineering careers, technical communities, leadership, and learning in public.' },
} as const;
export type Category = keyof typeof categories;
