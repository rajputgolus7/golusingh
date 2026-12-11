import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import AchievementCard from '../ui/AchievementCard';
import { achievements } from '../../data/achievements';
import { staggerContainer, viewportOptions } from '../../utils/animations';

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 lg:py-32 bg-[#080808]">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading
          label="Achievements"
          title="Milestones That Matter"
          subtitle="Recognition earned through real work — in academics, community, and competition."
          align="center"
        />

        {/* Google Gemini spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOptions}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 relative overflow-hidden bg-gradient-to-br from-yellow-500/10 via-orange-500/8 to-transparent border border-yellow-500/30 rounded-3xl p-8 md:p-10"
        >
          <div
            className="absolute top-0 right-0 w-64 h-64 pointer-events-none opacity-20"
            style={{ background: 'radial-gradient(circle, rgba(234,179,8,0.4) 0%, transparent 70%)' }}
          />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="text-5xl shrink-0">🟡</div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h3 className="text-white font-display font-black text-2xl md:text-3xl">
                  Google Gemini Student Ambassador
                </h3>
                <span className="text-xs font-mono bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-2.5 py-1 rounded">
                  GID 2085
                </span>
                <span className="text-xs font-mono bg-orange-500/20 text-orange-400 border border-orange-500/30 px-2.5 py-1 rounded flex items-center gap-1">
                  🏅 Gold — The Architect
                </span>
              </div>
              <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                Selected as a <span className="text-white">Google Gemini Student Ambassador</span>. Participated in AI awareness campaigns, 
                community engagement, Gemini-related learning, and content creation. Attended a Gemini Enterprise Training Session, 
                presented an <span className="text-yellow-400">Agentic AI model</span>, and won Google swag. 
                Achieved the <span className="text-yellow-400 font-semibold">Gold — The Architect</span> level.
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-xs font-mono text-zinc-600">2026</div>
            </div>
          </div>
        </motion.div>

        {/* Achievement grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {achievements.filter((a) => a.id !== 'gemini-ambassador').map((achievement, i) => (
            <AchievementCard key={achievement.id} achievement={achievement} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
