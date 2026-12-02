'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION, TRAINING } from '@/data/portfolioData';
import { GraduationCap, Award, Calendar, CheckCircle2 } from 'lucide-react';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="relative py-28 sm:py-36 bg-surface-alt text-bone border-t border-bone/10 overflow-hidden">
      {/* Editorial Subtle Watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-[14vw] font-black text-bone/[0.015] select-none pointer-events-none uppercase tracking-tighter leading-none">
        ACADEMIA
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Marker */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bone/10 pb-4 mb-14 text-xs font-mono uppercase tracking-widest text-stone">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-bone font-bold">06</span>
            <span className="text-bone font-bold tracking-wider">ACADEMIA // EDUCATION &amp; TRAINING</span>
          </div>
          <div className="text-champagne/80">[ ACADEMIC FOUNDATIONS ]</div>
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-normal tracking-wide uppercase text-bone leading-[0.95]">
              EDUCATION &amp;{' '}
              <span className="font-serif italic text-red-primary font-normal lowercase tracking-normal">
                training.
              </span>
            </h2>
          </div>
          <p className="text-stone font-sans text-sm sm:text-base max-w-md leading-relaxed">
            Formal undergraduate degree in computer applications backed by rigorous industry training and practical certifications.
          </p>
        </div>

        {/* 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Formal Education */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-bone/10">
              <div className="w-10 h-10 bg-red-primary/10 border border-red-primary/30 flex items-center justify-center text-red-primary">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold uppercase tracking-wider text-bone">
                  Formal Degree &amp; Schooling
                </h3>
                <span className="text-xs font-mono text-stone uppercase">Recognized Institutions</span>
              </div>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 bg-surface border border-bone/10 hover:border-red-primary/60 transition-all duration-300 group relative"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                    <div>
                      <div className="inline-block px-2.5 py-0.5 bg-red-primary/15 border border-red-primary/30 text-[10px] font-mono text-champagne uppercase tracking-widest mb-2">
                        {edu.type === 'degree' ? 'Undergraduate Degree' : 'Secondary School'}
                      </div>
                      <h4 className="text-xl font-display font-bold text-bone group-hover:text-red-primary transition-colors">
                        {edu.degree}
                      </h4>
                      <p className="text-sm font-sans text-stone mt-1">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-background/80 border border-bone/10 text-xs font-mono text-bone/85 shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-red-primary" />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  {edu.details && (
                    <p className="mt-4 pt-4 border-t border-bone/5 text-xs font-sans text-stone leading-relaxed">
                      {edu.details}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Specialized Training */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-bone/10">
              <div className="w-10 h-10 bg-red-primary/10 border border-red-primary/30 flex items-center justify-center text-red-primary">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold uppercase tracking-wider text-bone">
                  Specialized Industry Training
                </h3>
                <span className="text-xs font-mono text-stone uppercase">Professional Programs &amp; Certifications</span>
              </div>
            </div>

            <div className="space-y-4">
              {TRAINING.map((tr, idx) => (
                <motion.div
                  key={tr.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="p-6 bg-surface border border-bone/10 hover:border-red-primary/60 transition-all duration-300 group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 mb-3">
                    <div>
                      <div className="inline-block px-2.5 py-0.5 bg-red-primary/15 border border-red-primary/30 text-[10px] font-mono text-champagne uppercase tracking-widest mb-2">
                        Certified Program
                      </div>
                      <h4 className="text-xl font-display font-bold text-bone group-hover:text-red-primary transition-colors">
                        {tr.title}
                      </h4>
                      <p className="text-sm font-sans font-semibold text-bone/85 mt-1">
                        {tr.organization}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-background/80 border border-bone/10 text-xs font-mono text-bone/85 shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-red-primary" />
                      <span>{tr.period}</span>
                    </div>
                  </div>

                  {/* Covered Topics */}
                  <div className="pt-3 border-t border-bone/5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-stone mb-2">
                      Core Topics &amp; Competencies:
                    </div>
                    <ul className="space-y-2">
                      {tr.topics.map((topic, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2.5 text-xs text-bone/80">
                          <CheckCircle2 className="w-3.5 h-3.5 text-red-primary shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}

              {/* Verified Badge */}
              <div className="p-5 bg-gradient-to-r from-red-primary/15 to-background border border-red-primary/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-primary flex items-center justify-center text-bone font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <div className="text-xs font-display font-bold text-bone uppercase tracking-wider">
                      Verified Technical Foundations
                    </div>
                    <div className="text-[11px] text-stone font-mono">
                      Database, Cloud Computing, IoT, Web &amp; Agile Collaboration
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
