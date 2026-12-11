export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  image?: string;
  problem?: string;
  solution?: string;
  challenges?: string[];
  learnings?: string[];
}

export const projects: Project[] = [
  {
    id: 'traffiq',
    title: 'TraffiQ',
    subtitle: 'AI-Powered City-Wide ANPR & Vehicle Tracking Platform',
    description:
      'A city-scale Automatic Number Plate Recognition and cross-camera vehicle tracking system built for intelligent traffic management.',
    longDescription:
      'TraffiQ is designed to handle the real-world problem where traffic cameras may not always observe a vehicle\'s complete journey across a city. The platform enables high-accuracy ANPR, OCR, vehicle re-identification, cross-camera tracking, and dynamic route formation with GIS-based visualization.',
    tags: ['Python', 'YOLO', 'Ultralytics', 'OpenCV', 'ANPR', 'OCR', 'Computer Vision', 'GIS', 'AI/ML'],
    github: 'https://github.com/rajputgolus7/TraffiQ-1',
    featured: true,
    problem:
      'Modern cities have thousands of traffic cameras generating massive streams of data. However, cameras rarely observe a vehicle\'s complete journey — a vehicle seen at one camera may appear at another with no direct connection. Manual monitoring is impossible at scale.',
    solution:
      'TraffiQ creates an intelligent system that: detects vehicles and license plates with >90% accuracy, reconstructs single-plate trajectories across multiple camera feeds, builds dynamic route models, and visualizes traffic patterns on an interactive GIS map.',
    challenges: [
      'Achieving >90% OCR accuracy under varying lighting and weather conditions',
      'Vehicle re-identification across non-overlapping camera views',
      'Temporal voting for robust plate reading despite partial occlusion',
      'Scalable architecture for city-wide deployment',
    ],
    learnings: [
      'Deep understanding of YOLO architecture and fine-tuning techniques',
      'Real-world OCR pipeline design with pre/post-processing',
      'Computer vision tracking algorithms (DeepSORT, ByteTrack)',
      'GIS integration and geospatial data modelling',
    ],
  },
  {
    id: 'talentx',
    title: 'TalentX',
    subtitle: 'Comprehensive Career Development Platform',
    description:
      'A full-stack career platform combining courses, certifications, job listings, ATS resume builder, coding IDE, and LeetCode-style practice.',
    longDescription:
      'TalentX is a one-stop career-development ecosystem. It integrates learning, assessment, job discovery, and resume building into a unified platform with orange-black dark-mode branding.',
    tags: ['React', 'Vite', 'Node.js', 'Express', 'Python', 'Flask', 'MySQL', 'MariaDB', 'Playwright', 'Pandas'],
    github: 'https://github.com/rajputgolus7/talentX',
    featured: false,
    problem:
      'Students and early-career engineers lack a unified platform that combines learning, practice, and career resources without switching between multiple tools.',
    solution:
      'TalentX integrates courses, certificates, jobs, internships, an ATS resume builder, a coding IDE, LeetCode-style practice problems, and career resources in one coherent platform.',
    challenges: [
      'Integrating a browser-based coding IDE with real execution',
      'Building an ATS-compatible resume generation engine',
      'Managing multiple backend services (Node.js + Flask) in a unified architecture',
    ],
    learnings: [
      'Full-stack architecture design across multiple services',
      'Playwright automation for testing complex workflows',
      'Database design for a multi-feature platform',
    ],
  },
  {
    id: 'advocai',
    title: 'AdvocAI',
    subtitle: 'AI-Powered Legal & Advisory Application',
    description:
      'An AI-oriented product that uses language model capabilities to assist users with advisory tasks in an accessible and intelligent interface.',
    longDescription:
      'AdvocAI is built as a real AI product — not a demo — focused on delivering practical AI capabilities through a polished user experience.',
    tags: ['AI', 'Python', 'React', 'NLP', 'LLM'],
    github: 'https://github.com/rajputgolus7',
    featured: false,
  },
  {
    id: 'vit-classification',
    title: 'ViT Image Classification',
    subtitle: 'Vision Transformer Deep Learning Project',
    description:
      'A computer vision project implementing Vision Transformer (ViT) architecture for image classification tasks, with hands-on model training and evaluation.',
    longDescription:
      'Explores the ViT (Vision Transformer) architecture as an alternative to traditional CNNs for image classification. Involves dataset preparation, model training, evaluation metrics, and ablation studies.',
    tags: ['Python', 'Vision Transformer', 'Deep Learning', 'Computer Vision', 'PyTorch'],
    github: 'https://github.com/rajputgolus7',
    featured: false,
  },
  {
    id: 'kanha-transport',
    title: 'Kanha Transport — Bill Analyzer',
    subtitle: 'Intelligent Billing Analysis Application',
    description:
      'A cross-platform billing analysis app (Android: Kanha Transport, App ID: com.kanhatransport.billanalyser) with Python/Flask backend for intelligent bill parsing and analytics.',
    longDescription:
      'Kanha Transport Bill Analyzer is a cross-platform mobile/web application that automates bill parsing and transport billing analysis using a Python/Flask backend with Pandas for data processing.',
    tags: ['Python', 'Flask', 'Pandas', 'Flask-CORS', 'Ionic', 'Capacitor', 'Android'],
    github: 'https://github.com/rajputgolus7',
    featured: false,
  },
  {
    id: 'barber-shop',
    title: 'Barber Shop Website',
    subtitle: 'Responsive Frontend Web Project',
    description:
      'A fully responsive barber shop website demonstrating modern HTML, CSS, and JavaScript frontend development with a polished UI.',
    longDescription:
      'A complete responsive website project showcasing frontend fundamentals: semantic HTML, modern CSS layouts, JavaScript interactions, mobile-first design, and UI polish.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Frontend'],
    github: 'https://github.com/rajputgolus7',
    featured: false,
  },
];
