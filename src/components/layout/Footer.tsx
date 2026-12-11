import { Mail, FileText } from 'lucide-react';
import { personal } from '../../data/personal';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/60 bg-black py-12 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="font-display font-bold text-xl text-white mb-1">
              <span className="text-orange-500">G</span>olu Kumar Singh
            </div>
            <p className="text-zinc-500 text-sm font-mono">Building. Learning. Shipping.</p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-5">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-zinc-500 hover:text-orange-400 transition-colors"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-500 hover:text-orange-400 transition-colors"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="text-zinc-500 hover:text-orange-400 transition-colors"
            >
              <Mail size={20} />
            </a>
            <a
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume"
              className="text-zinc-500 hover:text-orange-400 transition-colors"
            >
              <FileText size={20} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-900 text-center text-zinc-700 text-xs font-mono">
          © 2026 Golu Kumar Singh. Built with curiosity and code.
        </div>
      </div>
    </footer>
  );
}
