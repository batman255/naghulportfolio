import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Code2 } from 'lucide-react';
import { DEVELOPER_INFO } from '../data/portfolioData';

interface NavbarProps {
  onCursorChange: (variant: 'default' | 'button' | 'project', text?: string) => void;
  onNavigateToContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCursorChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'WORK', href: '#work' },
    { name: 'SERVICES', href: '#services' },
    { name: 'ABOUT', href: '#about' },
    { name: 'PROCESS', href: '#process' },
    { name: 'CONTACT', href: '#contact' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080808]/80 backdrop-blur-xl border-b border-[#242424]/60 py-4 shadow-2xl shadow-black/40'
            : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo & Name */}
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="group flex items-center gap-3 font-semibold text-lg md:text-xl tracking-tight text-white focus:outline-none focus:ring-1 focus:ring-[#4f46e5] rounded"
              onMouseEnter={() => onCursorChange('button')}
              onMouseLeave={() => onCursorChange('default')}
            >
              <span className="w-8 h-8 rounded bg-[#181818] border border-[#2e2e2e] flex items-center justify-center text-[#6366f1] group-hover:border-[#6366f1]/60 transition-colors">
                <Code2 className="w-4 h-4" />
              </span>
              <span className="tracking-wider uppercase font-bold text-sm md:text-base">
                {DEVELOPER_INFO.name}
              </span>
            </a>

            {/* Availability status badge */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414]/90 border border-[#282828] text-[11px] font-medium text-[#a3a3a3]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="tracking-widest uppercase text-[10px] text-[#c4c7c7]">
                {DEVELOPER_INFO.status}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="text-xs font-semibold tracking-widest text-[#a3a3a3] hover:text-white transition-colors duration-200 uppercase relative group py-1"
                  onMouseEnter={() => onCursorChange('button')}
                  onMouseLeave={() => onCursorChange('default')}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#6366f1] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Direct CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#1a1a1a] hover:bg-[#4f46e5] border border-[#333] hover:border-[#6366f1] rounded transition-all duration-300 flex items-center gap-1.5"
              onMouseEnter={() => onCursorChange('button')}
              onMouseLeave={() => onCursorChange('default')}
            >
              Let's Talk
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded bg-[#161616] border border-[#2a2a2a] flex items-center justify-center text-white focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#080808]/98 backdrop-blur-2xl md:hidden flex flex-col justify-between px-8 pt-28 pb-12"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full bg-[#161616] border border-[#2a2a2a] w-fit">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] tracking-wider text-[#a3a3a3] uppercase">
                  {DEVELOPER_INFO.status}
                </span>
              </div>

              <div className="flex flex-col gap-5">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08, duration: 0.3 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="text-3xl font-bold tracking-tight text-white hover:text-[#6366f1] transition-colors uppercase flex items-center justify-between py-2 border-b border-[#1c1c1c]"
                  >
                    <span>{link.name}</span>
                    <span className="text-xs font-mono text-[#555]">0{idx + 1}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-[#1c1c1c] flex flex-col gap-4">
              <div className="flex justify-between items-center text-xs text-[#888]">
                <span>{DEVELOPER_INFO.role}</span>
                <span className="font-mono">{DEVELOPER_INFO.email}</span>
              </div>
              <button
                onClick={() => handleLinkClick('#contact')}
                className="w-full py-4 bg-[#4f46e5] text-white font-semibold text-sm tracking-wider uppercase rounded text-center flex items-center justify-center gap-2"
              >
                START A PROJECT →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
