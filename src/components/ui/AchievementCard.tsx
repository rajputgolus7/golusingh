import { motion } from 'framer-motion';
import type { Achievement } from '../../data/achievements';
import { scaleIn, viewportOptions } from '../../utils/animations';

interface AchievementCardProps {
  achievement: Achievement;
  index?: number;
}

const categoryColors: Record<string, string> = {
  academic: 'from-blue-500/10 to-blue-500/5 border-blue-500/30 hover:border-blue-400/60',
  community: 'from-orange-500/10 to-orange-500/5 border-orange-500/30 hover:border-orange-400/60',
  hackathon: 'from-purple-500/10 to-purple-500/5 border-purple-500/30 hover:border-purple-400/60',
  competition: 'from-green-500/10 to-green-500/5 border-green-500/30 hover:border-green-400/60',
};

const categoryGlow: Record<string, string> = {
  academic: 'rgba(59,130,246,0.08)',
  community: 'rgba(249,115,22,0.08)',
  hackathon: 'rgba(168,85,247,0.08)',
  competition: 'rgba(34,197,94,0.08)',
};

export default function AchievementCard({ achievement, index = 0 }: AchievementCardProps) {
  const colors = categoryColors[achievement.category] ?? categoryColors.academic;
  const glow = categoryGlow[achievement.category] ?? categoryGlow.academic;

  return (
    <motion.article
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      custom={index}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className={`group relative flex flex-col bg-gradient-to-b ${colors} border rounded-2xl p-6 transition-all duration-300`}
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `0 0 50px ${glow} inset` }}
      />

      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl" role="img" aria-label={achievement.category}>
          {achievement.icon}
        </span>
        {achievement.badge && (
          <span className="font-mono text-xs bg-orange-500/20 text-orange-400 border border-orange-500/30 px-2 py-1 rounded">
            {achievement.badge}
          </span>
        )}
      </div>

      <h3 className="text-white font-display font-bold text-lg mb-1">{achievement.title}</h3>
      <p className="text-orange-400/80 text-xs font-mono mb-3">{achievement.subtitle}</p>
      <p className="text-zinc-400 text-sm leading-relaxed flex-1">{achievement.description}</p>

      {achievement.year && (
        <p className="text-zinc-600 text-xs font-mono mt-4">{achievement.year}</p>
      )}

      {achievement.highlight && (
        <div className="mt-3 text-2xl font-bold font-display text-white opacity-20 select-none">
          {achievement.highlight}
        </div>
      )}
    </motion.article>
  );
}
