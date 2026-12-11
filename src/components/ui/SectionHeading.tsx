import { motion } from 'framer-motion';
import { fadeInUp, viewportOptions } from '../../utils/animations';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ label, title, subtitle, align = 'center' }: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      className={`flex flex-col ${alignClass} mb-16`}
    >
      {label && (
        <span className="text-orange-500 font-mono text-sm tracking-widest uppercase mb-3 flex items-center gap-2">
          <span className="inline-block w-6 h-px bg-orange-500" />
          {label}
          <span className="inline-block w-6 h-px bg-orange-500" />
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-display leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-zinc-400 text-base md:text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
