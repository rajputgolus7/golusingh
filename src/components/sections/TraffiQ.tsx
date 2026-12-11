import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SkillBadge from '../ui/SkillBadge';
import { fadeInUp, staggerContainer, viewportOptions } from '../../utils/animations';
import { GithubIcon } from '../ui/SocialIcons';

const PIPELINE_STEPS = [
  { step: '01', title: 'Vehicle Detection', desc: 'YOLO-based real-time vehicle detection on camera feeds with bounding box precision.' },
  { step: '02', title: 'License Plate Detection', desc: 'Localizing license plate regions within each detected vehicle with high spatial accuracy.' },
  { step: '03', title: 'OCR / ANPR', desc: 'Character recognition pipeline to extract plate text — with pre-processing for varied lighting conditions.' },
  { step: '04', title: 'Temporal Voting', desc: 'Aggregating OCR readings across frames to eliminate noise and produce a confident plate reading.' },
  { step: '05', title: 'Vehicle Re-Identification', desc: 'Matching vehicles across non-overlapping camera views using visual feature embeddings.' },
  { step: '06', title: 'Cross-Camera Tracking', desc: 'Linking vehicle identities across the city camera network — even without direct line-of-sight.' },
  { step: '07', title: 'Trajectory Reconstruction', desc: 'Building a complete spatial journey of a vehicle from fragmented camera observations.' },
  { step: '08', title: 'GIS Mapping', desc: 'Visualizing routes, camera locations, and vehicle movements on an interactive geographic map.' },
  { step: '09', title: 'Traffic Analytics', desc: 'Generating heatmaps, route intelligence, and density metrics from aggregated tracking data.' },
];

const ARCH_LAYERS = [
  {
    id: 'edge',
    label: 'Edge Layer',
    color: 'border-blue-500/40 bg-blue-500/5',
    dot: 'bg-blue-400',
    items: ['Camera / Video Input', 'Vehicle Detection', 'Plate Detection', 'OCR', 'Tracking', 'Re-Identification', 'Vehicle Counting'],
  },
  {
    id: 'ai',
    label: 'AI Layer',
    color: 'border-orange-500/40 bg-orange-500/5',
    dot: 'bg-orange-400',
    items: ['YOLO / Ultralytics', 'ANPR Engine', 'OCR Pipeline', 'Temporal Voting', 'Vehicle Re-ID', 'Route Modelling', 'Model Evaluation'],
  },
  {
    id: 'backend',
    label: 'Backend',
    color: 'border-purple-500/40 bg-purple-500/5',
    dot: 'bg-purple-400',
    items: ['REST APIs', 'Database', 'Analytics Engine', 'Heatmap Generation', 'Tracking Data Store'],
  },
  {
    id: 'gis',
    label: 'GIS / Visualization',
    color: 'border-green-500/40 bg-green-500/5',
    dot: 'bg-green-400',
    items: ['Camera Locations', 'Vehicle Trajectories', 'Dynamic Route Formation', 'Traffic Heatmaps'],
  },
  {
    id: 'cloud',
    label: 'Cloud Layer',
    color: 'border-cyan-500/40 bg-cyan-500/5',
    dot: 'bg-cyan-400',
    items: ['Centralized Data', 'Cross-Camera Correlation', 'Route Intelligence', 'Scalable Analytics'],
  },
];

const TAGS = ['Python', 'YOLO', 'Ultralytics', 'OpenCV', 'OCR', 'ANPR', 'Computer Vision', 'GIS', 'AI/ML', 'Tracking'];

