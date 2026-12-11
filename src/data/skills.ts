export interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    skills: ['C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'PHP', 'SQL', 'HTML', 'CSS'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: ['React', 'Vite', 'Bootstrap', 'jQuery', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: ['Node.js', 'Express', 'Flask', 'Django', 'PHP'],
  },
  {
    id: 'databases',
    label: 'Databases',
    skills: ['MySQL', 'MariaDB'],
  },
  {
    id: 'aiml',
    label: 'AI / ML',
    skills: ['Computer Vision', 'YOLO', 'Ultralytics', 'OCR', 'ANPR', 'Vision Transformers', 'Pandas', 'NumPy'],
  },
  {
    id: 'tools',
    label: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Linux', 'WSL', 'VirtualBox', 'Playwright', 'npm'],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    skills: ['Ionic', 'Capacitor'],
  },
];

export const currentlyLearning: string[] = [
  'Advanced DSA',
  'AI/ML Fundamentals',
  'Computer Vision',
  'Cloud Computing',
  'System Design',
  'Computer Networks',
  'Operating Systems',
  'DBMS',
  'Competitive Programming',
];
