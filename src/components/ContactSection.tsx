import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MessageSquare, Send, CheckCircle2, ArrowUpRight, Github, Linkedin, Copy, ExternalLink, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DEVELOPER_INFO } from '../data/portfolioData';

interface ContactSectionProps {
  onCursorChange: (variant: 'default' | 'button' | 'project', text?: string) => void;
  onNavigateToWork: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onCursorChange,
  onNavigateToWork,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Web Design & Development',
    budget: '$1,000 - $3,000',
    message: '',
  });

  const [sendMethod, setSendMethod] = useState<'whatsapp' | 'email'>('whatsapp');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateWhatsAppUrl = (data: typeof formData) => {
    const rawText = `👋 Hello Naghul (Vc Studio),

🚀 *NEW PROJECT INQUIRY*
━━━━━━━━━━━━━━━━━━━━
👤 *Name:* ${data.name}
✉️ *Email:* ${data.email}
📌 *Project Type:* ${data.projectType}
💰 *Estimated Budget:* ${data.budget}

💬 *Project Details:*
"${data.message}"
━━━━━━━━━━━━━━━━━━━━
Sent via Portfolio Inquiry Form`;

    const encodedText = encodeURIComponent(rawText);
    return `https://wa.me/919342354428?text=${encodedText}`;
  };

  const generateEmailUrl = (data: typeof formData) => {
    const subject = encodeURIComponent(`Project Inquiry: ${data.projectType} - ${data.name}`);
    const body = encodeURIComponent(
      `Hello Naghul,\n\nName: ${data.name}\nEmail: ${data.email}\nProject Type: ${data.projectType}\nEstimated Budget: ${data.budget}\n\nProject Details:\n${data.message}`
    );
    return `mailto:${DEVELOPER_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    const waUrl = generateWhatsAppUrl(formData);
    const emailUrl = generateEmailUrl(formData);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.8 },
          colors: ['#4f46e5', '#818cf8', '#22c55e', '#ffffff'],
        });
      } catch (err) {
        // Fallback
      }

      // Automatically dispatch to WhatsApp or Email
      if (sendMethod === 'whatsapp') {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = emailUrl;
      }
    }, 450);
  };

  const copyInquiryToClipboard = () => {
    const text = `Project Inquiry from ${formData.name} (${formData.email}) - ${formData.projectType}:\n${formData.message}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-24 md:py-36 bg-[#080808] border-t border-[#1a1a1a] relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Powerful Final CTA */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6366f1]" />
                <span className="text-xs font-mono tracking-widest text-[#818cf8] uppercase">
                  INITIATE COLLABORATION
                </span>
              </div>

              <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white uppercase leading-[1.05]">
                HAVE AN IDEA?
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#818cf8] via-[#e2e8f0] to-white">
                  LET'S BUILD IT.
                </span>
              </h2>

              <p className="text-base sm:text-lg md:text-xl text-[#a3a3a3] max-w-xl font-normal leading-relaxed pt-2">
                “Have a business, product or digital idea in mind? Let's turn it into a modern digital experience.”
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact-form"
                onClick={() => {
                  const el = document.getElementById('contact-form');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                onMouseEnter={() => onCursorChange('button')}
                onMouseLeave={() => onCursorChange('default')}
                className="px-7 py-4 bg-[#4f46e5] hover:bg-[#6366f1] text-white font-semibold text-xs tracking-widest uppercase rounded transition-colors flex items-center gap-2 shadow-lg shadow-indigo-950/40"
              >
                <span>START A PROJECT</span>
                <span>→</span>
              </a>

              <button
                onClick={onNavigateToWork}
                onMouseEnter={() => onCursorChange('button')}
                onMouseLeave={() => onCursorChange('default')}
                className="px-7 py-4 bg-[#141414] hover:bg-[#1f1f1f] text-white border border-[#2e2e2e] hover:border-[#444] font-semibold text-xs tracking-widest uppercase rounded transition-colors flex items-center gap-2"
              >
                <span>VIEW MY WORK</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Direct Connect Options (No phone number) */}
            <div className="pt-8 border-t border-[#1e1e1e] space-y-4">
              <span className="text-xs font-mono tracking-widest text-[#777] uppercase block">
                DIRECT CONTACT CHANNELS
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Email */}
                <a
                  href={`mailto:${DEVELOPER_INFO.email}`}
                  onMouseEnter={() => onCursorChange('button')}
                  onMouseLeave={() => onCursorChange('default')}
                  className="p-4 rounded-xl bg-[#121212] border border-[#242424] hover:border-[#818cf8]/50 transition-colors flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-[#818cf8]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#666] uppercase block">Email</span>
                    <span className="text-xs font-medium text-white group-hover:text-[#818cf8] transition-colors truncate block">
                      {DEVELOPER_INFO.email}
                    </span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={DEVELOPER_INFO.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => onCursorChange('button')}
                  onMouseLeave={() => onCursorChange('default')}
                  className="p-4 rounded-xl bg-[#121212] border border-[#242424] hover:border-emerald-500/50 transition-colors flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-emerald-400">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#666] uppercase block">WhatsApp</span>
                    <span className="text-xs font-medium text-white group-hover:text-emerald-400 transition-colors">
                      +91 9342354428
                    </span>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={DEVELOPER_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => onCursorChange('button')}
                  onMouseLeave={() => onCursorChange('default')}
                  className="p-4 rounded-xl bg-[#121212] border border-[#242424] hover:border-[#818cf8]/50 transition-colors flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-white">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#666] uppercase block">GitHub</span>
                    <span className="text-xs font-medium text-white group-hover:text-[#818cf8] transition-colors">
                      @{DEVELOPER_INFO.githubUsername || 'batman255'}
                    </span>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href={DEVELOPER_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => onCursorChange('button')}
                  onMouseLeave={() => onCursorChange('default')}
                  className="p-4 rounded-xl bg-[#121212] border border-[#242424] hover:border-[#0077b5]/50 transition-colors flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-[#0077b5]">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#666] uppercase block">LinkedIn</span>
                    <span className="text-xs font-medium text-white group-hover:text-[#0077b5] transition-colors">
                      {DEVELOPER_INFO.linkedinDisplay || 'Vc Studio'}
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div id="contact-form" className="lg:col-span-6">
            <div className="p-8 md:p-10 bg-[#121212] border border-[#262626] rounded-2xl shadow-2xl relative">
              {isSubmitted ? (
                <div className="py-8 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/50">
                      AUTOMATED DISPATCH READY
                    </span>
                    <h3 className="text-2xl font-bold text-white uppercase tracking-tight">
                      Inquiry Formatted & Sent
                    </h3>
                    <p className="text-sm text-[#a3a3a3] max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-white">{formData.name}</strong>! We've prepared your inquiry to send directly to WhatsApp (+91 9342354428).
                    </p>
                  </div>

                  {/* Generated Payload Preview */}
                  <div className="p-4 rounded-xl bg-[#0c0c0c] border border-[#222] text-left text-xs font-mono text-[#a3a3a3] space-y-1.5 max-h-40 overflow-y-auto">
                    <div className="flex items-center justify-between text-[11px] text-[#6366f1] pb-1 border-b border-[#1e1e1e]">
                      <span>FORMATTED INQUIRY PAYLOAD</span>
                      <span>TO: +91 9342354428</span>
                    </div>
                    <p className="text-[#e2e8f0]"><span className="text-[#818cf8]">Name:</span> {formData.name}</p>
                    <p className="text-[#e2e8f0]"><span className="text-[#818cf8]">Email:</span> {formData.email}</p>
                    <p className="text-[#e2e8f0]"><span className="text-[#818cf8]">Project:</span> {formData.projectType} ({formData.budget})</p>
                    <p className="text-[#ccc] italic">"{formData.message}"</p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={generateWhatsAppUrl(formData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-[#22c55e] hover:bg-[#16a34a] text-black font-bold text-xs tracking-wider uppercase rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50"
                    >
                      <MessageSquare className="w-4 h-4 fill-black" />
                      <span>Open in WhatsApp</span>
                    </a>

                    <a
                      href={generateEmailUrl(formData)}
                      className="px-6 py-3 bg-[#1e1e1e] hover:bg-[#2a2a2a] text-white font-semibold text-xs tracking-wider uppercase rounded-lg transition-colors flex items-center justify-center gap-2 border border-[#333]"
                    >
                      <Mail className="w-4 h-4 text-[#818cf8]" />
                      <span>Send as Email</span>
                    </a>

                    <button
                      onClick={copyInquiryToClipboard}
                      className="px-4 py-3 bg-[#161616] hover:bg-[#222] text-[#aaa] hover:text-white font-mono text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-[#2a2a2a]"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copied ? 'Copied!' : 'Copy Text'}</span>
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', projectType: 'Web Design & Development', budget: '$1,000 - $3,000', message: '' });
                    }}
                    className="text-xs font-mono text-[#666] hover:text-white transition-colors underline pt-2 block mx-auto"
                  >
                    ← Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-[#222]">
                    <div>
                      <h3 className="text-lg font-bold text-white uppercase tracking-tight">
                        Project Inquiry
                      </h3>
                      <p className="text-xs font-mono text-[#777]">
                        Direct dispatch to WhatsApp (+91 9342354428) & Email
                      </p>
                    </div>

                    <a
                      href={DEVELOPER_INFO.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#22c55e]/15 border border-[#22c55e]/30 text-emerald-400 text-[11px] font-mono hover:bg-[#22c55e]/25 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
                      <span>Instant WhatsApp</span>
                    </a>
                  </div>

                  {/* Channel Preference Selector */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono tracking-widest text-[#a3a3a3] uppercase">
                      PREFER DISPATCH CHANNEL
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setSendMethod('whatsapp')}
                        className={`p-2.5 rounded-lg border text-xs font-mono flex items-center justify-center gap-2 transition-all ${
                          sendMethod === 'whatsapp'
                            ? 'bg-[#22c55e]/15 border-[#22c55e] text-[#4ade80]'
                            : 'bg-[#181818] border-[#2a2a2a] text-[#888] hover:text-white'
                        }`}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp (Automated)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSendMethod('email')}
                        className={`p-2.5 rounded-lg border text-xs font-mono flex items-center justify-center gap-2 transition-all ${
                          sendMethod === 'email'
                            ? 'bg-[#4f46e5]/15 border-[#6366f1] text-[#a5b4fc]'
                            : 'bg-[#181818] border-[#2a2a2a] text-[#888] hover:text-white'
                        }`}
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Email (Direct Mailto)</span>
                      </button>
                    </div>
                  </div>

                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono tracking-widest text-[#a3a3a3] uppercase">
                      YOUR NAME / COMPANY
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Morgan"
                      className="w-full bg-[#181818] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#6366f1] transition-colors"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono tracking-widest text-[#a3a3a3] uppercase">
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@example.com"
                      className="w-full bg-[#181818] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#6366f1] transition-colors"
                    />
                  </div>

                  {/* Project Type and Budget row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-mono tracking-widest text-[#a3a3a3] uppercase">
                        PROJECT TYPE
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full bg-[#181818] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#6366f1] transition-colors"
                      >
                        <option value="Web Design & Development">Web Design & Development</option>
                        <option value="Interactive 3D / WebGL Site">Interactive 3D / WebGL Site</option>
                        <option value="E-Commerce Experience">E-Commerce Experience</option>
                        <option value="UI/UX & Figma Prototype">UI/UX & Figma Prototype</option>
                        <option value="AI Integration & Web App">AI Integration & Web App</option>
                        <option value="Brand Identity & Digital">Brand Identity & Digital</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-mono tracking-widest text-[#a3a3a3] uppercase">
                        ESTIMATED BUDGET
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full bg-[#181818] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#6366f1] transition-colors"
                      >
                        <option value="< $1,000">&lt; $1,000 (Quick Launch)</option>
                        <option value="$1,000 - $3,000">$1,000 - $3,000 (Standard)</option>
                        <option value="$3,000 - $7,000">$3,000 - $7,000 (Comprehensive)</option>
                        <option value="$7,000+">$7,000+ (Custom Enterprise)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono tracking-widest text-[#a3a3a3] uppercase">
                      PROJECT BRIEF & GOALS
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your project vision, timeline, and key requirements..."
                      className="w-full bg-[#181818] border border-[#2a2a2a] rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#6366f1] transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    onMouseEnter={() => onCursorChange('button')}
                    onMouseLeave={() => onCursorChange('default')}
                    className={`w-full py-4 text-white font-semibold text-xs tracking-widest uppercase rounded-lg transition-all flex items-center justify-center gap-2 active:scale-[0.99] shadow-lg ${
                      sendMethod === 'whatsapp'
                        ? 'bg-[#22c55e] hover:bg-[#16a34a] text-black shadow-emerald-950/40'
                        : 'bg-[#4f46e5] hover:bg-[#6366f1] shadow-indigo-950/50'
                    }`}
                  >
                    {isSubmitting ? (
                      <span>FORMATTING INQUIRY...</span>
                    ) : sendMethod === 'whatsapp' ? (
                      <>
                        <span>DISPATCH DIRECTLY TO WHATSAPP (+91 9342354428)</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        <span>SEND INQUIRY TO EMAIL</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
