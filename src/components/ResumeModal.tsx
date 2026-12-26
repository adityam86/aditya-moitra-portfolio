'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, FileText, Eye, ExternalLink } from 'lucide-react';
import {
  PERSONAL_INFO,
  EXPERIENCES,
  PROJECTS,
  EDUCATION,
  TRAINING,
  SOFT_SKILLS,
  SPOKEN_LANGUAGES,
} from '@/data/portfolioData';
import { useSound } from '@/components/SoundSystem';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SKILL_ROWS = [
  {
    label: 'Languages',
    value: 'TypeScript, JavaScript, HTML5, CSS3, Python (Basic), Java (Basic)',
  },
  {
    label: 'Frontend & Mobile',
    value: 'React, Next.js, Vite, Tailwind CSS, Redux Toolkit, React Router, React Hook Form, Framer Motion, Recharts, PWA, Android (Google Play Testing)',
  },
  {
    label: 'Backend & Security',
    value: 'Node.js, Express.js, REST APIs, Socket.IO, JWT / jose Auth, bcryptjs, Helmet, Zod, Joi, Yup, Nodemailer',
  },
  {
    label: 'Databases & ORM',
    value: 'PostgreSQL (Neon), MySQL (mysql2), MongoDB, Mongoose, Prisma ORM',
  },
  {
    label: 'Cloud, Tools & Testing',
    value: 'Git, GitHub, VS Code, Vercel, Docker (Basic), AWS S3, Cloudinary, Vercel Blob, Razorpay, Leaflet, PDFKit, qrcode, sharp, Vitest',
  },
  {
    label: 'Marketing & Office',
    value: 'Meta Ads, Promotional Poster Design, Social Media Creatives, Microsoft Excel, Antigravity (Basic)',
  },
];

function formatProjectTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bNgo\b/, 'NGO')
    .replace(/\bChatbox\b/, 'ChatBox')
    .replace(/\bTripmozy\b/, 'TripMozy');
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
          className="relative z-10 w-full max-w-4xl bg-surface-alt border border-bone/20 shadow-2xl my-4 max-h-[92vh] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          {/* Top Toolbar */}
          <div className="p-4 sm:p-5 border-b border-bone/10 bg-surface flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 bg-red-primary text-bone font-mono text-xs font-bold">
                CV // 2026
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-normal text-bone uppercase tracking-wide">
                ADITYA MOITRA — CURRICULUM VITAE
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <div className="flex border border-bone/15 bg-background">
                <button
                  onClick={() => {
                    playClick();
                    setViewMode('interactive');
                  }}
                  className={`px-3 py-1.5 flex items-center gap-1.5 uppercase transition-colors ${
                    viewMode === 'interactive'
                      ? 'bg-red-primary text-white font-bold'
                      : 'text-stone hover:text-bone'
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
                      : 'text-stone hover:text-bone'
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
                className="px-3 py-1.5 bg-surface-elevated hover:bg-background border border-bone/15 text-bone/85 hover:text-bone inline-flex items-center gap-1.5 uppercase"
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
                className="px-3.5 py-1.5 bg-red-primary hover:bg-red-accent text-white font-bold inline-flex items-center gap-1.5 uppercase"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </a>

              <button
                onClick={() => {
                  playClick();
                  onClose();
                }}
                className="p-1.5 bg-surface-elevated hover:bg-red-primary text-stone hover:text-white border border-bone/15 transition-colors"
                aria-label="Close resume preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-background/80">
            {viewMode === 'pdf' ? (
              <div className="space-y-4">
                <div className="w-full h-[65vh] border border-bone/15 bg-surface">
                  <iframe
                    src={`${PERSONAL_INFO.resumePath}#view=FitH`}
                    title="Aditya Moitra Resume PDF"
                    className="w-full h-full"
                  />
                </div>
                <p className="text-xs font-mono text-stone text-center">
                  Mobile browser PDF preview unavailable?{' '}
                  <a
                    href={PERSONAL_INFO.resumePath}
                    download="Aditya_Moitra_Resume.pdf"
                    className="text-red-primary underline"
                  >
                    Download Aditya_Moitra_Resume.pdf
                  </a>{' '}
                  or switch to <button onClick={() => setViewMode('interactive')} className="text-bone underline">Full CV</button>.
                </p>
              </div>
            ) : (
              <div
                className="max-w-[210mm] mx-auto bg-white text-[#111111] px-6 py-7 sm:px-10 sm:py-9 shadow-xl"
                style={{ fontFamily: '"Liberation Sans", Helvetica, Arial, sans-serif' }}
              >
                {/* Header */}
                <header className="mb-3">
                  <h4 className="text-[26px] sm:text-[28px] font-bold tracking-[0.02em] leading-none text-black uppercase">
                    {PERSONAL_INFO.name}
                  </h4>
                  <p className="text-[11.5px] font-bold tracking-[0.03em] text-[#222222] uppercase mt-1">
                    WEB DEVELOPER | IT EXECUTIVE | DIGITAL MARKETING
                  </p>
                  <p className="text-[10.8px] text-[#222222] mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span>{PERSONAL_INFO.location}</span>
                    <span className="text-[#666666]">|</span>
                    <a
                      href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                      className="underline decoration-[#999999] underline-offset-2 hover:text-black"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                    <span className="text-[#666666]">|</span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="underline decoration-[#999999] underline-offset-2 hover:text-black"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                    <span className="text-[#666666]">|</span>
                    <a
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#999999] underline-offset-2 hover:text-black"
                    >
                      LinkedIn
                    </a>
                    <span className="text-[#666666]">|</span>
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#999999] underline-offset-2 hover:text-black"
                    >
                      GitHub
                    </a>
                    <span className="text-[#666666]">|</span>
                    <a
                      href="https://aditya-moitra-portfolio.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#999999] underline-offset-2 hover:text-black"
                    >
                      Portfolio
                    </a>
                  </p>
                </header>

                {/* Professional Summary */}
                <section className="mt-3">
                  <h5 className="text-[11.5px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
                    Professional Summary
                  </h5>
                  <p className="text-[10.8px] leading-[1.36] text-[#1a1a1a]">
                    BCA graduate targeting Web Developer and IT Executive roles, with practical
                    experience in full-stack web development, website maintenance, IT operations,
                    technical support, and digital marketing. Currently working at TripMozy,
                    maintaining the company website, designing promotional creatives, and supporting
                    Meta Ads campaigns. Previously served as IT Head (Executive) at Hotel Atithi,
                    managing day-to-day IT operations and troubleshooting. Shipped 7 live web
                    deployments (including an Android closed-testing app on Google Play) across
                    Next.js, React, TypeScript, Tailwind CSS, Node.js, Express.js, Prisma ORM,
                    MongoDB, PostgreSQL, and MySQL.
                  </p>
                </section>

                {/* Work Experience */}
                <section className="mt-3">
                  <h5 className="text-[11.5px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
                    Work Experience
                  </h5>
                  <div className="space-y-2">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-[11px] font-bold text-black">{exp.role}</span>
                          <span className="text-[10.2px] italic text-[#222222] whitespace-nowrap">
                            {exp.period}
                          </span>
                        </div>
                        <div className="text-[10.5px] italic text-[#2b2b2b] mb-0.5">{exp.company}</div>
                        <ul className="list-disc pl-4 space-y-0.5 text-[10.5px] leading-[1.32] text-[#1a1a1a]">
                          {exp.responsibilities.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Projects */}
                <section className="mt-3">
                  <h5 className="text-[11.5px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
                    Projects &amp; Technology Breakdown
                  </h5>
                  <div className="space-y-2.5">
                    {PROJECTS.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="text-[10.8px] text-black">
                            <span className="font-bold">
                              {proj.number}. {formatProjectTitle(proj.title)}
                            </span>{' '}
                            <span className="text-[9.8px] italic text-[#444444]">
                              &mdash; {proj.category}
                            </span>
                          </div>
                          {(proj.liveUrl || proj.playStoreUrl || proj.githubUrl) && (
                            <div className="text-[10px] text-[#222222] whitespace-nowrap flex flex-wrap items-center gap-1.5 shrink-0">
                              {proj.liveUrl && (
                                <a
                                  href={proj.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline decoration-[#999999] underline-offset-2 hover:text-black"
                                >
                                  {proj.playStoreUrl ? 'Live Web App' : 'Live Website'}
                                </a>
                              )}
                              {proj.liveUrl && proj.playStoreUrl && (
                                <span className="text-[#666666]">|</span>
                              )}
                              {proj.playStoreUrl && (
                                <a
                                  href={proj.playStoreUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline decoration-[#999999] underline-offset-2 hover:text-black"
                                >
                                  Android (Testing)
                                </a>
                              )}
                              {(proj.liveUrl || proj.playStoreUrl) && proj.githubUrl && (
                                <span className="text-[#666666]">|</span>
                              )}
                              {proj.githubUrl && (
                                <a
                                  href={proj.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline decoration-[#999999] underline-offset-2 hover:text-black"
                                >
                                  GitHub
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                        <p className="text-[10.2px] leading-[1.3] text-[#1a1a1a] mt-0.5">{proj.description}</p>
                        {proj.techDetails && proj.techDetails.length > 0 && (
                          <ul className="mt-1 pl-2.5 border-l border-[#cccccc] space-y-0.5 text-[9.7px] leading-[1.28] text-[#222222]">
                            {proj.techDetails.map((detail) => (
                              <li key={detail.name}>
                                <span className="font-bold text-black">{detail.name}:</span>{' '}
                                {detail.purpose}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Education */}
                <section className="mt-3">
                  <h5 className="text-[11.5px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
                    Education
                  </h5>
                  <div className="space-y-1 text-[10.5px]">
                    {EDUCATION.map((edu) => (
                      <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2 text-[#111111]">
                        <div>
                          <span className="font-bold text-black">{edu.degree}</span> &ndash; {edu.institution}
                        </div>
                        <span className="text-[10.2px] italic text-[#222222] whitespace-nowrap">{edu.period}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Training & Experience */}
                <section className="mt-3">
                  <h5 className="text-[11.5px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
                    Training &amp; Experience
                  </h5>
                  <div className="space-y-1.5">
                    {TRAINING.map((tr) => (
                      <div key={tr.id}>
                        <div className="text-[10.5px] text-black">
                          <span className="font-bold">{tr.title}</span> &ndash; {tr.organization}{' '}
                          <span className="italic text-[#222222]">({tr.period})</span>
                        </div>
                        <p className="text-[10.2px] leading-[1.3] text-[#1a1a1a]">
                          {tr.topics.join('; ')}.
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Technical Skills */}
                <section className="mt-3">
                  <h5 className="text-[11.5px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
                    Technical Skills
                  </h5>
                  <table className="w-full border-collapse text-[10.2px] leading-[1.3]">
                    <tbody>
                      {SKILL_ROWS.map((row) => (
                        <tr key={row.label}>
                          <td className="w-40 py-0.5 pr-3 font-bold text-black align-top whitespace-nowrap">
                            {row.label}
                          </td>
                          <td className="py-0.5 text-[#1a1a1a] align-top">{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>

                {/* Soft Skills & Languages */}
                <section className="mt-3">
                  <h5 className="text-[11.5px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
                    Soft Skills &amp; Languages
                  </h5>
                  <p className="text-[10.4px] leading-[1.38] text-[#1a1a1a]">
                    <span className="font-bold text-black">Soft Skills:</span> {SOFT_SKILLS.join(', ')}
                  </p>
                  <p className="text-[10.4px] leading-[1.38] text-[#1a1a1a]">
                    <span className="font-bold text-black">Languages:</span>{' '}
                    {SPOKEN_LANGUAGES.map((l) => `${l.language} (${l.level})`).join(', ')}
                  </p>
                </section>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
