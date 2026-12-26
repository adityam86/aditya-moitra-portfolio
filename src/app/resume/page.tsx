'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import {
  PERSONAL_INFO,
  EXPERIENCES,
  PROJECTS,
  EDUCATION,
  TRAINING,
  SOFT_SKILLS,
  SPOKEN_LANGUAGES,
} from '@/data/portfolioData';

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

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#080809] text-[#111111] py-8 px-4 print:bg-white print:p-0">
      {/* Screen Toolbar (Hidden when printing) */}
      <div className="max-w-[210mm] mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden font-mono text-xs">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface hover:bg-surface-elevated text-bone border border-bone/15 uppercase tracking-wider transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-red-primary" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-surface hover:bg-surface-elevated text-bone border border-bone/15 uppercase tracking-wider transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-red-primary" />
            <span>Print / Save PDF</span>
          </button>
          <a
            href={PERSONAL_INFO.resumePath}
            download="Aditya_Moitra_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-primary hover:bg-red-accent text-white font-bold uppercase tracking-wider transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CV PDF</span>
          </a>
        </div>
      </div>

      {/* Printable Classic Reference-Style A4 Sheet */}
      <article
        className="max-w-[210mm] mx-auto bg-white text-[#111111] px-8 py-9 sm:px-[13mm] sm:py-[11mm] shadow-2xl print:shadow-none print:max-w-none print:px-0 print:py-0"
        style={{ fontFamily: '"Liberation Sans", Helvetica, Arial, sans-serif' }}
      >
        {/* Header */}
        <header className="mb-3">
          <h1 className="text-[28px] sm:text-[30px] font-bold tracking-[0.02em] leading-none text-black uppercase">
            {PERSONAL_INFO.name}
          </h1>
          <p className="text-[12px] font-bold tracking-[0.03em] text-[#222222] uppercase mt-1">
            WEB DEVELOPER | IT EXECUTIVE | DIGITAL MARKETING
          </p>
          <p className="text-[11px] text-[#222222] mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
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
          <h2 className="text-[12px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
            Professional Summary
          </h2>
          <p className="text-[11px] leading-[1.38] text-[#1a1a1a]">
            BCA graduate targeting Web Developer and IT Executive roles, with practical experience in
            full-stack web development, website maintenance, IT operations, technical support, and
            digital marketing. Currently working at TripMozy, maintaining the company website,
            designing promotional creatives, and supporting Meta Ads campaigns. Previously served as
            IT Head (Executive) at Hotel Atithi, managing day-to-day IT operations and
            troubleshooting. Shipped 7 live web deployments (including an Android closed-testing app
            on Google Play) across Next.js, React, TypeScript, Tailwind CSS, Node.js, Express.js,
            Prisma ORM, MongoDB, PostgreSQL, and MySQL.
          </p>
        </section>

        {/* Work Experience */}
        <section className="mt-3">
          <h2 className="text-[12px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
            Work Experience
          </h2>
          <div className="space-y-2">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[11.5px] font-bold text-black">{exp.role}</span>
                  <span className="text-[10.5px] italic text-[#222222] whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <div className="text-[11px] italic text-[#2b2b2b] mb-0.5">{exp.company}</div>
                <ul className="list-disc pl-4 space-y-0.5 text-[10.8px] leading-[1.33] text-[#1a1a1a]">
                  {exp.responsibilities.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects & Technology Breakdown */}
        <section className="mt-3">
          <h2 className="text-[12px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
            Projects &amp; Technology Breakdown
          </h2>
          <div className="space-y-2.5">
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[11.2px] text-black">
                    <span className="font-bold">
                      {proj.number}. {formatProjectTitle(proj.title)}
                    </span>{' '}
                    <span className="text-[10px] italic text-[#444444]">
                      &mdash; {proj.category}
                    </span>
                  </div>
                  {(proj.liveUrl || proj.playStoreUrl || proj.githubUrl) && (
                    <div className="text-[10.2px] text-[#222222] whitespace-nowrap flex flex-wrap items-center gap-1.5 shrink-0">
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
                <p className="text-[10.5px] leading-[1.32] text-[#1a1a1a] mt-0.5">
                  {proj.description}
                </p>
                {proj.techDetails && proj.techDetails.length > 0 && (
                  <ul className="mt-1 pl-2.5 border-l border-[#cccccc] space-y-0.5 text-[10px] leading-[1.3] text-[#222222]">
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
        <section className="mt-3.5 break-inside-avoid">
          <h2 className="text-[12px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
            Education
          </h2>
          <div className="space-y-1 text-[10.9px]">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-wrap items-baseline justify-between gap-2 text-[#111111]"
              >
                <div>
                  <span className="font-bold text-black">{edu.degree}</span> &ndash; {edu.institution}
                </div>
                <span className="text-[10.5px] italic text-[#222222] whitespace-nowrap">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Training & Experience */}
        <section className="mt-3 break-inside-avoid">
          <h2 className="text-[12px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
            Training &amp; Experience
          </h2>
          <div className="space-y-1.5">
            {TRAINING.map((tr) => (
              <div key={tr.id}>
                <div className="text-[10.9px] text-black">
                  <span className="font-bold">{tr.title}</span> &ndash; {tr.organization}{' '}
                  <span className="italic text-[#222222]">({tr.period})</span>
                </div>
                <p className="text-[10.5px] leading-[1.32] text-[#1a1a1a]">
                  {tr.topics.join('; ')}.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-3 break-inside-avoid">
          <h2 className="text-[12px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
            Technical Skills
          </h2>
          <table className="w-full border-collapse text-[10.6px] leading-[1.32]">
            <tbody>
              {SKILL_ROWS.map((row) => (
                <tr key={row.label}>
                  <td className="w-40 sm:w-44 py-0.5 pr-3 font-bold text-black align-top whitespace-nowrap">
                    {row.label}
                  </td>
                  <td className="py-0.5 text-[#1a1a1a] align-top">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Soft Skills & Languages */}
        <section className="mt-3 break-inside-avoid">
          <h2 className="text-[12px] font-bold tracking-[0.03em] uppercase text-black border-b border-[#111111] pb-0.5 mb-1.5">
            Soft Skills &amp; Languages
          </h2>
          <p className="text-[10.8px] leading-[1.4] text-[#1a1a1a]">
            <span className="font-bold text-black">Soft Skills:</span> {SOFT_SKILLS.join(', ')}
          </p>
          <p className="text-[10.8px] leading-[1.4] text-[#1a1a1a]">
            <span className="font-bold text-black">Languages:</span>{' '}
            {SPOKEN_LANGUAGES.map((l) => `${l.language} (${l.level})`).join(', ')}
          </p>
        </section>
      </article>
    </div>
  );
}
