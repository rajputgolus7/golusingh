import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import AnimatedCounter from '../ui/AnimatedCounter';
import { personal } from '../../data/personal';
import { slideInLeft, slideInRight, viewportOptions } from '../../utils/animations';

const stats = [
  { label: 'CGPA', value: 9.72, decimals: 2, suffix: '' },
  { label: 'Semester', value: 3, decimals: 0, suffix: 'rd' },
  { label: 'Projects Built', value: 6, decimals: 0, suffix: '+' },
  { label: 'Hackathons', value: 3, decimals: 0, suffix: '+' },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[#080808]">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading
          label="About Me"
          title="Engineer by Choice, Builder by Nature"
          subtitle="I don't just study computer science — I build with it."
          align="center"
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — portrait card + bio */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {/* Framed portrait card */}
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5 p-4 mb-8 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-orange-500/40 transition-colors">
              <div className="w-32 h-40 rounded-xl overflow-hidden border border-orange-500/30 bg-zinc-950 shrink-0 shadow-lg">
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="text-center sm:text-left min-w-0">
                <h3 className="text-white font-display font-bold text-xl leading-snug">
                  {personal.name}
                </h3>
                <p className="text-orange-400 text-xs font-mono mt-1">
                  {personal.degree} · {personal.batch}
                </p>
                <p className="text-zinc-500 text-xs mt-1">
                  {personal.university}
                </p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mt-3">
                  <span className="text-[11px] font-mono text-zinc-300 border border-zinc-800 bg-black/50 px-2.5 py-0.5 rounded">
                    CGPA {personal.cgpa}
                  </span>
                  <span className="text-[11px] font-mono text-orange-400 border border-orange-500/25 bg-orange-500/10 px-2.5 py-0.5 rounded">
                    Google Ambassador · GID 2085
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-5 text-zinc-400 leading-relaxed">
              <p>
                I'm <span className="text-white font-semibold">Golu Kumar Singh</span> — a Computer Science & Engineering student at{' '}
                <span className="text-orange-400">Chitkara University</span>, batch of 2025–2029.
                I started my engineering journey in 2025 and haven't stopped building since.
              </p>
              <p>
                My work spans <span className="text-white">AI/ML</span>, <span className="text-white">computer vision</span>,{' '}
                <span className="text-white">full-stack development</span>, and{' '}
                <span className="text-white">backend systems</span>. I'm drawn to problems where software meets the real world — 
                where the output isn't just a grade but a working product that does something.
              </p>
              <p>
                From building{' '}
                <span className="text-orange-400 font-medium">TraffiQ</span> — a city-wide ANPR and vehicle tracking platform — 
                to developing <span className="text-orange-400 font-medium">TalentX</span>, a career development ecosystem, 
                my approach is consistent: learn deeply, build quickly, iterate until it works, then ship it.
              </p>
              <p>
                I'm currently a <span className="text-white font-semibold">Google Gemini Student Ambassador (GID 2085)</span>{' '}
                and a <span className="text-white font-semibold">GSSoC 2026 contributor</span>, actively engaging with the 
                developer community while staying laser-focused on becoming placement-ready by 4th semester.
              </p>
            </div>

            {/* Brand tags */}
            <div className="mt-8 flex flex-wrap gap-2">
              {personal.brand.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono text-zinc-500 border border-zinc-800 bg-zinc-900/50 px-2.5 py-1 rounded hover:border-orange-500/30 hover:text-zinc-300 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — stats + cards */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            className="space-y-6"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ label, value, decimals, suffix }) => (
                <div
                  key={label}
                  className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 hover:border-orange-500/30 transition-colors"
                >
                  <div className="text-3xl font-bold font-display text-white mb-1">
                    <AnimatedCounter value={value} decimals={decimals} suffix={suffix} />
                  </div>
                  <div className="text-zinc-500 text-sm font-mono">{label}</div>
                </div>
              ))}
            </div>

            {/* Currently focused */}
            <div className="bg-gradient-to-br from-orange-500/8 to-transparent border border-orange-500/20 rounded-2xl p-5">
              <p className="text-orange-400 text-xs font-mono mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
                Currently Focused On
              </p>
              <div className="space-y-2">
                {['Placement-Ready by 4th Semester', 'AI/ML & Computer Vision', 'Advanced DSA & Competitive Programming', 'Open Source Contributions'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-zinc-300">
                    <span className="w-1 h-1 bg-orange-500/60 rounded-full shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Academic */}
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5">
              <p className="text-zinc-500 text-xs font-mono mb-3">Academic Background</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">University</span>
                  <span className="text-white font-mono text-right">Chitkara University</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">Program</span>
                  <span className="text-white font-mono text-right">B.E. CSE (2025–2029)</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">B.E. CSE CGPA</span>
                  <span className="text-orange-400 font-mono font-bold">9.72</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
