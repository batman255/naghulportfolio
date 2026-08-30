import React, { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SignatureReveal } from './components/SignatureReveal';
import { ProjectSection } from './components/ProjectSection';
import { ServicesSection } from './components/ServicesSection';
import { TechnologiesSection } from './components/TechnologiesSection';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [cursorVariant, setCursorVariant] = useState<'default' | 'button' | 'project'>('default');
  const [cursorText, setCursorText] = useState<string>('');

  const handleCursorChange = (variant: 'default' | 'button' | 'project', text: string = '') => {
    setCursorVariant(variant);
    setCursorText(text);
  };

  const scrollToWork = () => {
    const el = document.getElementById('work');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#e5e2e1] flex flex-col selection:bg-[#4f46e5]/40 selection:text-white">
      {/* Custom Desktop Interactive Cursor */}
      <CustomCursor cursorVariant={cursorVariant} cursorText={cursorText} />

      {/* Fixed Navigation Bar */}
      <Navbar onCursorChange={handleCursorChange} />

      {/* Main Content Sections */}
      <main className="flex-1 w-full">
        {/* 1. Hero Section (~100vh with interactive Three.js 3D composition) */}
        <Hero
          onCursorChange={handleCursorChange}
          onNavigateToWork={scrollToWork}
          onNavigateToContact={scrollToContact}
        />

        {/* 2. Signature Cursor-Following Image Reveal */}
        <SignatureReveal onCursorChange={handleCursorChange} />

        {/* 3. Selected Work (5 Self-Initiated Concept projects & Case Studies) */}
        <ProjectSection onCursorChange={handleCursorChange} />

        {/* 4. Services (What I Can Build - 6 Interactive Rows) */}
        <ServicesSection onCursorChange={handleCursorChange} />

        {/* 5. Technologies I Work With */}
        <TechnologiesSection onCursorChange={handleCursorChange} />

        {/* 6. About Me & Why Work With Me (4 Principles) */}
        <AboutSection onCursorChange={handleCursorChange} />

        {/* 7. Process (How I Work - 4 Phases) */}
        <ProcessSection onCursorChange={handleCursorChange} />

        {/* 8. Contact Section (Have An Idea? Let's Build It.) */}
        <ContactSection
          onCursorChange={handleCursorChange}
          onNavigateToWork={scrollToWork}
        />
      </main>

      {/* 9. Footer */}
      <Footer onCursorChange={handleCursorChange} />
    </div>
  );
}
