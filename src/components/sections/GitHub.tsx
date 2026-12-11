import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { personal } from '../../data/personal';
import { fadeInUp, staggerContainer, viewportOptions } from '../../utils/animations';
import { GithubIcon } from '../ui/SocialIcons';

const repos = [
  {
    name: 'TraffiQ-1',
    description: 'AI-powered city-wide ANPR and cross-camera vehicle tracking platform.',
    url: 'https://github.com/rajputgolus7/TraffiQ-1',
    tags: ['Python', 'YOLO', 'Computer Vision'],
  },
  {
    name: 'talentX',
    description: 'Comprehensive career development platform with courses, jobs, ATS resume builder, and coding IDE.',
    url: 'https://github.com/rajputgolus7/talentX',
    tags: ['React', 'Node.js', 'Flask'],
  },
  {
    name: 'AdvocAI',
    description: 'AI-powered advisory application leveraging language model capabilities.',
    url: 'https://github.com/rajputgolus7',
    tags: ['AI', 'Python', 'React'],
  },
  {
    name: 'ViT-Classification',
    description: 'Vision Transformer implementation for image classification tasks.',
    url: 'https://github.com/rajputgolus7',
    tags: ['Python', 'ViT', 'Deep Learning'],
  },
];

export default function GitHubSection() {
  return (
    <section id="github" className="py-24 lg:py-32 bg-black">
      <div className="container mx-auto px-6 max-w-5xl">
        <SectionHeading
          label="Open Source"
          title="GitHub Activity"
          subtitle="Building in public — all projects are open source."
          align="center"
        />

        {/* Profile card */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-10 p-6 bg-zinc-900/60 border border-zinc-800 rounded-2xl hover:border-orange-500/30 transition-colors"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/30 flex items-center justify-center shrink-0">
              <GithubIcon size={28} className="text-orange-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-display font-bold text-xl">rajputgolus7</h3>
              <p className="text-zinc-500 text-sm font-mono mt-1">
                Building AI-powered systems, full-stack applications, and open-source tools.
              </p>
            </div>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-xl transition-colors"
            >
              <ExternalLink size={14} /> View Profile
            </a>
          </div>
        </motion.div>

        {/* Repos */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid sm:grid-cols-2 gap-4 mb-10"
        >
          {repos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOptions}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -2 }}
              className="group block bg-zinc-900/50 border border-zinc-800 hover:border-orange-500/40 rounded-2xl p-5 transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-white font-mono font-medium group-hover:text-orange-400 transition-colors text-sm">
                  {repo.name}
                </h4>
                <ExternalLink size={14} className="text-zinc-600 group-hover:text-orange-400 transition-colors shrink-0 ml-2" />
              </div>
              <p className="text-zinc-500 text-xs leading-relaxed mb-4">{repo.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {repo.tags.map((tag) => (
                  <span key={tag} className="text-xs font-mono text-zinc-600 border border-zinc-800 px-1.5 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="text-center"
        >
          <p className="text-zinc-600 text-xs font-mono mb-4">
            Live GitHub stats require API integration · Contributions visible on profile
          </p>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-700 hover:border-orange-500/60 text-zinc-300 hover:text-white text-sm font-medium rounded-xl transition-all hover:bg-orange-500/5"
          >
            <GithubIcon size={16} /> Explore All Repositories
          </a>
        </motion.div>
      </div>
    </section>
  );
}
