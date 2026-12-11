import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from '../ui/ProjectCard';
import { projects } from '../../data/projects';
import { staggerContainer, viewportOptions } from '../../utils/animations';

export default function Projects() {
  const otherProjects = projects.filter((p) => p.id !== 'traffiq');

  return (
    <section id="projects" className="py-24 lg:py-32 bg-[#080808]">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading
          label="Projects"
          title="Other Things I've Built"
          subtitle="A collection of full-stack, mobile, AI, and frontend projects."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {otherProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOptions}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/rajputgolus7"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-zinc-500 hover:text-orange-400 font-mono text-sm transition-colors border-b border-transparent hover:border-orange-400 pb-0.5"
          >
            View all on GitHub →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
