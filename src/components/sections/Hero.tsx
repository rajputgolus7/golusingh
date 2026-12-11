import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, FileText, Mail } from 'lucide-react';
import { personal } from '../../data/personal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

const PORTRAIT_BADGES = [
  { label: 'AI / ML', className: 'left-0 lg:-left-2 top-16' },
  { label: 'Agentic AI', className: 'right-0 lg:-right-2 top-24' },
  { label: 'Full-Stack', className: 'left-0 lg:-left-4 bottom-28' },
  { label: 'Open Source', className: 'right-0 lg:-right-2 bottom-24' },
];

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouse = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', onMouse);

    const count = Math.min(60, Math.floor(window.innerWidth / 20));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          p.x += dx * 0.005;
          p.y += dy * 0.005;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(249,115,22,0.35)';
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(249,115,22,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none"
    />
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' as const },
  },
};

export default function Hero() {
  const reduced = usePrefersReducedMotion();

  const scrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-black pt-20 pb-12 lg:pt-16 lg:pb-0"
    >
      <ParticleCanvas />

      {/* Grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 65% 50%, rgba(249,115,22,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Left — Identity, headline & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 text-center lg:text-left order-2 lg:order-1"
          >
            {/* Status pill */}
            <motion.div variants={itemVariants} className="flex justify-center lg:justify-start mb-6">
              <span className="inline-flex items-center gap-2 text-xs font-mono text-orange-400 border border-orange-500/25 bg-orange-500/5 px-4 py-2 rounded-full">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
                Available for opportunities · 3rd Semester · CGPA 9.72
              </span>
            </motion.div>

            {/* Name */}
            <motion.div variants={itemVariants}>
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-black text-white leading-[0.95] tracking-tight mb-5">
                Golu Kumar{' '}
                <span
                  className="text-transparent bg-clip-text"
                  style={{ backgroundImage: 'linear-gradient(to right, #fb923c, #ea580c)' }}
                >
                  Singh
                </span>
              </h1>
            </motion.div>

            {/* Tagline */}
            <motion.div variants={itemVariants}>
              <p className="text-xl sm:text-2xl lg:text-3xl font-display font-medium text-zinc-300 mb-4 leading-tight">
                I Build Systems That Turn{' '}
                <span className="text-orange-400">Ideas Into Reality.</span>
              </p>
            </motion.div>

            {/* Subtitle */}
            <motion.div variants={itemVariants}>
              <p className="text-xs sm:text-sm md:text-base text-zinc-500 font-mono mb-8 tracking-wide">
                Computer Science Engineer&nbsp;•&nbsp;AI/ML Builder&nbsp;•&nbsp;Full-Stack
                Developer&nbsp;•&nbsp;Problem Solver
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <button
                onClick={() =>
                  document.getElementById('traffiq')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="group px-7 py-3.5 bg-orange-500 hover:bg-orange-400 text-black font-semibold rounded-xl transition-all duration-200 flex items-center gap-2 cursor-pointer"
              >
                Explore My Work
                <ChevronDown
                  size={16}
                  className="group-hover:translate-y-0.5 transition-transform"
                />
              </button>
              <button
                onClick={() =>
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-7 py-3.5 border border-zinc-700 hover:border-orange-500/60 text-zinc-300 hover:text-white font-semibold rounded-xl transition-all duration-200 hover:bg-orange-500/5 cursor-pointer"
              >
                Let's Connect
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start gap-6"
            >
              {[
                { icon: GithubIcon, label: 'GitHub', href: personal.github },
                { icon: LinkedinIcon, label: 'LinkedIn', href: personal.linkedin },
                { icon: Mail, label: 'Email', href: `mailto:${personal.email}` },
                { icon: FileText, label: 'Resume', href: personal.resume },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={label !== 'Email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex flex-col items-center gap-1 text-zinc-400 hover:text-orange-400 transition-colors group"
                >
                  <Icon size={20} />
                  <span className="text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                    {label}
                  </span>
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Large Dominant Portrait Stage */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="lg:col-span-6 flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <div className="relative w-80 sm:w-[420px] lg:w-[520px] xl:w-[580px] h-[420px] sm:h-[520px] lg:h-[630px] xl:h-[690px] flex items-end justify-center">
              {/* Warm orange studio backlight */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-8 bottom-8 rounded-full blur-3xl pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, rgba(249,115,22,0.26), rgba(234,88,12,0.08) 55%, transparent 75%)',
                }}
              />

              {/* Subtle architectural frame lines behind portrait */}
              <div
                aria-hidden="true"
                className="absolute inset-x-10 top-8 bottom-12 rounded-3xl border border-orange-500/15 bg-gradient-to-b from-orange-500/[0.04] via-transparent to-transparent pointer-events-none"
                style={{
                  maskImage: 'linear-gradient(to bottom, black 35%, transparent 95%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 35%, transparent 95%)',
                }}
              />

              {/* Floating domain badges positioned cleanly around the silhouette */}
              {!reduced &&
                PORTRAIT_BADGES.map((badge, i) => (
                  <motion.div
                    key={badge.label}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{
                      opacity: [0.75, 1, 0.75],
                      y: [0, -6, 0],
                      scale: 1,
                    }}
                    transition={{
                      opacity: { duration: 3.2 + i * 0.4, repeat: Infinity, ease: 'easeInOut' },
                      y: { duration: 4 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.25 },
                      scale: { duration: 0.5, delay: 0.45 + i * 0.1 },
                    }}
                    className={`hidden sm:block absolute z-20 pointer-events-none ${badge.className}`}
                  >
                    <span className="text-xs font-mono text-orange-300 border border-orange-500/30 bg-black/85 px-3 py-1.5 rounded-full whitespace-nowrap backdrop-blur-md shadow-lg">
                      {badge.label}
                    </span>
                  </motion.div>
                ))}

              {/* Feathered full-upper-body cutout — large scale, edges melt into dark bg */}
              <div
                className="relative z-10 w-full h-full flex items-end justify-center"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 86% 90% at 50% 45%, black 66%, rgba(0,0,0,0.72) 84%, transparent 100%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 86% 90% at 50% 45%, black 66%, rgba(0,0,0,0.72) 84%, transparent 100%)',
                }}
              >
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="w-full h-full object-contain object-bottom scale-[1.06] brightness-[0.94] contrast-[1.06] drop-shadow-[0_14px_45px_rgba(249,115,22,0.14)] select-none"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-zinc-600 hover:text-orange-400 transition-colors flex-col items-center gap-1.5 cursor-pointer"
        aria-label="Scroll down"
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <motion.div
          animate={reduced ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
