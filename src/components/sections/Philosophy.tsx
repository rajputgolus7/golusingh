import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { fadeInUp, staggerContainer, viewportOptions } from '../../utils/animations';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Learn',
    desc: 'Start with fundamentals. Understand not just how something works — but why. Read docs, study implementations, trace the source.',
    color: 'from-blue-500/10',
  },
  {
    number: '02',
    title: 'Build',
    desc: "Turn knowledge into working systems. There's no substitute for writing real code — messy first drafts are the price of admission.",
    color: 'from-orange-500/10',
  },
  {
    number: '03',
    title: 'Break',
    desc: "Push it to its limits. Find where it fails. Debugging isn't a setback — it's where the real learning happens.",
    color: 'from-red-500/10',
  },
  {
    number: '04',
    title: 'Improve',
    desc: 'Measure what you built. Profile, benchmark, and iterate. Good enough is never good enough.',
    color: 'from-purple-500/10',
  },
  {
    number: '05',
    title: 'Ship',
    desc: 'Turn a working prototype into a usable product. A project that never ships is just an exercise.',
    color: 'from-green-500/10',
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-24 lg:py-32 bg-black">
      <div className="container mx-auto px-6 max-w-5xl">
        <SectionHeading
          label="Philosophy"
          title="How I Build"
          subtitle="Five principles that guide every project I work on."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
        >
          {PRINCIPLES.map((p, i) => (
            <motion.div
              key={p.number}
              variants={fadeInUp}
              custom={i}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className={`group relative bg-gradient-to-b ${p.color} to-transparent border border-zinc-800 hover:border-zinc-700 rounded-2xl p-6 flex flex-col transition-all duration-300`}
            >
              <span className="font-mono text-3xl font-black text-zinc-800 group-hover:text-zinc-700 transition-colors mb-4 block">
                {p.number}
              </span>
              <h3 className="font-display font-bold text-white text-lg mb-3">{p.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed flex-1">{p.desc}</p>
              <div className="mt-4 w-8 h-0.5 bg-orange-500/40 group-hover:bg-orange-500 transition-colors group-hover:w-full duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
