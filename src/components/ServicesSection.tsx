import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, Boxes, ShoppingBag, Layout, Sparkles, Video, ArrowUpRight, Plus, Minus } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

interface ServicesSectionProps {
  onCursorChange: (variant: 'default' | 'button' | 'project', text?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onCursorChange }) => {
  const [activeService, setActiveService] = useState<number | null>(0);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#818cf8]" />;
      case 'Boxes':
        return <Boxes className="w-5 h-5 text-[#818cf8]" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-5 h-5 text-[#818cf8]" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-[#818cf8]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#818cf8]" />;
      case 'Video':
        return <Video className="w-5 h-5 text-[#818cf8]" />;
      default:
        return <Code2 className="w-5 h-5 text-[#818cf8]" />;
    }
  };

  return (
    <section id="services" className="py-24 md:py-36 bg-[#080808] border-t border-[#1a1a1a]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6366f1]" />
              <span className="text-xs font-mono tracking-widest text-[#818cf8] uppercase">
                CAPABILITIES & EXPERTISE
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
              WHAT I CAN BUILD
            </h2>
            <p className="text-base md:text-lg text-[#a3a3a3] font-normal leading-relaxed">
              Tailored digital solutions combining clean engineering, modern interface aesthetics, and interactive technologies.
            </p>
          </div>

          <div className="text-xs font-mono text-[#666] tracking-wider uppercase">
            06 CORE SERVICES AVAILABLE
          </div>
        </div>

        {/* Interactive Service Rows */}
        <div className="divide-y divide-[#222] border-y border-[#222]">
          {SERVICES.map((service, index) => {
            const isActive = activeService === index;

            return (
              <div
                key={service.number}
                onClick={() => setActiveService(isActive ? null : index)}
                onMouseEnter={() => onCursorChange('button')}
                onMouseLeave={() => onCursorChange('default')}
                className={`group py-8 md:py-10 transition-colors duration-300 cursor-pointer ${
                  isActive ? 'bg-[#101010]/80' : 'hover:bg-[#0d0d0d]'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-4 md:px-6">
                  {/* Left: Number & Title */}
                  <div className="flex items-start md:items-center gap-6 md:gap-12">
                    <span className="text-sm md:text-base font-mono text-[#555] group-hover:text-[#818cf8] transition-colors mt-1 md:mt-0">
                      {service.number}
                    </span>

                    <div className="flex items-center gap-4">
                      <div className="hidden sm:flex w-10 h-10 rounded-lg bg-[#181818] border border-[#2a2a2a] items-center justify-center group-hover:border-[#6366f1]/50 transition-colors">
                        {getServiceIcon(service.iconName)}
                      </div>
                      <h3 className="text-xl md:text-3xl font-bold tracking-tight text-white group-hover:text-[#e0e7ff] transition-colors uppercase">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  {/* Right: Toggle indicator */}
                  <div className="flex items-center justify-between md:justify-end gap-6 pl-12 md:pl-0">
                    <span className="text-xs font-mono text-[#777] hidden lg:inline">
                      {isActive ? 'CLICK TO COLLAPSE' : 'CLICK TO EXPAND'}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#181818] border border-[#2e2e2e] flex items-center justify-center text-white group-hover:border-[#818cf8] transition-colors">
                      {isActive ? <Minus className="w-4 h-4 text-[#818cf8]" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </div>
                </div>

                {/* Expandable Details Accordion */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 pb-2 px-4 md:px-6 pl-12 md:pl-28 grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-2 space-y-3">
                          <p className="text-sm md:text-base text-[#a3a3a3] leading-relaxed">
                            {service.description}
                          </p>
                          <div className="pt-2">
                            <a
                              href="#contact"
                              className="text-xs font-semibold uppercase tracking-wider text-[#818cf8] hover:text-white transition-colors inline-flex items-center gap-1.5"
                            >
                              Inquire About This Service <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <span className="text-[11px] font-mono tracking-widest text-[#777] uppercase block">
                            Key Deliverables
                          </span>
                          <ul className="space-y-1.5">
                            {service.deliverables.map((item, i) => (
                              <li
                                key={i}
                                className="text-xs md:text-sm text-[#c7c6c6] flex items-center gap-2"
                              >
                                <span className="w-1 h-1 rounded-full bg-[#6366f1]" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
