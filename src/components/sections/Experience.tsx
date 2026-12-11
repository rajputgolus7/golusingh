import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { communityTimeline } from '../../data/timeline';
import { viewportOptions } from '../../utils/animations';

const typeColors: Record<string, string> = {
  community: 'bg-orange-500 border-orange-500/30',
  hackathon: 'bg-purple-500 border-purple-500/30',
  education: 'bg-blue-500 border-blue-500/30',
};

const cardColors: Record<string, string> = {
  community: 'border-orange-500/20 hover:border-orange-500/50',
  hackathon: 'border-purple-500/20 hover:border-purple-500/50',
  education: 'border-blue-500/20 hover:border-blue-500/50',
};

export default function Experience() {
  return (
    <section id="experience" className="py-24 lg:py-32 bg-[#080808]">
      <div className="container mx-auto px-6 max-w-5xl">
        <SectionHeading
          label="Experience"
          title="Community & Involvement"
          subtitle="Beyond code — building, contributing, and leading in the developer ecosystem."
          align="center"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {communityTimeline.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOptions}
              transition={{ delay: i * 0.08, duration: 0.6, ease: 'easeOut' }}
              whileHover={{ y: -3 }}
              className={`bg-zinc-900/50 border ${cardColors[entry.type] ?? 'border-zinc-800'} rounded-2xl p-6 transition-all duration-300`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`w-2.5 h-2.5 rounded-full ${typeColors[entry.type]?.split(' ')[0] ?? 'bg-zinc-500'}`} />
                <span className="text-zinc-600 text-xs font-mono">{entry.date}</span>
              </div>
              <h3 className="text-white font-display font-bold text-base mb-1">{entry.title}</h3>
              <p className="text-orange-400/80 text-xs font-mono mb-3">{entry.subtitle}</p>
              <p className="text-zinc-400 text-sm leading-relaxed">{entry.description}</p>
              {entry.tags && (
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {entry.tags.map((tag) => (
                    <span key={tag} className="text-xs font-mono text-zinc-600 border border-zinc-800 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
