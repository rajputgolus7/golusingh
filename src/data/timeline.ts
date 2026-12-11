export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  description: string;
  category?: string;
  highlights?: string[];
  mockup?: 'zeros' | 'kanha';
  tags?: string[];
  type: 'education' | 'project' | 'achievement' | 'community' | 'hackathon';
}

export const timeline: TimelineEntry[] = [
  {
    id: 'university',
    date: 'Aug 2025',
    title: 'Chitkara University',
    subtitle: 'B.E. Computer Science & Engineering',
    description:
      'Started engineering at Chitkara University with a strong foundation in CS fundamentals. From day one, focused on building real projects alongside academics.',
    type: 'education',
    tags: ['University', 'CSE', 'Engineering'],
  },
  {
    id: 'first-projects',
    date: 'Late 2025',
    title: 'First Real Projects',
    subtitle: 'Web Dev → Full-Stack',
    description:
      'Built the Barber Shop website and began working on TalentX — a comprehensive career platform. Explored React, Node.js, Flask, and full-stack architecture.',
    type: 'project',
    tags: ['React', 'Node.js', 'Flask', 'Full-Stack'],
  },
  {
    id: 'sih',
    date: '2025–26',
    title: 'Smart India Hackathon',
    subtitle: 'ANPR & Intelligent Traffic Management',
    description:
      'Participated in SIH with a focus on building an AI-powered ANPR system. This experience became the seed for TraffiQ — a city-wide vehicle tracking platform.',
    type: 'hackathon',
    tags: ['SIH', 'ANPR', 'Computer Vision', 'AI'],
  },
  {
    id: 'traffiq',
    date: '2025–26',
    title: 'TraffiQ Development',
    subtitle: 'AI-Powered City-Wide ANPR Platform',
    description:
      'Began building TraffiQ — working through vehicle detection, ANPR, OCR, re-identification, and cross-camera tracking. Iterated from prototype to a scalable architecture.',
    type: 'project',
    tags: ['YOLO', 'OpenCV', 'Python', 'ANPR', 'GIS'],
  },
  {
    id: 'zeros-admission',
    date: '2025–26',
    title: 'ZEROS Admission Services',
    subtitle: 'Website & Management Platform',
    category: 'Web Development',
    description:
      'Designed and developed a comprehensive digital platform for an education consultancy to streamline admission operations and improve the online experience for students.',
    highlights: [
      'Responsive website and admission-focused information architecture',
      'Dynamic college and course management modules',
      'Dedicated admin dashboard for content and operations management',
      'Database-driven full-stack architecture and deployment',
    ],
    mockup: 'zeros',
    type: 'project',
    tags: ['React', 'Node.js', 'Express.js', 'MySQL', 'MariaDB'],
  },
  {
    id: 'kanha-transport',
    date: '2025–26',
    title: 'Kanha Transport – Transport Automation',
    subtitle: 'Bill Analyser & Automation System',
    category: 'Business Automation',
    description:
      'Developed a practical business automation solution for Kanha Transport to simplify billing workflows, reduce repetitive manual tasks, and improve operational efficiency.',
    highlights: [
      'Automated transport billing workflow and structured bill data processing',
      'Bill analysis pipeline to simplify handling of transport billing records',
      'Reduced repetitive manual operations across day-to-day billing tasks',
      'Cross-platform workflow built for practical operational reliability',
    ],
    mockup: 'kanha',
    type: 'project',
    tags: ['Python', 'Flask', 'Pandas', 'Ionic', 'Capacitor'],
  },
  {
    id: 'gemini-ambassador',
    date: '2026',
    title: 'Google Gemini Student Ambassador',
    subtitle: 'GID 2085 — Gold: The Architect',
    description:
      'Selected as a Google Gemini Student Ambassador. Participated in AI awareness campaigns, attended Enterprise Training, presented an Agentic AI model, and reached the Gold Architect level.',
    type: 'achievement',
    tags: ['Google', 'Gemini', 'AI', 'Ambassador'],
  },
  {
    id: 'gssoc',
    date: '2026',
    title: 'GSSoC 2026',
    subtitle: 'Ambassador & Contributor',
    description:
      'Joined GirlScript Summer of Code 2026 as Ambassador and Contributor — engaging with the open-source community and contributing to impactful projects.',
    type: 'community',
    tags: ['Open Source', 'GSSoC', 'Community'],
  },
  {
    id: 'now',
    date: 'Now',
    title: 'Building. Learning. Shipping.',
    subtitle: '3rd Semester — Placement-Ready by 4th Semester',
    description:
      'Focused on becoming placement-ready through parallel tracks: advanced DSA, AI/ML expertise, full-stack development, open-source contributions, and hackathon participation.',
    type: 'education',
    tags: ['DSA', 'AI/ML', 'Open Source', 'Placements'],
  },
];

export const communityTimeline: TimelineEntry[] = [
  {
    id: 'google-ambassador',
    date: '2026',
    title: 'Google Gemini Ambassador',
    subtitle: 'GID 2085',
    description: 'AI awareness, community engagement, Gemini ecosystem activities.',
    type: 'community',
    tags: ['Google', 'Gemini', 'AI'],
  },
  {
    id: 'gssoc-community',
    date: '2026',
    title: 'GSSoC 2026',
    subtitle: 'Ambassador / Contributor',
    description: 'Open-source contributions and community leadership.',
    type: 'community',
    tags: ['Open Source', 'GSSoC'],
  },
  {
    id: 'hackathons',
    date: '2025–26',
    title: 'Hackathons',
    subtitle: 'SIH · Research · ICPC',
    description: 'Competitive engineering across national and regional competitions.',
    type: 'hackathon',
    tags: ['SIH', 'ICPC', 'Research'],
  },
  {
    id: 'open-source',
    date: '2025–Present',
    title: 'Open Source',
    subtitle: 'GitHub Contributions',
    description: 'Building and contributing to real-world open-source projects.',
    type: 'community',
    tags: ['GitHub', 'Open Source'],
  },
  {
    id: 'content',
    date: '2025–Present',
    title: 'Technical Content',
    subtitle: 'LinkedIn & Developer Community',
    description: 'Sharing projects, AI learning, hackathon journeys, and developer insights.',
    type: 'community',
    tags: ['LinkedIn', 'Content', 'Community'],
  },
];
