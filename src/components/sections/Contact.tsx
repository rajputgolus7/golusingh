import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { personal } from '../../data/personal';
import { slideInLeft, slideInRight, viewportOptions } from '../../utils/animations';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(
      `mailto:${personal.email}?subject=Hello from Portfolio — ${form.name}&body=${encodeURIComponent(form.message)}`,
    );
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#080808] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 40% at 50% 100%, rgba(249,115,22,0.05) 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <SectionHeading
          label="Contact"
          title="Have an idea worth building?"
          subtitle="I'm always interested in building ambitious products, experimenting with new technologies, and solving difficult engineering problems."
          align="center"
        />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left — CTAs */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            className="space-y-6"
          >
            <div className="space-y-4">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-4 p-5 bg-orange-500 hover:bg-orange-400 text-black rounded-2xl transition-colors group"
              >
                <Mail size={20} className="shrink-0" />
                <div>
                  <div className="font-semibold text-sm">Email Me</div>
                  <div className="text-black/60 text-xs font-mono">{personal.email}</div>
                </div>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-zinc-900 border border-zinc-800 hover:border-orange-500/50 text-white rounded-2xl transition-colors group"
              >
                <LinkedinIcon size={20} className="text-blue-400 shrink-0" />
                <div>
                  <div className="font-semibold text-sm">Connect on LinkedIn</div>
                  <div className="text-zinc-500 text-xs font-mono">Active — sharing projects, AI, and engineering</div>
                </div>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-white rounded-2xl transition-colors group"
              >
                <GithubIcon size={20} className="shrink-0" />
                <div>
                  <div className="font-semibold text-sm">GitHub</div>
                  <div className="text-zinc-500 text-xs font-mono">rajputgolus7 — all projects are open source</div>
                </div>
              </a>
            </div>

            <p className="text-zinc-600 text-xs font-mono leading-relaxed">
              I typically respond within 24–48 hours.
              Whether it's a hackathon collaboration, open source contribution,
              or an interesting project idea — let's talk.
            </p>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 space-y-4"
            >
              <div>
                <label htmlFor="name" className="block text-zinc-400 text-xs font-mono mb-1.5">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-zinc-800 border border-zinc-700 focus:border-orange-500/60 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-zinc-400 text-xs font-mono mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full bg-zinc-800 border border-zinc-700 focus:border-orange-500/60 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-zinc-400 text-xs font-mono mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or idea..."
                  className="w-full bg-zinc-800 border border-zinc-700 focus:border-orange-500/60 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 outline-none transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-orange-500 hover:bg-orange-400 text-black font-semibold rounded-xl transition-colors text-sm cursor-pointer"
              >
                {submitted ? (
                  'Message Sent! 🎉'
                ) : (
                  <>
                    <Send size={15} /> Let's Build Something
                  </>
                )}
              </button>
              <p className="text-zinc-700 text-xs font-mono text-center">
                Form submits via your email client · EmailJS integration ready
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
