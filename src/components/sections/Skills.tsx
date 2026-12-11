import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import SkillBadge from '../ui/SkillBadge';
import { skillCategories, currentlyLearning } from '../../data/skills';
import { fadeInUp, staggerFast, viewportOptions } from '../../utils/animations';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('languages');

  const current = skillCategories.find((c) => c.id === activeCategory);

  return (
    <section id="skills" className="py-24 lg:py-32 bg-black">
      <div className="container mx-auto px-6 max-w-5xl">
        <SectionHeading
          label="Skills"
          title="Technical Toolkit"
          subtitle="Technologies I use to build real-world software systems."
          align="center"
        />

        {/* Category tabs */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm font-mono transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-orange-500 text-black font-bold'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skills for active category */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="min-h-[120px] flex flex-wrap gap-2.5 justify-center mb-16 p-8 bg-zinc-900/40 border border-zinc-800 rounded-2xl"
          >
            {current?.skills.map((skill) => (
              <SkillBadge key={skill} label={skill} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* All skills compact overview */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-16"
        >
          <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-5 text-center">All Skills At A Glance</h3>
          <div className="space-y-4">
            {skillCategories.map((cat) => (
              <div key={cat.id} className="flex items-start gap-4">
                <span className="text-zinc-600 text-xs font-mono pt-1.5 w-20 shrink-0">{cat.label}</span>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <SkillBadge key={skill} label={skill} size="sm" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Currently exploring */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="bg-gradient-to-br from-orange-500/8 to-transparent border border-orange-500/20 rounded-2xl p-8"
        >
          <h3 className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
            Currently Exploring
          </h3>
          <motion.div
            variants={staggerFast}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            className="flex flex-wrap gap-2"
          >
            {currentlyLearning.map((item) => (
              <motion.span
                key={item}
                variants={fadeInUp}
                className="text-sm font-mono text-zinc-300 border border-orange-500/20 bg-orange-500/5 px-3 py-1.5 rounded-lg hover:border-orange-500/50 hover:text-orange-300 transition-colors cursor-default"
              >
                {item}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
