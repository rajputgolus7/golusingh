export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#traffiq' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export const commandPaletteItems = [
  { label: 'Go Home', action: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }) },
  { label: 'View Projects', action: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
  { label: 'View TraffiQ', action: () => document.getElementById('traffiq')?.scrollIntoView({ behavior: 'smooth' }) },
  { label: 'View Skills', action: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }) },
  { label: 'Achievements', action: () => document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' }) },
  { label: 'GitHub', action: () => window.open('https://github.com/rajputgolus7', '_blank') },
  { label: 'LinkedIn', action: () => window.open('https://www.linkedin.com/in/golu-singh-ab9276373/', '_blank') },
  { label: 'Download Resume', action: () => window.open('/resume.pdf', '_blank') },
  { label: 'Contact Me', action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
];
