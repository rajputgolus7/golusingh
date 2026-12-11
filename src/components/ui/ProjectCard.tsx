import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import type { Project } from '../../data/projects';
import SkillBadge from './SkillBadge';
import { scaleIn, viewportOptions } from '../../utils/animations';
import { GithubIcon } from './SocialIcons';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.article
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOptions}
      custom={index}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group relative flex flex-col bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 hover:border-orange-500/40 hover:bg-zinc-900/80 transition-all duration-300"
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: '0 0 40px rgba(249,115,22,0.06) inset' }}
      />

      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-white font-display font-bold text-lg group-hover:text-orange-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-orange-500/80 text-xs font-mono mt-0.5">{project.subtitle}</p>
        </div>
        <div className="flex gap-2 ml-4 shrink-0">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-orange-400 transition-colors"
              aria-label={`${project.title} GitHub`}
            >
              <GithubIcon size={18} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-orange-400 transition-colors"
              aria-label={`${project.title} Demo`}
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      <p className="text-zinc-400 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-1.5 mt-auto">
        {project.tags.slice(0, 6).map((tag) => (
          <SkillBadge key={tag} label={tag} size="sm" />
        ))}
      </div>
    </motion.article>
  );
}
