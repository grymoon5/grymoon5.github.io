export const site = {
  title: 'Aishwarya Elango', name: 'Aishwarya Elango', author: 'Aishwarya Elango',
  description: 'Software engineer building practical applications, operational tools, and data systems for real-world problems.',
  email: 'eaishwarya273@gmail.com', profileImage: '/images/profile-placeholder.svg', url: 'https://grymoon5.github.io',
  nav: [
    { label: 'Work', href: '/work' }, { label: 'Writing', href: '/#writing' },
    { label: 'Speaking', href: '/speaking' }, { label: 'About', href: '/#about' }, { label: 'Contact', href: '/#contact' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/grymoon5' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aishwarya-elango/' },
    { label: 'Women Devs SG', href: 'https://womendevssg.netlify.app/' },
  ],
};

export const projects = [
  { title: 'Women Devs SG Operations Portal', status: 'Open source · In active use',
    problem: 'Volunteer operations and programme work were becoming harder to coordinate as the community grew.',
    contribution: 'I build and maintain the portal across system architecture, technical specifications, frontend and backend development, code review, contributor onboarding, and developer experience.',
    outcome: 'The application supports operational workflows involving 30+ volunteers.', href: 'https://github.com/Women-Devs-SG/operations-portal', linkLabel: 'View the repository' },
  { title: 'Colonoscopy Preparation Prototype', status: 'Healthcare prototype · Not clinically validated',
    problem: 'Patients have to navigate a complex sequence of preparation steps before a colonoscopy.',
    contribution: 'I explored patient and healthcare stakeholder needs, including perspectives from nurses, doctors, dietitians, and pharmacists, then prototyped preparation timelines, dietary guidance, hydration, and medication tracking.',
    outcome: 'A product discovery and full-stack prototype focused on making preparation easier to understand.' },
  { title: 'Real-Time Flood Monitoring Prototype', status: 'Technical prototype',
    problem: 'Environmental monitoring data can be difficult to interpret quickly without useful spatial context.',
    contribution: 'I worked with real-time data feeds, MQTT and Solace, map clustering, and geospatial interfaces to make flood-related updates easier to explore.',
    outcome: 'A prototype demonstrating real-time data integration and frontend performance considerations.' },
  { title: 'Public Health Data Pipeline', status: 'Data engineering project',
    problem: 'Environmental, demographic, and geospatial datasets needed to be combined for dengue vulnerability analysis.',
    contribution: 'I developed a Python-based pipeline for integrating, transforming, and analysing data from multiple sources.',
    outcome: 'A reproducible analytical workflow demonstrating data integration and geospatial engineering.' },
] as const;

export const talks = [
  { event: 'CityJS Singapore', title: 'Mapping Urban Sustainability with JavaScript and Open Data', format: 'Conference talk',
    description: 'How JavaScript, open weather APIs, and web maps can reveal microclimates, heat spots, and rainfall trends.', href: 'https://youtu.be/t5Jt9AWRKt4?si=AQmQqaa1kqHcr90c' },
  { event: 'RagTech', title: 'What in the World Is a Geospatial Data Engineer?', format: 'Interview',
    description: 'A practical conversation about geospatial data engineering and what the role looks like day to day.', href: 'https://www.youtube.com/watch?v=I7kLlrIizGA&t=32s' },
] as const;

export const categories = {
  'build-in-public': { label: 'Build in Public', description: 'Engineering experiments, architectural decisions, trade-offs, and lessons from work in progress.' },
  'case-studies': { label: 'Case Studies', description: 'Close examinations of software, data, geospatial systems, and the real-world problems around them.' },
  career: { label: 'Career & Leadership', description: 'Notes on engineering careers, technical communities, leadership, and learning in public.' },
} as const;
export type Category = keyof typeof categories;
