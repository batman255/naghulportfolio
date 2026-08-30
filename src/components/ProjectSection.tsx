import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Layers, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { CaseStudyModal } from './CaseStudyModal';

interface ProjectSectionProps {
  onCursorChange: (variant: 'default' | 'button' | 'project', text?: string) => void;
}

export const ProjectSection: React.FC<ProjectSectionProps> = ({ onCursorChange }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="py-24 md:py-36 bg-[#0a0a0a] border-t border-[#1a1a1a] relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6366f1]" />
              <span className="text-xs font-mono tracking-widest text-[#818cf8] uppercase">
                PORTFOLIO ARCHIVE
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
              SELECTED WORK
            </h2>
            <p className="text-base md:text-lg text-[#a3a3a3] font-normal leading-relaxed">
              “Exploring ideas through design, development and interactive digital experiences.”
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full bg-[#141414] border border-[#2a2a2a] text-[11px] font-mono text-[#c4c7c7] uppercase">
              5 CONCEPTS • REAL CODE
            </span>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Project 1 (Full width or large feature) */}
          <div className="md:col-span-2">
            <ProjectCard
              project={PROJECTS[0]}
              index={0}
              onSelectProject={setSelectedProject}
              onCursorChange={onCursorChange}
            />
          </div>

          {/* Projects 2 & 3 */}
          <div className="md:col-span-1">
            <ProjectCard
              project={PROJECTS[1]}
              index={1}
              onSelectProject={setSelectedProject}
              onCursorChange={onCursorChange}
            />
          </div>
          <div className="md:col-span-1 md:mt-12">
            <ProjectCard
              project={PROJECTS[2]}
              index={2}
              onSelectProject={setSelectedProject}
              onCursorChange={onCursorChange}
            />
          </div>

          {/* Projects 4 & 5 */}
          <div className="md:col-span-1">
            <ProjectCard
              project={PROJECTS[3]}
              index={3}
              onSelectProject={setSelectedProject}
              onCursorChange={onCursorChange}
            />
          </div>
          <div className="md:col-span-1 md:mt-12">
            <ProjectCard
              project={PROJECTS[4]}
              index={4}
              onSelectProject={setSelectedProject}
              onCursorChange={onCursorChange}
            />
          </div>
        </div>

        {/* Note on Authenticity */}
        <div className="mt-16 p-6 rounded-xl bg-[#111111] border border-[#222] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-[#818cf8] shrink-0" />
            <p className="text-xs md:text-sm text-[#8e9192]">
              All showcase works represent <strong>Self-Initiated Concept</strong> applications engineered to demonstrate 3D WebGL, interactive state management, and modern UI/UX design.
            </p>
          </div>
          <a
            href="#contact"
            className="text-xs font-semibold uppercase tracking-wider text-white hover:text-[#818cf8] transition-colors whitespace-nowrap flex items-center gap-1"
          >
            Request Custom Prototype <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onCursorChange={onCursorChange}
      />
    </section>
  );
};
