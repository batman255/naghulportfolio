import React from 'react';
import { ArrowUp, Code2, Github, Linkedin, MessageSquare, Twitter } from 'lucide-react';
import { DEVELOPER_INFO } from '../data/portfolioData';

interface FooterProps {
  onCursorChange: (variant: 'default' | 'button' | 'project', text?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onCursorChange }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'WORK', href: '#work' },
    { name: 'SERVICES', href: '#services' },
    { name: 'ABOUT', href: '#about' },
    { name: 'PROCESS', href: '#process' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <footer className="bg-[#050505] border-t border-[#1a1a1a] text-white relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#1c1c1c]">
          {/* Left Column: Brand & Tagline */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded bg-[#181818] border border-[#2e2e2e] flex items-center justify-center text-[#6366f1]">
                <Code2 className="w-4 h-4" />
              </span>
              <span className="text-xl font-bold tracking-tight uppercase">
                {DEVELOPER_INFO.name}
              </span>
            </div>

            <p className="text-xs font-mono text-[#818cf8] uppercase tracking-wider">
              {DEVELOPER_INFO.role}
            </p>

            <p className="text-sm text-[#8e9192] max-w-sm font-normal leading-relaxed pt-2">
              “Building digital experiences that stand out.”
            </p>
          </div>

          {/* Center Column: Navigation */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono tracking-widest text-[#666] uppercase block">
              NAVIGATION
            </span>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onMouseEnter={() => onCursorChange('button')}
                    onMouseLeave={() => onCursorChange('default')}
                    className="text-xs font-mono tracking-wider text-[#a3a3a3] hover:text-white transition-colors uppercase block py-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Social Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono tracking-widest text-[#666] uppercase block">
              SOCIAL & CODE
            </span>
            <ul className="space-y-2">
              <li>
                <a
                  href={DEVELOPER_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => onCursorChange('button')}
                  onMouseLeave={() => onCursorChange('default')}
                  className="text-xs font-mono tracking-wider text-[#a3a3a3] hover:text-white transition-colors uppercase flex items-center gap-2 py-1"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={DEVELOPER_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => onCursorChange('button')}
                  onMouseLeave={() => onCursorChange('default')}
                  className="text-xs font-mono tracking-wider text-[#a3a3a3] hover:text-white transition-colors uppercase flex items-center gap-2 py-1"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={DEVELOPER_INFO.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => onCursorChange('button')}
                  onMouseLeave={() => onCursorChange('default')}
                  className="text-xs font-mono tracking-wider text-[#a3a3a3] hover:text-white transition-colors uppercase flex items-center gap-2 py-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#666]">
          <div>
            © {new Date().getFullYear()} {DEVELOPER_INFO.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[11px] text-[#555]">
              CRAFTED WITH REACT & THREE.JS
            </span>
            <button
              onClick={scrollToTop}
              onMouseEnter={() => onCursorChange('button')}
              onMouseLeave={() => onCursorChange('default')}
              className="flex items-center gap-1.5 text-white hover:text-[#818cf8] transition-colors uppercase tracking-wider"
            >
              <span>Back to top</span>
              <ArrowUp pot-="true" className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
