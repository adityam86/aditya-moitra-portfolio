'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, FileText, Eye, ExternalLink, MapPin, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, PROJECTS, EDUCATION, TRAINING, EDITORIAL_SKILL_CATEGORIES } from '@/data/portfolioData';
import { useSound } from '@/components/SoundSystem';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState<'interactive' | 'pdf'>('interactive');
  const { playClick, playHover } = useSound();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 w-full max-w-4xl bg-[#0B0B0D] border border-white/20 shadow-2xl my-4 max-h-[92vh] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          {/* Top Toolbar */}
          <div className="p-4 sm:p-6 border-b border-white/10 bg-zinc-950 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 bg-red-primary text-white font-mono text-xs font-bold">
                CV // 2026
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-normal text-white uppercase tracking-wide">
                ADITYA MOITRA — CURRICULUM VITAE
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <div className="flex border border-white/15 bg-black">
                <button
                  onClick={() => {
                    playClick();
                    setViewMode('interactive');
                  }}
                  className={`px-3 py-1.5 flex items-center gap-1.5 uppercase transition-colors ${
                    viewMode === 'interactive'
                      ? 'bg-red-primary text-white font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Full CV</span>
                </button>
                <button
                  onClick={() => {
                    playClick();
                    setViewMode('pdf');
                  }}
                  className={`px-3 py-1.5 flex items-center gap-1.5 uppercase transition-colors ${
                    viewMode === 'pdf'
                      ? 'bg-red-primary text-white font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>PDF View</span>
                </button>
              </div>

              <a
                href="/resume"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playHover}
                onClick={playClick}
                className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-zinc-200 hover:text-white inline-flex items-center gap-1.5 uppercase"
                title="Open Dedicated Printable Resume Page"
              >
                <Printer className="w-3.5 h-3.5 text-red-primary" />
                <span className="hidden sm:inline">Print View</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Aditya_Moitra_Resume.pdf"
                onMouseEnter={playHover}
                onClick={playClick}
                className="px-3.5 py-1.5 bg-red-primary hover:bg-red-600 text-white font-bold inline-flex items-center gap-1.5 uppercase"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </a>

              <button
                onClick={() => {
                  playClick();
                  onClose();
                }}
                className="p-1.5 bg-zinc-900 hover:bg-red-primary text-zinc-400 hover:text-white border border-white/15 transition-colors"
                aria-label="Close resume preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-8">
            {viewMode === 'pdf' ? (
              <div className="space-y-4">
                <div className="w-full h-[65vh] border border-white/15 bg-zinc-950">
                  <iframe
                    src={`${PERSONAL_INFO.resumePath}#view=FitH`}
                    title="Aditya Moitra Resume PDF"
                    className="w-full h-full"
                  />
                </div>
                <p className="text-xs font-mono text-zinc-400 text-center">
                  Mobile browser PDF preview unavailable?{' '}
                  <a
                    href={PERSONAL_INFO.resumePath}
                    download="Aditya_Moitra_Resume.pdf"
                    className="text-red-primary underline"
                  >
                    Download Aditya_Moitra_Resume.pdf
                  </a>{' '}
                  or switch to <button onClick={() => setViewMode('interactive')} className="text-white underline">Full CV</button>.
                </p>
              </div>
            ) : (
              <div className="space-y-8 font-sans text-zinc-300">
                {/* Identity Header */}
                <div className="pb-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <h4 className="text-3xl sm:text-4xl font-display font-normal text-white uppercase tracking-wide">
                      ADITYA MOITRA
                    </h4>
                    <p className="text-xs font-mono text-red-primary uppercase tracking-widest mt-1">
                      {PERSONAL_INFO.headline}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs font-mono text-zinc-400">
                    <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-red-primary" /> {PERSONAL_INFO.location}</span>
                    <span className="inline-flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-red-primary" /> {PERSONAL_INFO.phone}</span>
                    <span className="inline-flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-red-primary" /> {PERSONAL_INFO.email}</span>
                  </div>
                </div>

                {/* Professional Summary */}
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-widest text-red-primary mb-2">// SUMMARY</h5>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {PERSONAL_INFO.about.lead} {PERSONAL_INFO.about.p1}
                  </p>
                </div>

                {/* Experience */}
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-widest text-red-primary mb-3">// WORK EXPERIENCE</h5>
                  <div className="space-y-4">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id} className="p-4 bg-zinc-950 border border-white/10">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div>
                            <span className="font-bold text-white uppercase">{exp.company}</span>
                            <span className="text-zinc-500 mx-2">&bull;</span>
                            <span className="text-xs font-mono text-red-primary">{exp.role}</span>
                          </div>
                          <span className="text-xs font-mono text-zinc-400">{exp.period}</span>
                        </div>
                        <ul className="space-y-1 text-xs text-zinc-400 list-disc list-inside">
                          {exp.responsibilities.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-widest text-red-primary mb-3">// PROJECTS ({PROJECTS.length})</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PROJECTS.map((proj) => (
                      <div key={proj.id} className="p-3.5 bg-zinc-950 border border-white/10 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-xs text-white uppercase">{proj.number}. {proj.title}</span>
                            {proj.liveUrl && (
                              <a
                                href={proj.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[10px] font-mono text-red-primary hover:underline shrink-0"
                              >
                                LIVE &rarr;
                              </a>
                            )}
                          </div>
                          <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2">{proj.description}</p>
                        </div>
                        <div className="text-[10px] font-mono text-zinc-500 mt-2">
                          {proj.technologies.slice(0, 4).join(' • ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education & Training */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-widest text-red-primary mb-3">// EDUCATION</h5>
                    <div className="space-y-2">
                      {EDUCATION.map((edu) => (
                        <div key={edu.id} className="p-3 bg-zinc-950 border border-white/10">
                          <div className="font-bold text-xs text-white">{edu.degree}</div>
                          <div className="text-[11px] text-zinc-400">{edu.institution} ({edu.period})</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-widest text-red-primary mb-3">// TRAINING</h5>
                    <div className="space-y-2">
                      {TRAINING.map((tr) => (
                        <div key={tr.id} className="p-3 bg-zinc-950 border border-white/10">
                          <div className="font-bold text-xs text-white">{tr.title}</div>
                          <div className="text-[11px] text-zinc-400">{tr.organization} ({tr.period})</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Core Stack */}
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-widest text-red-primary mb-2">// TECHNICAL &amp; CREATIVE SKILLS</h5>
                  <div className="space-y-2 text-xs">
                    {EDITORIAL_SKILL_CATEGORIES.map((cat) => (
                      <div key={cat.category} className="flex flex-wrap gap-x-2">
                        <span className="font-mono font-bold text-white">{cat.category}:</span>
                        <span className="text-zinc-400">{cat.skills.join(', ')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
