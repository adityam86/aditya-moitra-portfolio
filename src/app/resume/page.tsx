'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Printer, ExternalLink } from 'lucide-react';
import {
  PERSONAL_INFO,
  EXPERIENCES,
  PROJECTS,
  EDUCATION,
  TRAINING,
  EDITORIAL_SKILL_CATEGORIES,
  SOFT_SKILLS,
  SPOKEN_LANGUAGES,
} from '@/data/portfolioData';

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#070707] text-zinc-900 py-8 px-4 print:bg-white print:p-0">
      {/* Screen Toolbar (Hidden when printing) */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden font-mono text-xs">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/15 uppercase tracking-wider transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-red-primary" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white border border-white/15 uppercase tracking-wider transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-red-primary" />
            <span>Print / Save PDF</span>
          </button>
          <a
            href={PERSONAL_INFO.resumePath}
            download="Aditya_Moitra_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-primary hover:bg-red-600 text-white font-bold uppercase tracking-wider transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Original CV PDF</span>
          </a>
        </div>
      </div>

      {/* Printable Clean Sheet */}
      <article className="max-w-4xl mx-auto bg-white text-zinc-900 p-8 sm:p-12 shadow-2xl print:shadow-none print:p-6 border-t-4 border-[#E50914]">
        {/* Header */}
        <header className="pb-6 border-b-2 border-zinc-900 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl sm:text-5xl font-display font-normal uppercase tracking-wide text-zinc-950 leading-none">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#E50914] mt-2">
              WEB DEVELOPER &bull; TECHNICAL EXECUTIVE &bull; DIGITAL MARKETER
            </p>
          </div>
          <div className="text-xs font-mono text-zinc-700 space-y-0.5 sm:text-right">
            <div>{PERSONAL_INFO.location} &bull; {PERSONAL_INFO.phone}</div>
            <div>{PERSONAL_INFO.email}</div>
            <div className="flex flex-wrap sm:justify-end gap-3 text-[11px] text-[#E50914]">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer">github.com/adityam86</a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/aditya-moitra</a>
            </div>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-6">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#E50914] mb-2">
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed text-zinc-800">
            {PERSONAL_INFO.about.lead} {PERSONAL_INFO.about.p1} {PERSONAL_INFO.about.p2}
          </p>
        </section>

        {/* Work Experience */}
        <section className="mt-6">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#E50914] mb-3 pb-1 border-b border-zinc-200">
            Work Experience
          </h2>
          <div className="space-y-4">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-bold text-zinc-950">{exp.role}</span>
                    <span className="text-zinc-500 mx-1.5">&mdash;</span>
                    <span className="font-semibold text-zinc-800">{exp.company}</span>
                  </div>
                  <span className="text-xs font-mono text-zinc-600">{exp.period}</span>
                </div>
                <ul className="mt-1.5 space-y-1 text-xs text-zinc-700 list-disc list-inside">
                  {exp.responsibilities.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mt-6">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#E50914] mb-3 pb-1 border-b border-zinc-200">
            Selected Projects &amp; Deployments
          </h2>
          <div className="space-y-3">
            {PROJECTS.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="font-bold text-sm text-zinc-950">
                    {proj.title}{' '}
                    <span className="text-xs font-normal text-zinc-600">
                      ({proj.technologies.slice(0, 4).join(', ')})
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-[#E50914]">
                    {proj.liveUrl && (
                      <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline">
                        <span>{proj.liveUrl.replace(/^https?:\/\//, '')}</span>
                        <ExternalLink className="w-3 h-3 print:hidden" />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-700 hover:underline">
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-xs text-zinc-700 mt-0.5">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Training */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <section>
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#E50914] mb-2 pb-1 border-b border-zinc-200">
              Education
            </h2>
            <div className="space-y-2.5 text-xs">
              {EDUCATION.map((edu) => (
                <div key={edu.id}>
                  <div className="font-bold text-zinc-950">{edu.degree}</div>
                  <div className="text-zinc-600">{edu.institution} &bull; {edu.period}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#E50914] mb-2 pb-1 border-b border-zinc-200">
              Specialized Training
            </h2>
            <div className="space-y-2.5 text-xs">
              {TRAINING.map((tr) => (
                <div key={tr.id}>
                  <div className="font-bold text-zinc-950">{tr.title}</div>
                  <div className="text-zinc-600">{tr.organization} &bull; {tr.period}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Skills & Languages */}
        <section className="mt-6">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#E50914] mb-2 pb-1 border-b border-zinc-200">
            Technical, Creative &amp; Interpersonal Skills
          </h2>
          <div className="space-y-1 text-xs text-zinc-700">
            {EDITORIAL_SKILL_CATEGORIES.map((cat) => (
              <div key={cat.category}>
                <strong className="text-zinc-950">{cat.category}:</strong> {cat.skills.join(', ')}
              </div>
            ))}
            <div>
              <strong className="text-zinc-950">Soft Skills:</strong> {SOFT_SKILLS.join(', ')}
            </div>
            <div>
              <strong className="text-zinc-950">Languages:</strong>{' '}
              {SPOKEN_LANGUAGES.map((l) => `${l.language} (${l.level})`).join(', ')}
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
