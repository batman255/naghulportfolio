import React from 'react';
import { motion } from 'motion/react';
import { Compass, Palette, Code2, CheckCircle2, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';

interface ProcessSectionProps {
  onCursorChange: (variant: 'default' | 'button' | 'project', text?: string) => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onCursorChange }) => {
  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Compass className="w-5 h-5 text-[#818cf8]" />;
      case 1:
        return <Palette className="w-5 h-5 text-[#818cf8]" />;
      case 2:
        return <Code2 className="w-5 h-5 text-[#818cf8]" />;
      case 3:
        return <CheckCircle2 className="w-5 h-5 text-[#818cf8]" />;
      default:
        return <Compass className="w-5 h-5 text-[#818cf8]" />;
    }
  };

  return (
    <section id="process" className="py-24 md:py-36 bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6366f1]" />
              <span className="text-xs font-mono tracking-widest text-[#818cf8] uppercase">
                METHODOLOGY & WORKFLOW
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
              HOW I WORK
            </h2>
            <p className="text-base md:text-lg text-[#a3a3a3] font-normal leading-relaxed">
              A structured 4-phase development framework ensuring predictable delivery, high visual fidelity, and clean code.
            </p>
          </div>

          <div className="text-xs font-mono text-[#777] uppercase tracking-wider">
            STEP-BY-STEP PROGRESSION
          </div>
        </div>

        {/* 4 Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => onCursorChange('button')}
              onMouseLeave={() => onCursorChange('default')}
              className="p-8 bg-[#121212] border border-[#222] hover:border-[#6366f1]/50 rounded-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Step number badge */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-[#2e2e2e] flex items-center justify-center group-hover:border-[#818cf8] transition-colors">
                    {getStepIcon(idx)}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#555] group-hover:text-[#818cf8] transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-2">
                  {step.title}
                </h3>
                <p className="text-xs font-mono text-[#818cf8] uppercase tracking-wider mb-4">
                  {step.tagline}
                </p>

                <p className="text-xs md:text-sm text-[#8e9192] leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              {/* Deliverable tags */}
              <div className="pt-4 border-t border-[#1c1c1c] space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-[#555] uppercase block">
                  Outputs
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {step.deliverables.map((d, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-[#181818] border border-[#282828] text-[10px] font-mono text-[#a3a3a3]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              {/* Subtle top-edge gradient */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#4f46e5] to-[#818cf8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
