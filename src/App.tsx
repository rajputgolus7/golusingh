import { HelmetProvider, Helmet } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Journey from './components/sections/Journey';
import Achievements from './components/sections/Achievements';
import TraffiQ from './components/sections/TraffiQ';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import GitHubSection from './components/sections/GitHub';
import Philosophy from './components/sections/Philosophy';
import Contact from './components/sections/Contact';
import CursorGlow from './components/ui/CursorGlow';
import CommandPalette from './components/ui/CommandPalette';
import { useCommandPalette } from './hooks/useCommandPalette';

// Easter egg — open the console 👀
if (typeof window !== 'undefined') {
  console.log(
    '%c Golu Kumar Singh — Portfolio ',
    'background: #f97316; color: #000; font-size: 14px; font-weight: bold; padding: 8px 16px; border-radius: 4px;',
  );
  console.log(
    '%c Built with React + TypeScript + Tailwind + Framer Motion\n GitHub: github.com/rajputgolus7',
    'color: #f97316; font-size: 12px;',
  );
  console.log('%c Press Ctrl+K to open the command palette', 'color: #a1a1aa; font-size: 11px;');
}

export default function App() {
  const { isOpen, open, close } = useCommandPalette();

  return (
    <HelmetProvider>
      <Helmet>
        <title>Golu Kumar Singh — Engineer · Builder · AI/ML Developer</title>
        <meta
          name="description"
          content="Golu Kumar Singh — CSE student at Chitkara University. Full-stack developer, AI/ML builder, Google Gemini Ambassador, hackathon participant. Building systems at the intersection of software, AI, and computer vision."
        />
        <meta name="keywords" content="Golu Kumar Singh, portfolio, software engineer, AI/ML, computer vision, ANPR, TraffiQ, full-stack developer, React, Python, YOLO, Google Gemini Ambassador, Chitkara University" />
        <meta name="author" content="Golu Kumar Singh" />
        <meta property="og:title" content="Golu Kumar Singh — Engineer · Builder · AI/ML Developer" />
        <meta property="og:description" content="Building systems at the intersection of software, AI, and computer vision." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Golu Kumar Singh — Engineer · Builder" />
        <link rel="canonical" href="https://golusingh.dev" />
      </Helmet>

      <div className="bg-black min-h-screen text-white antialiased">
        <CursorGlow />
        <CommandPalette isOpen={isOpen} onClose={close} />
        <Navbar onCommandPalette={open} />

        <main>
          <Hero />
          <About />
          <Journey />
          <Achievements />
          <TraffiQ />
          <Projects />
          <Skills />
          <Experience />
          <GitHubSection />
          <Philosophy />
          <Contact />
        </main>

        <Footer />
      </div>
    </HelmetProvider>
  );
}
