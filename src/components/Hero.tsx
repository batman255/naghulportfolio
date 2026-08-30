import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Sparkles, Terminal } from 'lucide-react';
import { DEVELOPER_INFO } from '../data/portfolioData';
import { HeroScene } from './HeroScene';

interface HeroProps {
  onCursorChange: (variant: 'default' | 'button' | 'project', text?: string) => void;
  onNavigateToWork: () => void;
  onNavigateToContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onCursorChange,
  onNavigateToWork,
  onNavigateToContact,
}) => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#080808]">
      {/* 3D WebGL Background Scene */}
      <HeroScene />

      {/* Subtle radial background vignette to preserve high typographic contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/60 pointer-events-none z-1" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_40%,rgba(79,70,229,0.08),rgba(0,0,0,0))] pointer-events-none z-1" />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col justify-center min-h-[calc(100vh-140px)]">
        <div className="max-w-5xl flex flex-col gap-6 md:gap-8">
          {/* Top Pill Badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414]/90 border border-[#2b2b2b] text-[11px] font-mono tracking-widest text-[#a3a3a3] uppercase backdrop-blur-md">
              <Terminal className="w-3 h-3 text-[#818cf8]" />
              {DEVELOPER_INFO.role.toUpperCase()}
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414]/90 border border-[#2b2b2b] text-[11px] font-mono tracking-widest text-[#c7c6c6] uppercase backdrop-blur-md">
              <Sparkles className="w-3 h-3 text-[#6366f1]" />
              WEB • UI/UX • 3D • AI
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-1 md:space-y-2"
          >
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[88px] font-extrabold tracking-tight text-white leading-[1.05] uppercase">
              I BUILD
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#e2e8f0] to-[#94a3b8]">
                DIGITAL EXPERIENCES
              </span>
              <br />
              <span className="relative inline-block">
                THAT STAND OUT.
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-[#4f46e5] to-[#818cf8] origin-left rounded-full"
                />
              </span>
            </h1>
          </motion.div>

          {/* Supporting Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg md:text-xl text-[#a3a3a3] max-w-2xl font-normal leading-relaxed"
          >
            {DEVELOPER_INFO.heroSubtext}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              onClick={onNavigateToWork}
              onMouseEnter={() => onCursorChange('button')}
              onMouseLeave={() => onCursorChange('default')}
              className="group relative px-7 py-4 bg-white text-[#080808] hover:bg-[#e2e8f0] font-semibold text-xs tracking-widest uppercase rounded transition-all duration-200 flex items-center gap-2 shadow-lg shadow-white/5 active:scale-95"
            >
              <span>VIEW MY WORK</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              onClick={onNavigateToContact}
              onMouseEnter={() => onCursorChange('button')}
              onMouseLeave={() => onCursorChange('default')}
              className="group px-7 py-4 bg-[#141414] hover:bg-[#1f1f1f] text-white border border-[#2e2e2e] hover:border-[#6366f1]/60 font-semibold text-xs tracking-widest uppercase rounded transition-all duration-200 flex items-center gap-2 active:scale-95"
            >
              <span>START A PROJECT</span>
              <span className="text-[#818cf8] transition-transform group-hover:translate-x-1">→</span>
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="absolute bottom-6 left-6 md:left-12 flex items-center gap-3 text-[#737373] text-[11px] font-mono tracking-widest uppercase"
        >
          <div className="w-6 h-10 rounded-full border border-[#2a2a2a] flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 rounded-full bg-[#818cf8]"
            />
          </div>
          <span className="hidden sm:inline">SCROLL TO EXPLORE</span>
        </motion.div>

        {/* Quick Tech Snapshot in Hero Corner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="hidden lg:flex flex-col items-end gap-1 absolute bottom-6 right-12 text-right"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#555]">
            CORE DISCIPLINES
          </span>
          <span className="text-xs font-mono text-[#a3a3a3]">
            REACT • THREE.JS • TYPESCRIPT • UI/UX
          </span>
        </motion.div>
      </div>
    </section>
  );
};
