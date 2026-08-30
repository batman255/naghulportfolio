import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelectProject: (project: Project) => void;
  onCursorChange: (variant: 'default' | 'button' | 'project', text?: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onSelectProject,
  onCursorChange,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelectProject(project)}
      onMouseEnter={() => onCursorChange('project', 'VIEW CASE STUDY →')}
      onMouseLeave={() => onCursorChange('default')}
      className="group relative w-full bg-[#101010] border border-[#222] hover:border-[#383838] rounded-xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-[#4f46e5]/10 flex flex-col"
    >
      {/* Visual Presentation Frame */}
      <div className="relative w-full aspect-[16/10] md:aspect-[16/9] overflow-hidden bg-[#161616]">
        {/* Project Image with parallax-style hover scale */}
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
          style={{ backgroundImage: `url(${project.heroImage})` }}
          aria-label={project.title}
        />

        {/* Ambient Dark Gradient on Image */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-black/30 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-5 left-5 right-5 flex items-center justify-between pointer-events-none z-10">
          <span className="px-3 py-1 rounded-full bg-[#0a0a0a]/85 backdrop-blur-md border border-[#2a2a2a] text-[10px] font-mono tracking-widest text-[#a3a3a3] uppercase flex items-center gap-1.5 shadow-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#818cf8]" />
            {project.badge}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-xs font-mono font-medium text-white/80">
            {project.number}
          </span>
        </div>

        {/* Floating Quick Action Overlay on Desktop */}
        <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#080808] font-semibold text-xs tracking-wider uppercase shadow-xl">
          <span>Explore Study</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Project Metadata & Content */}
      <div className="p-6 md:p-8 flex flex-col justify-between flex-1 gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tracking-widest text-[#818cf8] uppercase">
              {project.category}
            </span>
            <span className="text-[#333]">•</span>
            <span className="text-xs text-[#777] font-medium">
              {project.subtitle}
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white group-hover:text-[#e0e7ff] transition-colors flex items-center justify-between">
            <span>{project.title}</span>
            <span className="text-sm font-normal text-[#555] group-hover:text-white transition-colors transform group-hover:translate-x-1 duration-300">
              →
            </span>
          </h3>

          <p className="text-sm md:text-base text-[#8e9192] leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Pills & CTA */}
        <div className="pt-4 border-t border-[#1e1e1e] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded bg-[#181818] border border-[#282828] text-[11px] font-mono text-[#a3a3a3]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-1 text-[11px] font-mono text-[#666]">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          <span className="text-xs font-semibold tracking-wider text-[#c9c6c5] group-hover:text-white uppercase flex items-center gap-1">
            VIEW PROJECT <ArrowUpRight className="w-3.5 h-3.5 text-[#818cf8]" />
          </span>
        </div>
      </div>
    </motion.article>
  );
};
