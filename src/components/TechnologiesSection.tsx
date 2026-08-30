import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Terminal, CheckCircle2, Code2, Layers } from 'lucide-react';
import { TECHNOLOGIES } from '../data/portfolioData';

interface TechnologiesSectionProps {
  onCursorChange: (variant: 'default' | 'button' | 'project', text?: string) => void;
}

export const TechnologiesSection: React.FC<TechnologiesSectionProps> = ({ onCursorChange }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Frontend', '3D & Creative', 'Backend & Tools', 'Design & APIs'];

  const filteredTechs = selectedCategory === 'All'
    ? TECHNOLOGIES
    : TECHNOLOGIES.filter((t) => t.category === selectedCategory);

  return (
    <section className="py-24 md:py-32 bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6366f1]" />
              <span className="text-xs font-mono tracking-widest text-[#818cf8] uppercase">
                DEVELOPER TOOLKIT
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
              TECHNOLOGIES I WORK WITH
            </h2>
            <p className="text-sm md:text-base text-[#a3a3a3] leading-relaxed">
              Curated modern stack utilized across active development and self-initiated technical experiments.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                onMouseEnter={() => onCursorChange('button')}
                onMouseLeave={() => onCursorChange('default')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-white text-[#080808] font-bold shadow-md'
                    : 'bg-[#141414] text-[#a3a3a3] border border-[#282828] hover:text-white hover:border-[#444]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {filteredTechs.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.03 }}
              onMouseEnter={() => onCursorChange('button')}
              onMouseLeave={() => onCursorChange('default')}
              className="group p-5 bg-[#121212] hover:bg-[#181818] border border-[#222] hover:border-[#6366f1]/50 rounded-xl transition-all duration-300 flex flex-col justify-between h-36 relative overflow-hidden"
            >
              {/* Subtle top indicator */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-wider text-[#666] uppercase group-hover:text-[#818cf8] transition-colors">
                  {tech.category}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#333] group-hover:bg-[#818cf8] transition-colors" />
              </div>

              <div>
                <h4 className="text-base md:text-lg font-bold text-white tracking-tight group-hover:text-[#e0e7ff] transition-colors">
                  {tech.name}
                </h4>
                <p className="text-xs text-[#737373] mt-1 line-clamp-2 leading-relaxed">
                  {tech.description}
                </p>
              </div>

              {/* Bottom line highlight */}
              <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#4f46e5] to-[#818cf8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
