import { motion } from 'framer-motion';

interface SkillBadgeProps {
  label: string;
  size?: 'sm' | 'md';
}

export default function SkillBadge({ label, size = 'md' }: SkillBadgeProps) {
  const sizeClass = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm';

  return (
    <motion.span
      whileHover={{ scale: 1.05, borderColor: 'rgba(249,115,22,0.6)' }}
      transition={{ duration: 0.15 }}
      className={`inline-block ${sizeClass} font-mono font-medium rounded border border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-orange-400 hover:bg-zinc-800 cursor-default transition-colors`}
    >
      {label}
    </motion.span>
  );
}
