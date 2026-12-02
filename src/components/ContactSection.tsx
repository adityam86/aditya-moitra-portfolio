'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { useSound } from '@/components/SoundSystem';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Download, 
  Send, 
  CheckCircle, 
  Copy, 
  ArrowUpRight 
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'prepared'>('idle');
  const { playClick, playHover } = useSound();

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    playClick();
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    playClick();
    setFormStatus('prepared');

    // Launch default email client with exact pre-filled inquiry
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.open(mailtoUrl, '_blank');
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36 bg-[#070707] text-white border-t border-white/10 overflow-hidden">
      {/* Background Subtle Accent Gradients */}
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-red-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 -left-48 w-96 h-96 bg-red-950/20 rounded-full blur-[150px] pointer-events-none" />

      {/* Large Watermark in background */}
      <div className="absolute left-4 bottom-8 font-display text-[15vw] font-black text-white/[0.015] select-none pointer-events-none uppercase tracking-tighter leading-none">
        CONNECT
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Marker */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 mb-14 text-xs font-mono uppercase tracking-widest text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-white font-bold">07</span>
            <span className="text-white font-bold tracking-wider">CONTACT // GET IN TOUCH</span>
          </div>
          <div>[ DIRECT CHANNELS ]</div>
        </div>

        {/* Dominant Editorial Call to Action Header */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-normal tracking-wide uppercase leading-[0.9] text-white">
                LET&apos;S WORK <br />
                <span className="text-red-primary">TOGETHER.</span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-zinc-400 font-sans text-base sm:text-lg leading-relaxed">
                Whether you have an upcoming project, open role in web development, or a creative digital marketing venture, I am ready to collaborate.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Column Info & Message Dispatch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Channels & Authentic Information */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Identity Card */}
            <div className="p-8 bg-[#0D0D10] border border-white/10 relative">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-red-600 flex items-center justify-center font-display font-black text-white text-2xl tracking-wider">
                  AM
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold uppercase text-white tracking-wide">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs font-mono text-red-500 uppercase">
                    Developer &bull; Creator &bull; Tech Enthusiast
                  </p>
                  <p className="text-xs font-mono text-zinc-400 flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              {/* Direct Action Channels */}
              <div className="space-y-3 pt-6 border-t border-white/10">
                {/* Email */}
                <div className="p-4 bg-black/60 border border-white/5 flex items-center justify-between group hover:border-red-600/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Direct Email</div>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-xs sm:text-sm font-mono text-white hover:text-red-500 transition-colors break-all"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                    className="p-2 text-zinc-400 hover:text-white transition-colors"
                    title="Copy Email"
                  >
                    {copiedEmail ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone */}
                <div className="p-4 bg-black/60 border border-white/5 flex items-center justify-between group hover:border-red-600/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Phone &bull; WhatsApp</div>
                      <a
                        href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                        className="text-xs sm:text-sm font-mono text-white hover:text-red-500 transition-colors"
                      >
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                    className="p-2 text-zinc-400 hover:text-white transition-colors"
                    title="Copy Phone"
                  >
                    {copiedPhone ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* LinkedIn */}
                <div className="p-4 bg-black/60 border border-white/5 flex items-center justify-between group hover:border-red-600/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">LinkedIn Profile</div>
                      <a
                        href={PERSONAL_INFO.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-sm font-mono text-white hover:text-red-500 transition-colors break-all"
                      >
                        linkedin.com/in/aditya-moitra
                      </a>
                    </div>
                  </div>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-zinc-400 hover:text-white transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4 text-red-500" />
                  </a>
                </div>
              </div>

              {/* Resume Download Banner */}
              <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-display font-bold uppercase tracking-wider text-white">
                    Verified Curriculum Vitae
                  </div>
                  <div className="text-[11px] font-mono text-zinc-500">
                    PDF Document &bull; 30.9 KB
                  </div>
                </div>
                <a
                  href={PERSONAL_INFO.resumePath}
                  download="Aditya_Moitra_Resume.pdf"
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-mono text-xs uppercase font-bold tracking-wider transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>DOWNLOAD</span>
                </a>
              </div>
            </div>

            {/* Availability status */}
            <div className="p-4 bg-[#0A0A0C] border border-white/10 flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-xs font-mono uppercase text-zinc-300">
                STATUS: AVAILABLE FOR NEW FULL-TIME &amp; CONTRACT OPPORTUNITIES
              </span>
            </div>

          </div>

          {/* Right Column: Editorial Contact Form (Honest mailto compilation) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 bg-[#0D0D10] border border-white/10">
              <div className="mb-6">
                <h3 className="text-2xl font-display font-bold uppercase tracking-wide text-white">
                  Send Direct Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                  Submitting directly compiles your message and opens your email application addressed to Aditya Moitra.
                </p>
              </div>

              {formStatus === 'prepared' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 bg-red-950/20 border border-red-600/40 text-center space-y-4"
                >
                  <div className="w-12 h-12 bg-red-600 flex items-center justify-center mx-auto text-white">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="text-2xl font-display font-bold uppercase text-white">Inquiry Prepared</h4>
                  <p className="text-sm text-zinc-300 max-w-md mx-auto">
                    Your inquiry has been compiled. If your email client did not automatically launch, click the button below to send or copy Aditya&apos;s email directly.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                        formData.subject || 'Direct Portfolio Inquiry'
                      )}&body=${encodeURIComponent(
                        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
                      )}`}
                      className="px-6 py-3 bg-red-600 hover:bg-red-500 text-xs font-mono text-white tracking-wider uppercase font-bold transition-colors"
                    >
                      Open Email Client
                    </a>
                    <button
                      onClick={() => setFormStatus('idle')}
                      className="px-6 py-3 border border-white/20 hover:border-white text-xs font-mono text-zinc-300 hover:text-white tracking-wider uppercase transition-colors"
                    >
                      Reset Form
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-zinc-400 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-black/60 border border-white/10 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-red-600 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-zinc-400 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-black/60 border border-white/10 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-red-600 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-zinc-400 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Opportunity / Collaboration / Project Inquiry"
                      className="w-full px-4 py-3 bg-black/60 border border-white/10 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-red-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-zinc-400 mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project, timeline, or open role..."
                      className="w-full px-4 py-3 bg-black/60 border border-white/10 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-red-600 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    onMouseEnter={playHover}
                    className="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>COMPILE &amp; DISPATCH INQUIRY</span>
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
