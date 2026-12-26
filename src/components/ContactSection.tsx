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
  Github,
  Download, 
  Send, 
  CheckCircle, 
  Copy, 
  ArrowUpRight,
  MessageCircle,
  Loader2,
  AlertCircle,
  FileText
} from 'lucide-react';

type FormStatus = 'idle' | 'submitting' | 'delivered' | 'fallback';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', website: '' });
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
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

  const getMailtoUrl = () =>
    `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name || 'Portfolio Visitor'}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

  const getWhatsAppUrl = () =>
    `${PERSONAL_INFO.whatsapp}?text=${encodeURIComponent(
      `Hi Aditya, I'm ${formData.name || 'reaching out from your portfolio'}. ${formData.subject ? `[${formData.subject}] ` : ''}${formData.message}`
    )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    playClick();
    setFormStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = (await response.json()) as {
        delivered?: boolean;
        message?: string;
      };

      if (response.ok && result.delivered) {
        setFormStatus('delivered');
        setStatusMessage('Your inquiry was sent directly to Aditya Moitra.');
        return;
      }

      // Honest fallback when RESEND_API_KEY is not configured or provider rejected
      setFormStatus('fallback');
      setStatusMessage(
        result.message || 'Direct server delivery is unavailable right now. Your email draft is ready below.'
      );
      window.open(getMailtoUrl(), '_blank');
    } catch {
      setFormStatus('fallback');
      setStatusMessage('Network interruption while reaching /api/contact. Opening direct email client instead.');
      window.open(getMailtoUrl(), '_blank');
    }
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36 bg-background text-bone border-t border-bone/10 overflow-hidden">
      {/* Background Subtle Accent Gradients */}
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-red-primary/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 -left-48 w-96 h-96 bg-red-900/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Large Watermark in background */}
      <div className="absolute left-4 bottom-8 font-display text-[15vw] font-black text-bone/[0.015] select-none pointer-events-none uppercase tracking-tighter leading-none">
        CONNECT
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Marker */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bone/10 pb-4 mb-14 text-xs font-mono uppercase tracking-widest text-stone">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-bone font-bold">07</span>
            <span className="text-bone font-bold tracking-wider">CONTACT // GET IN TOUCH</span>
          </div>
          <div className="text-champagne/80">[ DIRECT CHANNELS ]</div>
        </div>

        {/* Dominant Editorial Call to Action Header */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-normal tracking-wide uppercase leading-[0.9] text-bone">
                LET&apos;S WORK <br />
                <span className="font-serif italic text-red-primary font-normal lowercase tracking-normal">
                  together.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:pb-2 space-y-4">
              <p className="text-stone font-sans text-base sm:text-lg leading-relaxed">
                Whether you have an upcoming project, open role in web development, or a creative digital marketing venture, I am ready to collaborate.
              </p>
              <a
                href={PERSONAL_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="WHATSAPP"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 font-mono text-xs font-bold uppercase tracking-wider transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>QUICK CHAT ON WHATSAPP</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 2-Column Info & Message Dispatch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Channels & Authentic Information */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Identity Card */}
            <div className="p-6 sm:p-8 bg-surface border border-bone/10 relative">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-red-primary flex items-center justify-center font-display font-black text-bone text-2xl tracking-wider shrink-0">
                  AM
                </div>
                <div>
                  <h3 className="text-2xl font-display font-normal uppercase text-bone tracking-wide">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs font-mono text-red-primary uppercase">
                    Developer &bull; Creator &bull; Tech Enthusiast
                  </p>
                  <p className="text-xs font-mono text-stone flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-red-primary" />
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              {/* Direct Action Channels */}
              <div className="space-y-3 pt-6 border-t border-bone/10">
                {/* Email */}
                <div className="p-4 bg-background/80 border border-bone/5 flex items-center justify-between gap-2 group hover:border-red-primary/50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 bg-red-primary/10 border border-red-primary/20 flex items-center justify-center text-red-primary shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono text-stone uppercase tracking-wider">Direct Email</div>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        data-cursor="EMAIL"
                        className="text-xs sm:text-sm font-mono text-bone hover:text-red-primary transition-colors break-all"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                    data-cursor="COPY"
                    className="p-2 text-stone hover:text-bone transition-colors shrink-0"
                    title="Copy Email"
                    aria-label="Copy Email"
                  >
                    {copiedEmail ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone & WhatsApp */}
                <div className="p-4 bg-background/80 border border-bone/5 flex items-center justify-between gap-2 group hover:border-red-primary/50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 bg-red-primary/10 border border-red-primary/20 flex items-center justify-center text-red-primary shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono text-stone uppercase tracking-wider">Phone &bull; WhatsApp</div>
                      <a
                        href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                        data-cursor="CALL"
                        className="text-xs sm:text-sm font-mono text-bone hover:text-red-primary transition-colors"
                      >
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <a
                      href={PERSONAL_INFO.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="WHATSAPP"
                      className="px-2.5 py-1 bg-emerald-600/15 hover:bg-emerald-600 border border-emerald-500/30 text-[10px] font-mono font-bold text-emerald-300 hover:text-white uppercase transition-colors"
                      title="Open WhatsApp Chat"
                    >
                      WA
                    </a>
                    <button
                      onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                      data-cursor="COPY"
                      className="p-2 text-stone hover:text-bone transition-colors"
                      title="Copy Phone"
                      aria-label="Copy Phone"
                    >
                      {copiedPhone ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* GitHub */}
                <div className="p-4 bg-background/80 border border-bone/5 flex items-center justify-between gap-2 group hover:border-red-primary/50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 bg-red-primary/10 border border-red-primary/20 flex items-center justify-center text-red-primary shrink-0">
                      <Github className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono text-stone uppercase tracking-wider">GitHub Repositories</div>
                      <a
                        href={PERSONAL_INFO.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="GITHUB"
                        className="text-xs sm:text-sm font-mono text-bone hover:text-red-primary transition-colors break-all"
                      >
                        github.com/adityam86
                      </a>
                    </div>
                  </div>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="GITHUB"
                    className="p-2 text-stone hover:text-bone transition-colors shrink-0"
                    aria-label="Open GitHub Profile"
                  >
                    <ArrowUpRight className="w-4 h-4 text-red-primary" />
                  </a>
                </div>

                {/* LinkedIn */}
                <div className="p-4 bg-background/80 border border-bone/5 flex items-center justify-between gap-2 group hover:border-red-primary/50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 bg-red-primary/10 border border-red-primary/20 flex items-center justify-center text-red-primary shrink-0">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono text-stone uppercase tracking-wider">LinkedIn Profile</div>
                      <a
                        href={PERSONAL_INFO.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="LINKEDIN"
                        className="text-xs sm:text-sm font-mono text-bone hover:text-red-primary transition-colors break-all"
                      >
                        linkedin.com/in/aditya-moitra
                      </a>
                    </div>
                  </div>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="LINKEDIN"
                    className="p-2 text-stone hover:text-bone transition-colors shrink-0"
                    aria-label="Open LinkedIn Profile"
                  >
                    <ArrowUpRight className="w-4 h-4 text-red-primary" />
                  </a>
                </div>
              </div>

              {/* Resume Download Banner */}
              <div className="mt-6 pt-6 border-t border-bone/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-display font-bold uppercase tracking-wider text-bone">
                    Verified Curriculum Vitae
                  </div>
                  <div className="text-[11px] font-mono text-stone">
                    PDF Document &bull; 114.6 KB
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-cursor="CV"
                    onMouseEnter={playHover}
                    onClick={() => {
                      playClick();
                      window.dispatchEvent(new CustomEvent('portfolio:open-resume'));
                    }}
                    className="inline-flex items-center gap-2 px-3.5 py-2 bg-background hover:border-red-primary text-bone/85 hover:text-bone border border-bone/15 font-mono text-xs uppercase font-bold tracking-wider transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-red-primary" />
                    <span>PREVIEW</span>
                  </button>
                  <a
                    href={PERSONAL_INFO.resumePath}
                    download="Aditya_Moitra_Resume.pdf"
                    data-cursor="PDF"
                    onMouseEnter={playHover}
                    onClick={playClick}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-red-primary hover:bg-red-accent text-white font-mono text-xs uppercase font-bold tracking-wider transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>DOWNLOAD</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Availability status */}
            <div className="p-4 bg-surface border border-bone/10 flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shrink-0" />
              <span className="text-xs font-mono uppercase text-champagne">
                STATUS: AVAILABLE FOR NEW FULL-TIME &amp; CONTRACT OPPORTUNITIES
              </span>
            </div>

          </div>

          {/* Right Column: Contact Form with Server API + Honest Fallback */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 bg-surface border border-bone/10">
              <div className="mb-6">
                <h3 className="text-2xl font-display font-normal uppercase tracking-wide text-bone">
                  Send Direct Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-stone mt-1">
                  Messages submit via <code className="text-red-primary font-mono">/api/contact</code> when enabled, or prepare a pre-filled draft for email and WhatsApp.
                </p>
              </div>

              {formStatus === 'delivered' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 bg-emerald-950/25 border border-emerald-500/40 text-center space-y-4"
                >
                  <div className="w-12 h-12 bg-emerald-600 flex items-center justify-center mx-auto text-white">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="text-2xl font-display font-normal uppercase text-white">Message Delivered</h4>
                  <p className="text-sm text-zinc-300 max-w-md mx-auto">
                    {statusMessage}
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setFormData({ name: '', email: '', subject: '', message: '', website: '' });
                        setFormStatus('idle');
                      }}
                      className="px-6 py-3 border border-white/20 hover:border-white text-xs font-mono text-zinc-300 hover:text-white tracking-wider uppercase transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : formStatus === 'fallback' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 bg-red-primary/10 border border-red-primary/40 text-center space-y-4"
                >
                  <div className="w-12 h-12 bg-red-primary flex items-center justify-center mx-auto text-white">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <h4 className="text-2xl font-display font-normal uppercase text-white">Email Client Draft Prepared</h4>
                  <p className="text-sm text-zinc-300 max-w-md mx-auto">
                    {statusMessage}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={getMailtoUrl()}
                      data-cursor="EMAIL"
                      className="px-5 py-3 bg-red-primary hover:bg-red-accent text-xs font-mono text-white tracking-wider uppercase font-bold transition-colors"
                    >
                      Open Email Client
                    </a>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="WHATSAPP"
                      className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-xs font-mono text-white tracking-wider uppercase font-bold transition-colors inline-flex items-center gap-2"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      onClick={() => setFormStatus('idle')}
                      className="px-5 py-3 border border-white/20 hover:border-white text-xs font-mono text-zinc-300 hover:text-white tracking-wider uppercase transition-colors"
                    >
                      Edit Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Anti-spam honeypot field (invisible to human users) */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website-hp">Leave this field blank</label>
                    <input
                      id="contact-website-hp"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-stone mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-background/80 border border-bone/10 text-bone placeholder-stone/60 text-sm focus:outline-none focus:border-red-primary transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-stone mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-background/80 border border-bone/10 text-bone placeholder-stone/60 text-sm focus:outline-none focus:border-red-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-stone mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Opportunity / Collaboration / Project Inquiry"
                      className="w-full px-4 py-3 bg-background/80 border border-bone/10 text-bone placeholder-stone/60 text-sm focus:outline-none focus:border-red-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-stone mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project, timeline, or open role..."
                      className="w-full px-4 py-3 bg-background/80 border border-bone/10 text-bone placeholder-stone/60 text-sm focus:outline-none focus:border-red-primary transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    data-cursor="SEND"
                    onMouseEnter={playHover}
                    className="w-full py-4 bg-red-primary hover:bg-red-accent disabled:opacity-60 text-white font-mono font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {formStatus === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>SENDING INQUIRY...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>SEND INQUIRY</span>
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