export default function TraffiQ() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section id="traffiq" className="py-24 lg:py-32 bg-black relative overflow-hidden">
      {/* City grid bg */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(249,115,22,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.8) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 20%, rgba(249,115,22,0.04) 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-16"
        >
          <span className="text-orange-500 font-mono text-sm tracking-widest uppercase flex items-center gap-2 mb-4">
            <span className="inline-block w-6 h-px bg-orange-500" />
            Featured Project
            <span className="inline-block w-6 h-px bg-orange-500" />
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-black text-white leading-tight mb-4">
            Traffi<span className="text-orange-500">Q</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mb-6">
            AI-Powered City-Wide Automatic Number Plate Recognition &amp; Vehicle Tracking Platform
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/rajputgolus7/TraffiQ-1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-400 text-black font-semibold rounded-xl transition-colors text-sm"
            >
              <GithubIcon size={16} /> View on GitHub
            </a>
            <span className="inline-flex items-center gap-2 px-4 py-2.5 border border-zinc-700 text-zinc-400 rounded-xl text-sm font-mono">
              Smart India Hackathon · ANPR Problem Statement
            </span>
          </div>
        </motion.div>

        {/* Problem / Solution */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid md:grid-cols-2 gap-6 mb-16"
        >
          <motion.div
            variants={fadeInUp}
            className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 hover:border-red-500/30 transition-colors"
          >
            <h3 className="text-red-400 font-mono text-xs tracking-widest uppercase mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full" /> The Problem
            </h3>
            <p className="text-zinc-300 leading-relaxed text-sm">
              Modern cities operate thousands of traffic cameras, but no single camera observes a vehicle's
              complete journey. A vehicle entering at one end of the city may appear at dozens of cameras,
              none of which share direct observations — creating identity gaps that make city-wide tracking impossible.
              Manual monitoring at scale is infeasible.
            </p>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 hover:border-green-500/30 transition-colors"
          >
            <h3 className="text-green-400 font-mono text-xs tracking-widest uppercase mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full" /> The Solution
            </h3>
            <p className="text-zinc-300 leading-relaxed text-sm">
              TraffiQ creates an intelligent end-to-end system: high-accuracy ANPR (&gt;90%) at each edge node,
              temporal voting to eliminate OCR noise, vehicle re-identification for cross-camera matching,
              trajectory reconstruction from fragmented observations, and a GIS-based visualization layer
              that builds a complete dynamic picture of city traffic.
            </p>
          </motion.div>
        </motion.div>

        {/* Engineering pipeline */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-16"
        >
          <h3 className="text-white font-display font-bold text-2xl mb-2">Engineering Pipeline</h3>
          <p className="text-zinc-500 text-sm font-mono mb-8">Click each step to expand details</p>

          <div className="relative">
            <div className="absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-orange-500/40 via-orange-500/20 to-transparent hidden md:block" />
            <div className="space-y-3">
              {PIPELINE_STEPS.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportOptions}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                >
                  <button
                    onClick={() => setActiveStep(activeStep === i ? null : i)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                      activeStep === i
                        ? 'bg-orange-500/10 border-orange-500/40'
                        : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/60'
                    }`}
                  >
                    <span className="w-8 h-8 shrink-0 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 font-mono text-xs font-bold">
                      {step.step}
                    </span>
                    <span className="flex-1 text-white font-medium">{step.title}</span>
                    <ChevronDown
                      size={16}
                      className={`text-zinc-500 transition-transform duration-200 ${activeStep === i ? 'rotate-180 text-orange-400' : ''}`}
                    />
                  </button>
                  <AnimatePresence>
                    {activeStep === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-16 py-3 text-zinc-400 text-sm leading-relaxed border-l border-orange-500/20 ml-6 mt-1">
                          {step.desc}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Architecture layers */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-16"
        >
          <h3 className="text-white font-display font-bold text-2xl mb-6">System Architecture</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {ARCH_LAYERS.map((layer, i) => (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOptions}
                transition={{ delay: i * 0.08 }}
                className={`border ${layer.color} rounded-xl p-4`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className={`w-2 h-2 rounded-full ${layer.dot}`} />
                  <span className="text-white font-medium text-sm">{layer.label}</span>
                </div>
                <ul className="space-y-1.5">
                  {layer.items.map((item) => (
                    <li key={item} className="text-zinc-500 text-xs font-mono flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-zinc-700 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Data flow */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            className="mt-6 p-4 bg-zinc-900/40 border border-zinc-800 rounded-xl"
          >
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {['Camera Feed', '→', 'Detection', '→', 'OCR/ANPR', '→', 'Re-ID', '→', 'Tracking', '→', 'GIS Map', '→', 'Analytics'].map(
                (item, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={viewportOptions}
                    transition={{ delay: i * 0.08 }}
                    className={`shrink-0 text-xs font-mono ${
                      item === '→'
                        ? 'text-orange-500/50'
                        : 'text-zinc-400 bg-zinc-800 border border-zinc-700 px-2 py-1 rounded'
                    }`}
                  >
                    {item}
                  </motion.span>
                ),
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Tech stack */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-4">Built With</h3>
          <div className="flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <SkillBadge key={tag} label={tag} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
