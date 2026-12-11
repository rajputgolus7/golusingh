import { motion } from 'framer-motion';
import { Globe, Workflow, ArrowRight, CheckCircle2, LayoutDashboard, Database, FileSpreadsheet } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { timeline } from '../../data/timeline';
import type { TimelineEntry } from '../../data/timeline';
import { viewportOptions } from '../../utils/animations';

const typeColors: Record<string, string> = {
  education: 'bg-blue-500',
  project: 'bg-orange-500',
  achievement: 'bg-yellow-500',
  community: 'bg-green-500',
  hackathon: 'bg-purple-500',
};

const typeBorders: Record<string, string> = {
  education: 'border-blue-500/30 hover:border-blue-500/50',
  project: 'border-orange-500/30 hover:border-orange-500/50',
  achievement: 'border-yellow-500/30 hover:border-yellow-500/50',
  community: 'border-green-500/30 hover:border-green-500/50',
  hackathon: 'border-purple-500/30 hover:border-purple-500/50',
};

function ProjectMockup({ variant }: { variant: NonNullable<TimelineEntry['mockup']> }) {
  if (variant === 'zeros') {
    return (
      <div className="mt-4 rounded-xl bg-black/70 border border-zinc-800/90 group-hover:border-orange-500/30 transition-colors overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-800/80 bg-zinc-950/80">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-zinc-700" />
            <span className="w-2 h-2 rounded-full bg-zinc-700" />
            <span className="w-2 h-2 rounded-full bg-orange-500/70" />
          </div>
          <span className="text-[10px] font-mono text-zinc-500 flex items-center gap-1">
            <Globe size={10} className="text-orange-400" /> zeros-platform
          </span>
        </div>
        <div className="p-3 grid grid-cols-3 gap-2">
          {[
            { icon: Globe, label: 'Student Portal' },
            { icon: LayoutDashboard, label: 'Admin Panel' },
            { icon: Database, label: 'Course DB' },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="rounded-lg bg-zinc-900/80 border border-zinc-800/80 px-2 py-2 flex flex-col items-center text-center gap-1"
            >
              <Icon size={13} className="text-orange-400" />
              <span className="text-[10px] font-mono text-zinc-400 leading-tight">{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-xl bg-black/70 border border-zinc-800/90 group-hover:border-orange-500/30 transition-colors overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-800/80 bg-zinc-950/80">
        <span className="text-[10px] font-mono text-orange-400 flex items-center gap-1.5">
          <Workflow size={11} /> automation-pipeline
        </span>
        <span className="text-[10px] font-mono text-zinc-600">Kanha Transport</span>
      </div>
      <div className="p-3 flex items-center justify-between gap-1.5">
        {[
          { icon: FileSpreadsheet, label: 'Bill Input' },
          { icon: Workflow, label: 'Data Parser' },
          { icon: CheckCircle2, label: 'Bill Analytics' },
        ].map(({ icon: Icon, label }, idx) => (
          <div key={label} className="flex items-center gap-1.5 flex-1 min-w-0">
            <div className="flex-1 rounded-lg bg-zinc-900/80 border border-zinc-800/80 px-2 py-2 flex flex-col items-center text-center gap-1">
              <Icon size={13} className="text-orange-400" />
              <span className="text-[10px] font-mono text-zinc-400 truncate w-full">{label}</span>
            </div>
            {idx < 2 && <ArrowRight size={12} className="text-orange-500/50 shrink-0" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="py-24 lg:py-32 bg-black">
      <div className="container mx-auto px-6 max-w-5xl">
        <SectionHeading
          label="Journey"
          title="From Day One to Now"
          subtitle="A timeline of milestones, real-world platforms & automation systems, and community chapters."
          align="center"
        />

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-zinc-800 to-transparent" />

          <div className="space-y-10">
            {timeline.map((entry, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportOptions}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } pl-12 md:pl-0`}
                >
                  {/* Dot */}
                  <div
                    className={`absolute left-2.5 md:left-1/2 top-4 -translate-x-1/2 w-3 h-3 rounded-full ${typeColors[entry.type]} ring-4 ring-black z-10`}
                  />

                  {/* Date (desktop) */}
                  <div
                    className={`hidden md:flex w-1/2 ${isLeft ? 'justify-end pr-10' : 'justify-start pl-10'} pt-3`}
                  >
                    <span className="text-zinc-500 text-xs font-mono">{entry.date}</span>
                  </div>

                  {/* Card */}
                  <div className={`w-full md:w-1/2 ${isLeft ? 'md:pl-10' : 'md:pr-10'}`}>
                    <motion.div
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                      className={`group bg-zinc-900/60 border ${typeBorders[entry.type]} rounded-2xl p-5 hover:bg-zinc-900/90 transition-all duration-300`}
                    >
                      {/* Mobile date + category */}
                      <div
                        className={
                          entry.category
                            ? 'flex flex-wrap items-center justify-between gap-2 mb-2'
                            : 'md:hidden mb-2'
                        }
                      >
                        <span className="md:hidden text-zinc-500 text-xs font-mono">{entry.date}</span>
                        {entry.category && (
                          <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/25">
                            {entry.category}
                          </span>
                        )}
                      </div>

                      <h3 className="text-white font-display font-bold text-base mb-0.5 group-hover:text-orange-400 transition-colors">
                        {entry.title}
                      </h3>
                      <p className="text-orange-400/80 text-xs font-mono mb-3">{entry.subtitle}</p>
                      <p className="text-zinc-400 text-sm leading-relaxed">{entry.description}</p>

                      {entry.highlights && (
                        <ul className="mt-3.5 space-y-1.5 border-t border-zinc-800/80 pt-3">
                          {entry.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs text-zinc-300 leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0 mt-1.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {entry.mockup && <ProjectMockup variant={entry.mockup} />}

                      {entry.tags && (
                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {entry.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs font-mono text-zinc-500 border border-zinc-800 px-2 py-0.5 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
