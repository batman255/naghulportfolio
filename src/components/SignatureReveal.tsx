import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Sparkles, Compass, Sliders, Layers } from 'lucide-react';

interface SignatureRevealProps {
  onCursorChange: (variant: 'default' | 'button' | 'project', text?: string) => void;
}

const CANVAS_THEMES = [
  {
    id: 'cyber-void',
    label: 'Cyberpunk Neon',
    base: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxhP-Ndl7IgHcVybEniMF9TLeEHsubwSsNCvDLSI3SISwitOOprwgBgegtp2WuEicjZbw5qM3HiHqd-zOjitJkTBZ6UtVQFQaqDAVXKZFhd1F2sEvMEHWetp6A-w7GSgrNPpbDadG2tIrlSUHklhOpDHRayd_8d3niKzO6URU7DmO4ZWhppuHRej5BscCiudcmsP9ba5-Rkj6U-3K6YgyFxZIi_9oHdx_qwCe6l0qflztcSTVqzbOd",
    reveal: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMJqt1U27KykSAy0YPnjVaKvy5EyF7GJwqOm2Pp4WZ8oBWsgG1QY-B5Hd9xaGpdK1MStrMDJUVn2Jm9ly_y9KeomI7AyM_ayoNxuSAImmmbypmJtuKfVfIHp9L_c57FLla--xGEgFhL3NDf31mqWIQ3lexoHqxNjDAuJzeWe-jZcTMj9CSLosIjZrz0izKj3MqA-xigXUouLqVRfrBAtnNJARqRrwV35DkFbspXw2Na3DzOzY_PWlA",
    title: 'CRAFTED EXPERIENCES'
  },
  {
    id: 'abstract-prism',
    label: 'Fluid Prismatic',
    base: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    reveal: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop",
    title: 'DYNAMIC GEOMETRY'
  },
  {
    id: 'monochrome-noir',
    label: 'Architectural Noir',
    base: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    reveal: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    title: 'ARCHITECTURAL FORM'
  }
];

export const SignatureReveal: React.FC<SignatureRevealProps> = ({ onCursorChange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [selectedThemeIndex, setSelectedThemeIndex] = useState(0);
  const [radius, setRadius] = useState(160);

  const activeTheme = CANVAS_THEMES[selectedThemeIndex];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current || e.touches.length === 0) return;
    const rect = containerRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = ((touch.clientX - rect.left) / rect.width) * 100;
    const y = ((touch.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1440px] mx-auto w-full">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#222] gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6366f1]" />
            <span className="text-[11px] font-mono tracking-widest text-[#888] uppercase">
              SIGNATURE INTERACTION
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white uppercase">
            Interactive Canvas
          </h2>
        </div>

        {/* Theme Selectors */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-mono text-[#777] uppercase flex items-center gap-1.5 mr-1">
            <Layers className="w-3 h-3 text-[#818cf8]" /> Style:
          </span>
          {CANVAS_THEMES.map((theme, idx) => (
            <button
              key={theme.id}
              onClick={() => setSelectedThemeIndex(idx)}
              onMouseEnter={() => onCursorChange('button')}
              onMouseLeave={() => onCursorChange('default')}
              className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                selectedThemeIndex === idx
                  ? 'bg-[#6366f1] text-white border border-[#818cf8]'
                  : 'bg-[#181818] text-[#888] hover:text-white border border-[#2e2e2e]'
              }`}
            >
              {theme.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Container */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseEnter={() => {
          setIsHovered(true);
          onCursorChange('button');
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          onCursorChange('default');
        }}
        className="relative w-full h-[55vh] min-h-[380px] md:h-[65vh] rounded-xl overflow-hidden border border-[#262626] bg-[#0d0d0d] shadow-2xl select-none group"
      >
        {/* Base Layer: Dark Monochromatic Texture */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-700 group-hover:scale-[1.01]"
          style={{ backgroundImage: `url(${activeTheme.base})` }}
          aria-label="Monochromatic tactile surface base"
        >
          {/* Subtle overlay */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
          
          {/* Watermark in base layer */}
          <div className="absolute bottom-8 left-8 z-10 pointer-events-none">
            <p className="text-xs font-mono tracking-widest text-[#666] uppercase">
              BASE LAYER // {activeTheme.label.toUpperCase()}
            </p>
            <h3 className="text-xl md:text-2xl font-bold text-white/40 tracking-tight uppercase">
              Depth & Precision
            </h3>
          </div>
        </div>

        {/* Top Layer: Vibrant Generative Layer Masked by Cursor */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-700 group-hover:scale-[1.01]"
          style={{
            backgroundImage: `url(${activeTheme.reveal})`,
            WebkitMaskImage: `radial-gradient(circle ${isHovered ? radius + 'px' : '140px'} at ${mousePos.x}% ${mousePos.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0) 100%)`,
            maskImage: `radial-gradient(circle ${isHovered ? radius + 'px' : '140px'} at ${mousePos.x}% ${mousePos.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0) 100%)`,
          }}
          aria-label="Generative visual reveal"
        >
          {/* Accent glow on revealed text */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-20">
            <span className="px-3 py-1 rounded-full bg-black/80 border border-white/20 text-[10px] font-mono tracking-widest text-indigo-200 uppercase backdrop-blur-md">
              GENERATIVE REVEAL
            </span>
            <p className="text-3xl md:text-5xl font-extrabold text-white tracking-tight uppercase mt-2 drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
              {activeTheme.title}
            </p>
          </div>
        </div>

        {/* Ambient Grid Overlay & Coordinates */}
        <div className="absolute top-6 right-6 z-20 flex items-center gap-3 bg-[#080808]/75 backdrop-blur-md px-3.5 py-2 rounded-lg border border-[#2a2a2a] text-[11px] font-mono text-[#a3a3a3] pointer-events-none">
          <Sparkles className="w-3.5 h-3.5 text-[#818cf8]" />
          <span>X: {Math.round(mousePos.x)}% // Y: {Math.round(mousePos.y)}%</span>
        </div>

        {/* Center Prompt Hint for when unhovered */}
        {!isHovered && (
          <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2 bg-[#080808]/80 backdrop-blur-md px-4 py-2 rounded-full border border-[#333] text-xs font-mono text-white/70 pointer-events-none animate-pulse">
            <Eye className="w-3.5 h-3.5 text-[#6366f1]" />
            <span>Hover to explore lens</span>
          </div>
        )}
      </div>
    </section>
  );
};
