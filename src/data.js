export const profile = {
  name: 'Muhammad Satria Rahmad David',
  shortName: 'Satria David',
  role: 'Fullstack Engineer',
  currentRole: 'Fullstack Engineer Intern',
  company: 'DOT Indonesia',
  headline: 'Business Information Systems Student — State Polytechnic of Malang',
  location: 'Kota Malang, Jawa Timur, Indonesia',
  email: 'muhammaddavid81@gmail.com',
  summary:
    "Business Information Systems student at State Polytechnic of Malang with practical experience across web, mobile, and backend development. Currently serving as a Fullstack Engineer Intern at DOT Indonesia, contributing to the company's Internal HRIS Platform with Next.js, Flutter, and NestJS. Focused on building reliable, maintainable features for attendance, leave, and approval workflows.",
  about:
    'These days I spend most of my time maintaining and fixing production-ready products — hunting down bugs, cleaning up business logic, and rewriting slow queries into something more efficient. Next.js and tRPC on the surface, NestJS or Laravel underneath, Flutter when the product has to move, all built to hold up under real users and real data.',
  languages: ['Indonesian (Native)', 'English (Beginner)'],
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export const stats = [
  { value: '6', suffix: '+', label: 'Projects Delivered' },
  { value: '1', suffix: '+', label: 'National Finalist' },
  { value: '3', suffix: '+', label: 'Years Coding' },
];

export const services = [
  {
    icon: 'monitor',
    title: 'Web Development',
    description:
      'Responsive interfaces with Next.js, React and Tailwind CSS, built around real user flows instead of static screens.',
  },
  {
    icon: 'smartphone',
    title: 'Mobile Development',
    description:
      'Cross-platform Flutter applications connected to the same API contract used by the web client.',
  },
  {
    icon: 'server',
    title: 'Backend & API',
    description:
      'NestJS, Laravel and tRPC services with typed contracts, clear validation and predictable error handling.',
  },
  {
    icon: 'database',
    title: 'Database Design',
    description:
      'Modelling and query tuning on PostgreSQL, MySQL and Redis, from join strategy down to index choices.',
  },
  {
    icon: 'layers',
    title: 'UI Implementation',
    description:
      'Turning Figma frames into accessible, responsive markup with consistent spacing and typography tokens.',
  },
  {
    icon: 'review',
    title: 'Code Review',
    description:
      'Refactoring, documentation and peer review so the next person on the codebase can move quickly and safely.',
  },
];

export const skills = {
  programming: ['TypeScript', 'JavaScript', 'Dart', 'PHP', 'Java', 'SQL', 'HTML', 'CSS'],
  frameworksLibraries: [
    'Next.js',
    'React',
    'Flutter',
    'NestJS',
    'Laravel',
    'Node.js',
    'tRPC',
    'Prisma',
    'TypeORM',
    'Ant Design',
    'Tailwind CSS',
  ],
  databasesTools: [
    'PostgreSQL',
    'MySQL',
    'Redis',
    'Git/GitLab',
    'Docker',
    'WordPress',
    'OneSignal',
  ],
  softSkills: [
    'Problem Solving',
    'Attention to Detail',
    'Teamwork & Code Review',
    'Adaptability',
    'Communication',
    'Time Management',
  ],
};

export const skillRings = [
  { label: 'TypeScript', value: 70 },
  { label: 'React & Next.js', value: 76 },
  { label: 'Flutter', value: 60 },
  { label: 'Laravel / PHP', value: 85 },
  { label: 'NestJS & SQL', value: 80 },
];

export const experience = [
  {
    period: '6 Jul 2026 — Present',
    org: 'DOT Indonesia',
    title: 'Fullstack Engineer Intern',
    description:
      'Internal HRIS Platform. Delivered end-to-end features across Next.js/tRPC web, Flutter mobile and NestJS API, covering time-entry requests, approvals, leave and remote workflows, restriction notifications and query optimization.',
  },
  {
    period: '2026',
    org: 'NextWatch',
    title: 'Movie Recommendation System',
    description:
      'Smart movie recommendation platform built with Next.js, TypeScript and Tailwind CSS. Builds a continuously updated taste profile from watch history, ratings and interactions, scores and ranks every title against that profile, and explains why each film is recommended.',
  },
  {
    period: '2025',
    org: 'Project Based Learning 5',
    title: 'Event Organizer System',
    description:
      'Event management mobile application built with Flutter, supported by a Laravel backend.',
  },
  {
    period: '2025',
    org: 'Project Based Learning 4',
    title: 'Accreditation System',
    description:
      'Faculty accreditation management system developed with Laravel and JavaScript.',
  },
  {
    period: '2025',
    org: 'SINEC Essay Competition',
    title: 'Finalist',
    description:
      'App and system designer of the AGROW application; national finalist in the 2025 SINEC essay competition.',
  },
  {
    period: '2024',
    org: 'Project Based Learning 3',
    title: 'Graduation Clearance System',
    description:
      'Student graduation clearance system built with native PHP and JavaScript.',
  },
  {
    period: '2023',
    org: 'First Semester Project',
    title: 'Library System',
    description: 'Library management algorithm implemented in Java.',
  },
];

export const education = [
  {
    period: '2023 — 2027',
    institution: 'State Polytechnic of Malang',
    degree: "Bachelor's Degree",
    detail: 'Business Information Systems, Applied Bachelor program.',
  },
  {
    period: '2019 — 2022',
    institution: 'SMA Negeri 6 Malang',
    degree: 'High School',
    detail: 'Science major.',
  },
];

export const categories = ['All', 'Web', 'Mobile', 'Backend'];

export const projects = [
  {
    id: 'nextwatch',
    name: 'NextWatch',
    category: 'Web',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    summary:
      'A smart movie recommendation platform that turns every watch, rating and interaction into a personalised feed of films the viewer is genuinely likely to enjoy.',
    problem:
      "Streaming catalogues are enormous, yet most platforms show everyone the same trending rows. Without a clear picture of each viewer's taste, users spend more time browsing than watching and often settle for whatever happens to be on the front page.",
    solution: [
      'Builds a continuously updated taste profile from watch history, ratings and interaction signals.',
      'Scores and ranks every title against that profile instead of relying on generic popularity lists.',
      'Explains why each film is recommended, so users can decide what to watch next with confidence.',
    ],
    highlights: ['Interaction-based recommendations', 'Personalised ranking', 'Explainable suggestions'],
  },
  {
    id: 'agrow',
    name: 'Agrow',
    category: 'Mobile',
    tech: ['Flutter', 'UI/UX Design'],
    summary:
      'A UI-based concept for a smart farming app aimed at beginner farmers, pairing a learning space with a marketplace for recycled products. The work focuses on interface design and user flow rather than a production backend.',
    problem:
      'Many beginner farmers struggle to access reliable farming knowledge and lack direct connections with waste processors or sustainable product markets.',
    solution: [
      'Designed the Smart Agriculture Assistant interface, presenting personalised farming tips and recommendations.',
      'Mapped the learning flow and screens for agricultural education content.',
      'Designed the marketplace interface where waste processors can showcase and sell eco-friendly products.',
    ],
    highlights: ['SINEC 2025 National Finalist', 'UI-based concept', 'Mobile interface design'],
  },
  {
    id: 'akresa',
    name: 'AKRESA',
    category: 'Web',
    tech: ['HTML', 'CSS', 'JavaScript', 'Laravel MVC'],
    summary:
      'An accreditation workspace that gathers lecturer publications, research outputs and community service records into one validated source of truth.',
    problem:
      'Accreditation teams often face difficulties collecting and organising academic data such as lecturer publications, research outputs and achievements. The manual process is time-consuming, fragmented and prone to missing or inconsistent information.',
    solution: [
      'A dashboard for lecturers to upload, update and manage their academic portfolios.',
      'A monitoring system for accreditation teams to review, validate and track data in real time.',
      'An automated report generator that compiles accreditation documentation instantly.',
    ],
    highlights: ['Accreditation reporting', 'Lecturer portfolio', 'Real-time validation'],
  },
  {
    id: 'clearance',
    name: 'Student Clearance System',
    category: 'Web',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    summary:
      'A platform that lets students track the status of their graduation requirement documents, and lets the university verify completeness before graduation.',
    problem:
      'The manual process of document submission and validation for graduation is time-consuming, error-prone and difficult to monitor. Students have to visit multiple offices, while staff struggle to track progress across departments.',
    solution: [
      'Students can upload, monitor and verify the status of their graduation documents.',
      'Lecturers and staff can review, validate and approve submissions in real time.',
      'The system automatically updates clearance status, keeping every step transparent.',
    ],
    highlights: ['Clearance workflow', 'Role-based approval', 'Status tracking'],
  },
];
