export interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    skills: ['C++', 'Java', 'Python', 'JavaScript', 'PHP', 'SQL', 'HTML', 'CSS'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: ['React', 'Vite', 'Bootstrap', 'jQuery'],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: ['Node.js', 'Express', 'PHP'],
  },
  {
    id: 'databases',
    label: 'Databases',
    skills: ['MySQL', 'MariaDB'],
  },
  {
    id: 'aiml',
    label: 'AI / ML',
    skills: ['OCR', 'ANPR', 'Vision Transformers', 'Pandas', 'NumPy'],
  },
  {
    id: 'tools',
    label: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Linux'],
  },
];

export const currentlyLearning: string[] = [
  'Advanced DSA',
  'AI/ML Fundamentals',
  'Cloud Computing',
  'System Design',
  'Computer Networks',
  'Operating Systems',
  'DBMS',
  'Competitive Programming',
];
