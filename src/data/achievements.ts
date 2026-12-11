export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  highlight?: string;
  category: 'academic' | 'community' | 'hackathon' | 'competition';
  year?: string;
  badge?: string;
}

export const achievements: Achievement[] = [
  {
    id: 'cgpa',
    title: 'CGPA 9.72',
    subtitle: 'Academic Excellence',
    description:
      'Maintaining a CGPA of 9.72 at Chitkara University while simultaneously building real-world projects, participating in hackathons, and contributing to open source.',
    icon: '🎓',
    highlight: '9.72',
    category: 'academic',
    year: '2025–Present',
  },
  {
    id: 'gemini-ambassador',
    title: 'Google Gemini Student Ambassador',
    subtitle: 'GID 2085 — Gold: The Architect',
    description:
      'Selected as a Google Gemini Student Ambassador. Participated in AI awareness campaigns, community engagement, content creation, and Gemini-related learning. Attended a Gemini Enterprise Training Session, presented an Agentic AI model, and won Google swag.',
    icon: '🟡',
    highlight: 'Gold Architect',
    category: 'community',
    year: '2026',
    badge: 'GID 2085',
  },
  {
    id: 'gssoc',
    title: 'GSSoC 2026',
    subtitle: 'Ambassador & Contributor',
    description:
      'Selected for GirlScript Summer of Code 2026 as both Ambassador and Contributor — participating in the open-source community, mentoring, and contributing to real-world projects.',
    icon: '🌐',
    highlight: 'Ambassador',
    category: 'community',
    year: '2026',
  },
  {
    id: 'sih',
    title: 'Smart India Hackathon',
    subtitle: 'National-Level Hackathon Participant',
    description:
      'Participated in SIH working on an ANPR and intelligent traffic management problem — the foundation for the TraffiQ project. Focused on high-accuracy ANPR, OCR, and single-plate trajectory reconstruction.',
    icon: '🏆',
    highlight: 'SIH',
    category: 'hackathon',
    year: '2025–26',
  },
  {
    id: 'research-hackathon',
    title: 'Research Hackathon',
    subtitle: 'Research-Oriented Engineering Challenge',
    description:
      'Participated in a research hackathon, applying engineering and analytical skills to solve research-oriented problem statements.',
    icon: '🔬',
    highlight: 'Research',
    category: 'hackathon',
    year: '2025–26',
  },
  {
    id: 'icpc',
    title: 'ICPC Asia Mathura',
    subtitle: 'ICPC Asia Regional — Preliminary Contest',
    description:
      'Participated in the ICPC Asia Mathura Preliminary Contest — one of the most prestigious competitive programming competitions in Asia.',
    icon: '⚡',
    highlight: 'ICPC',
    category: 'competition',
    year: '2025–26',
  },
];
