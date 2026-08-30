import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Terminal, BookOpen, Compass, CheckCircle2, ArrowUpRight, Camera, Upload, Link as LinkIcon, RefreshCw, X, Image as ImageIcon } from 'lucide-react';
import { DEVELOPER_INFO, PRINCIPLES } from '../data/portfolioData';

interface AboutSectionProps {
  onCursorChange: (variant: 'default' | 'button' | 'project', text?: string) => void;
}

const PORTRAIT_PRESETS = [
  {
    id: 'official-developer',
    label: 'Official Portrait',
    url: DEVELOPER_INFO.portraitUrl,
    tag: 'Founder & Developer'
  },
  {
    id: 'studio-pro',
    label: 'Studio Editorial',
    url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop',
    tag: 'Minimal Monochrome'
  },
  {
    id: 'tech-visionary',
    label: 'Creative Technologist',
    url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000&auto=format&fit=crop',
    tag: 'Modern Contrast'
  },
  {
    id: 'urban-modern',
    label: 'Urban Modern',
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop',
    tag: 'Ambient Dark'
  },
  {
    id: 'creator-vibe',
    label: 'Digital Creator',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop',
    tag: 'Cinematic Flare'
  }
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onCursorChange }) => {
  // Load initial portrait from localStorage or default to DEVELOPER_INFO.portraitUrl
  const [portraitImage, setPortraitImage] = useState<string>(() => {
    const saved = localStorage.getItem('developer_portrait_url');
    // If saved was the old placeholder unplash url, prioritize the new official photo
    if (!saved || saved.includes('photo-1507003211169') || saved.includes('photo-1506794778202')) {
      return DEVELOPER_INFO.portraitUrl;
    }
    return saved;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const savePortrait = (newUrl: string) => {
    setPortraitImage(newUrl);
    try {
      localStorage.setItem('developer_portrait_url', newUrl);
    } catch (e) {
      // quota or private mode fallback
    }
    showToast('Portrait image updated successfully');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, WebP, etc.)');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setUploadError('Image size should be under 10MB');
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      if (typeof e.target?.result === 'string') {
        savePortrait(e.target.result);
        setIsModalOpen(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    savePortrait(urlInput.trim());
    setUrlInput('');
    setIsModalOpen(false);
  };

  const growthPillars = [
    { text: "Continuously learning & adopting modern frameworks", icon: BookOpen },
    { text: "Building practical, production-ready concepts", icon: Terminal },
    { text: "Pioneering interactive 3D WebGL interfaces", icon: Compass },
    { text: "Exploring AI-assisted development workflows", icon: Sparkles },
    { text: "Committed to clean design and code craftsmanship", icon: CheckCircle2 },
  ];

  return (
    <section id="about" className="py-24 md:py-36 bg-[#080808] border-t border-[#1a1a1a] relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6366f1]" />
              <span className="text-xs font-mono tracking-widest text-[#818cf8] uppercase">
                BACKGROUND & MINDSET
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
              ABOUT ME
            </h2>
          </div>

          {/* Quick Change Image Action */}
          <button
            onClick={() => setIsModalOpen(true)}
            onMouseEnter={() => onCursorChange('button')}
            onMouseLeave={() => onCursorChange('default')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#161616] hover:bg-[#222] border border-[#2a2a2a] hover:border-[#6366f1]/50 text-xs font-mono text-[#c4c7c7] transition-colors"
          >
            <Camera className="w-3.5 h-3.5 text-[#818cf8]" />
            <span>CHANGE PROFILE IMAGE</span>
          </button>
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#262626] bg-[#121212] shadow-2xl group">
              <div className="aspect-[4/5] w-full overflow-hidden relative bg-[#181818]">
                {/* Developer Portrait Image with dark cinematic grading */}
                <img
                  src={portraitImage}
                  alt={DEVELOPER_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale-[10%] contrast-[1.05] brightness-[0.98] transition-transform duration-700 group-hover:scale-105"
                />
                {/* Subtle dark vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/25 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-[#4f46e5]/10 mix-blend-color pointer-events-none" />

                {/* Floating "Change Image" badge over portrait */}
                <button
                  onClick={() => setIsModalOpen(true)}
                  onMouseEnter={() => onCursorChange('button')}
                  onMouseLeave={() => onCursorChange('default')}
                  className="absolute top-4 right-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/75 hover:bg-black/95 backdrop-blur-md border border-white/20 text-[11px] font-mono text-white transition-all shadow-lg active:scale-95"
                >
                  <Camera className="w-3.5 h-3.5 text-[#818cf8]" />
                  <span>Change Photo</span>
                </button>
              </div>

              {/* Bottom Card Overlay */}
              <div className="p-6 bg-[#121212] border-t border-[#222]">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight uppercase">
                      {DEVELOPER_INFO.name}
                    </h3>
                    <p className="text-xs font-mono text-[#818cf8] uppercase tracking-wider mt-0.5">
                      {DEVELOPER_INFO.role}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#1c1c1c] border border-[#2a2a2a] text-[10px] font-mono text-emerald-400">
                    ONLINE
                  </span>
                </div>
              </div>
            </div>

            {/* Aesthetic badge */}
            <div className="mt-4 p-4 rounded-xl bg-[#111] border border-[#222] text-xs font-mono text-[#777] flex items-center justify-between">
              <span>FOCUS: INTERACTIVE WEB & 3D</span>
              <span className="text-[#a3a3a3]">2024 / 2025</span>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Pillars */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="text-xl sm:text-2xl md:text-3xl text-white font-medium leading-snug">
                “{DEVELOPER_INFO.bio}”
              </p>
              <p className="text-base text-[#a3a3a3] leading-relaxed">
                I focus on building practical experience through high-fidelity, self-initiated concept applications that challenge standard design conventions. Rather than relying on generic templates, I craft bespoke digital products centered on performance, typography, and interactive depth.
              </p>
            </div>

            {/* Growth & Technical Pillars */}
            <div className="space-y-3 pt-4 border-t border-[#1e1e1e]">
              <span className="text-xs font-mono tracking-widest text-[#818cf8] uppercase block">
                Areas of Active Focus & Growth
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {growthPillars.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 bg-[#121212] border border-[#222] rounded-lg flex items-start gap-3 hover:border-[#383838] transition-colors"
                    >
                      <Icon className="w-4 h-4 text-[#6366f1] shrink-0 mt-0.5" />
                      <span className="text-xs text-[#c7c6c6] leading-relaxed">
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick CTA */}
            <div className="pt-4 flex items-center gap-4">
              <a
                href="#contact"
                onMouseEnter={() => onCursorChange('button')}
                onMouseLeave={() => onCursorChange('default')}
                className="px-6 py-3 bg-white text-[#080808] hover:bg-[#e2e8f0] font-semibold text-xs tracking-widest uppercase rounded transition-colors inline-flex items-center gap-2"
              >
                Let's Build Together <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* WHY WORK WITH ME (4 Principles - No Fake Numbers) */}
        <div className="mt-28 pt-20 border-t border-[#1e1e1e]">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6366f1]" />
              <span className="text-xs font-mono tracking-widest text-[#818cf8] uppercase">
                CORE PHILOSOPHY
              </span>
            </div>
            <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
              WHY WORK WITH ME
            </h3>
            <p className="text-sm md:text-base text-[#a3a3a3] mt-2 max-w-xl">
              Principles guiding every project, commit, and interface design decision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="p-6 bg-[#101010] border border-[#222] hover:border-[#6366f1]/50 rounded-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <span className="text-xs font-mono text-[#555] group-hover:text-[#818cf8] transition-colors block mb-4">
                    {principle.number}
                  </span>
                  <h4 className="text-lg font-bold text-white uppercase tracking-tight mb-3">
                    {principle.title}
                  </h4>
                  <p className="text-xs md:text-sm text-[#8e9192] leading-relaxed">
                    {principle.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#1c1c1c] flex items-center justify-between">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#333] group-hover:bg-[#818cf8] transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Image Customizer Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl bg-[#121212] border border-[#2e2e2e] rounded-2xl p-6 md:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#222]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-[#818cf8]">
                    <Camera className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-tight">
                      Update Profile Portrait
                    </h3>
                    <p className="text-xs font-mono text-[#888]">
                      Upload your own photo or pick a curated style preset
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#181818] border border-[#2a2a2a] flex items-center justify-center text-white/80 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 1. Drag-and-Drop & File Upload */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono tracking-widest text-[#a3a3a3] uppercase block">
                  OPTION 1: UPLOAD FROM DEVICE
                </span>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors flex flex-col items-center justify-center gap-2.5 ${
                    isDragging
                      ? 'border-[#6366f1] bg-[#4f46e5]/10'
                      : 'border-[#2e2e2e] hover:border-[#4f46e5]/60 bg-[#161616]/70'
                  }`}
                >
                  <Upload className="w-6 h-6 text-[#818cf8]" />
                  <p className="text-xs md:text-sm text-[#e0e7ff] font-medium">
                    Drag and drop your photo here, or <span className="text-[#818cf8] underline">browse files</span>
                  </p>
                  <p className="text-[11px] font-mono text-[#666]">
                    Supports PNG, JPG, WebP (Max 10MB)
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        handleFileUpload(e.target.files[0]);
                      }
                    }}
                  />
                </div>
                {uploadError && (
                  <p className="text-xs text-red-400 font-mono mt-1">{uploadError}</p>
                )}
              </div>

              {/* 2. Custom Image URL Input */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono tracking-widest text-[#a3a3a3] uppercase block">
                  OPTION 2: PASTE IMAGE URL
                </span>
                <form onSubmit={handleUrlSubmit} className="flex gap-2">
                  <div className="relative flex-1">
                    <LinkIcon className="w-4 h-4 text-[#666] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="url"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full bg-[#181818] border border-[#2a2a2a] rounded-lg pl-9 pr-4 py-2.5 text-xs text-white placeholder-[#555] focus:outline-none focus:border-[#6366f1]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#4f46e5] hover:bg-[#6366f1] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap"
                  >
                    Apply URL
                  </button>
                </form>
              </div>

              {/* 3. Preset Styles Selector */}
              <div className="space-y-3 pt-2">
                <span className="text-[11px] font-mono tracking-widest text-[#a3a3a3] uppercase block">
                  OPTION 3: CHOOSE CURATED PRESET
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {PORTRAIT_PRESETS.map((preset) => {
                    const isSelected = portraitImage === preset.url;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          savePortrait(preset.url);
                          setIsModalOpen(false);
                        }}
                        className={`group relative p-2 rounded-xl bg-[#181818] border text-left transition-all overflow-hidden ${
                          isSelected
                            ? 'border-[#6366f1] ring-1 ring-[#6366f1]'
                            : 'border-[#2a2a2a] hover:border-[#444]'
                        }`}
                      >
                        <div className="aspect-[4/3] rounded-lg overflow-hidden mb-2 relative bg-[#111]">
                          <img
                            src={preset.url}
                            alt={preset.label}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          {isSelected && (
                            <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#6366f1] text-white flex items-center justify-center text-[10px]">
                              ✓
                            </div>
                          )}
                        </div>
                        <div className="text-xs font-semibold text-white tracking-tight truncate">
                          {preset.label}
                        </div>
                        <div className="text-[10px] font-mono text-[#818cf8] truncate">
                          {preset.tag}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-[#222]">
                <button
                  type="button"
                  onClick={() => {
                    savePortrait(PORTRAIT_PRESETS[0].url);
                    setIsModalOpen(false);
                  }}
                  className="flex items-center gap-1.5 text-xs font-mono text-[#777] hover:text-white transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset to Default</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2 rounded-lg bg-[#202020] hover:bg-[#2a2a2a] text-white text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating notification toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 px-4 py-3 bg-[#181818] border border-[#6366f1] text-white text-xs font-mono rounded-lg shadow-2xl flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
