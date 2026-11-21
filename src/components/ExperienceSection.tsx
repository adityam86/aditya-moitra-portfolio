'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '@/data/portfolioData';
import { Calendar, MapPin, CheckCircle, Terminal, Briefcase } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative py-28 sm:py-36 bg-[#070707] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Marker */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-14 text-xs font-mono uppercase tracking-widest text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-white font-bold">03</span>
            <span className="text-white font-bold tracking-wider">EXPERIENCE // CAREER RECORD</span>
          </div>
          <div>[ CHRONOLOGICAL TIMELINE ]</div>
        </div>

        {/* Section Headline */}
        <div className="mb-16 max-w-4xl">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white font-sans leading-none">
            WORK <span className="text-red-primary">EXPERIENCE.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base font-mono max-w-xl">
            Verified roles spanning commercial website deployment, digital performance marketing, and hands-on IT operations.
          </p>
        </div>

        {/* Editorial Timeline */}
        <div className="relative border-l-2 border-zinc-800 ml-4 sm:ml-8 md:ml-12 space-y-12">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-6 sm:pl-10"
            >
              {/* Bold Red Node */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-red-primary border-2 border-[#070707] shadow-[0_0_12px_rgba(229,9,20,0.8)]" />

              {/* Card Container */}
              <div className="bg-[#101012] p-6 sm:p-8 border border-white/10 hover:border-red-primary transition-colors duration-200">
                
                {/* Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10 mb-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wide">
                        {exp.company}
                      </h3>
                      {exp.current && (
                        <span className="px-2 py-0.5 bg-red-primary text-white font-mono text-[10px] uppercase font-bold tracking-wider">
                          PRESENT ROLE
                        </span>
                      )}
                    </div>
                    <div className="text-sm sm:text-base font-mono text-red-primary font-bold mt-1">
                      {exp.role}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end font-mono text-xs text-zinc-400">
                    <div className="flex items-center gap-1.5 bg-black/60 px-3 py-1 border border-white/10 text-white">
                      <Calendar className="w-3.5 h-3.5 text-red-primary" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-zinc-500 mt-1">
                      <MapPin className="w-3 h-3 text-red-primary" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2 flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-red-primary" />
                    <span>Key Responsibilities &amp; Operations</span>
                  </div>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed font-sans">
                        <span className="w-1.5 h-1.5 bg-red-primary shrink-0 mt-2" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skill Badges */}
                <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-zinc-900 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-red-primary transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
