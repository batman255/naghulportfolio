import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowLeft, ArrowUpRight, CheckCircle2, Layers, Cpu, Eye, Code } from 'lucide-react';
import { Project } from '../types';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onCursorChange: (variant: 'default' | 'button' | 'project', text?: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onCursorChange,
}) => {
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedGalleryImage) {
          setSelectedGalleryImage(null);
        } else {
          onClose();
        }
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, selectedGalleryImage]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/90 backdrop-blur-2xl p-0 md:p-6 lg:p-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl min-h-screen md:min-h-0 bg-[#0d0d0d] border border-[#262626] md:rounded-2xl overflow-hidden shadow-2xl flex flex-col my-auto"
        >
          {/* Top Sticky Bar */}
          <div className="sticky top-0 z-30 bg-[#0d0d0d]/90 backdrop-blur-xl border-b border-[#222] px-6 py-4 flex items-center justify-between">
            <button
              onClick={onClose}
              onMouseEnter={() => onCursorChange('button')}
              onMouseLeave={() => onCursorChange('default')}
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#a3a3a3] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#818cf8]" />
              <span>Back to Work</span>
            </button>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#181818] border border-[#333] text-[10px] font-mono tracking-widest text-[#a3a3a3] uppercase">
                {project.badge}
              </span>
              <button
                onClick={onClose}
                onMouseEnter={() => onCursorChange('button')}
                onMouseLeave={() => onCursorChange('default')}
                className="w-8 h-8 rounded-full bg-[#1c1c1c] border border-[#333] flex items-center justify-center text-white hover:bg-[#2c2c2c] transition-colors"
                aria-label="Close Case Study"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 md:p-12 overflow-y-auto space-y-12">
            {/* Header / Hero */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs font-mono text-[#818cf8] tracking-widest uppercase">
                <span>PROJECT {project.number}</span>
                <span>//</span>
                <span>{project.category}</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
                {project.title}
              </h1>
              <p className="text-lg md:text-xl text-[#c4c7c7] font-medium max-w-3xl">
                {project.subtitle} — {project.tagline}
              </p>
            </div>

            {/* Hero Image Showcase */}
            <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-[#222] bg-[#141414]">
              <img
                src={project.heroImage}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4">
                <span className="px-3 py-1 rounded bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-mono tracking-widest text-white/80 uppercase">
                  {project.badge}
                </span>
              </div>
            </div>

            {/* Overview & Objective Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#1f1f1f]">
              <div className="space-y-3">
                <h3 className="text-xs font-mono tracking-widest text-[#818cf8] uppercase flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5" />
                  Project Overview
                </h3>
                <p className="text-sm md:text-base text-[#a3a3a3] leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-mono tracking-widest text-[#818cf8] uppercase flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5" />
                  Core Objective
                </h3>
                <p className="text-sm md:text-base text-[#a3a3a3] leading-relaxed">
                  {project.objective}
                </p>
              </div>
            </div>

            {/* Design Direction & UX Approach */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8 bg-[#121212] border border-[#222] rounded-xl">
              <div className="space-y-2">
                <h4 className="text-sm font-semibold tracking-wider text-white uppercase flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#818cf8]" />
                  Design Direction
                </h4>
                <p className="text-xs md:text-sm text-[#8e9192] leading-relaxed">
                  {project.designDirection}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-semibold tracking-wider text-white uppercase flex items-center gap-2">
                  <Code className="w-4 h-4 text-[#818cf8]" />
                  UX Approach
                </h4>
                <p className="text-xs md:text-sm text-[#8e9192] leading-relaxed">
                  {project.uxApproach}
                </p>
              </div>
            </div>

            {/* Key Technical Features */}
            <div className="space-y-4">
              <h3 className="text-sm font-mono tracking-widest text-[#818cf8] uppercase">
                Key Architecture & Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.keyFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#141414] border border-[#222] rounded-lg flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#6366f1] shrink-0 mt-0.5" />
                    <span className="text-xs md:text-sm text-[#c7c6c6] leading-snug">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="space-y-3">
              <h3 className="text-sm font-mono tracking-widest text-[#818cf8] uppercase">
                Technologies Utilized
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-md bg-[#181818] border border-[#2e2e2e] text-xs font-mono text-white font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Gallery */}
            {project.galleryImages && project.galleryImages.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-mono tracking-widest text-[#818cf8] uppercase">
                    Visual Exploration Gallery
                  </h3>
                  <span className="text-xs font-mono text-[#666]">Click to view full size</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.galleryImages.map((img, i) => (
                    <div
                      key={i}
                      onClick={() => setSelectedGalleryImage(img)}
                      className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-[#222] bg-[#181818] cursor-pointer hover:border-[#6366f1]/60 transition-colors"
                    >
                      <img
                        src={img}
                        alt={`${project.title} Gallery visual ${i + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Final Experience Outcome */}
            <div className="p-6 bg-gradient-to-r from-[#141414] to-[#1a1a24] border border-[#2a2a35] rounded-xl space-y-2">
              <h4 className="text-xs font-mono tracking-widest text-[#818cf8] uppercase">
                Final Experience Outcome
              </h4>
              <p className="text-sm md:text-base text-[#e5e2e1] leading-relaxed">
                {project.finalExperience}
              </p>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-[#222] flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={onClose}
                onMouseEnter={() => onCursorChange('button')}
                onMouseLeave={() => onCursorChange('default')}
                className="px-6 py-3 bg-[#181818] hover:bg-[#252525] text-white border border-[#333] rounded text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                Back to Work
              </button>

              <a
                href="#contact"
                onClick={() => onClose()}
                onMouseEnter={() => onCursorChange('button')}
                onMouseLeave={() => onCursorChange('default')}
                className="px-6 py-3 bg-[#4f46e5] hover:bg-[#6366f1] text-white rounded text-xs font-semibold tracking-wider uppercase transition-colors flex items-center gap-2"
              >
                Discuss a Similar Project →
              </a>
            </div>
          </div>
        </motion.div>

        {/* Fullsize Gallery Lightbox Modal */}
        {selectedGalleryImage && (
          <div
            onClick={() => setSelectedGalleryImage(null)}
            className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
          >
            <img
              src={selectedGalleryImage}
              alt="Enlarged gallery view"
              className="max-w-full max-h-[90vh] object-contain rounded-lg border border-white/20"
            />
          </div>
        )}
      </div>
    </AnimatePresence>
  );
};
