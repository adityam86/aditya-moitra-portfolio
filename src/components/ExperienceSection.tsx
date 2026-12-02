'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { EXPERIENCES } from '@/data/portfolioData';
import { Calendar, MapPin, Terminal } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 65%'],
  });

  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="relative py-28 sm:py-36 bg-background border-t border-bone/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Marker */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bone/10 pb-4 mb-14 text-xs font-mono uppercase tracking-widest text-stone">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-bone font-bold">03</span>
            <span className="text-bone font-bold tracking-wider">EXPERIENCE // CAREER RECORD</span>
          </div>
          <div className="text-champagne/80">[ CHRONOLOGICAL TIMELINE ]</div>
        </div>

        {/* Section Headline */}
        <div className="mb-16 max-w-4xl overflow-hidden">
          <motion.h2
            initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-display font-normal uppercase tracking-wide text-bone leading-[0.95]"
          >
            WORK{' '}
            <span className="font-serif italic text-red-primary font-normal lowercase tracking-normal">
              experience.
            </span>
          </motion.h2>
          <p className="mt-4 text-stone text-sm sm:text-base font-mono max-w-xl">
            Verified roles spanning commercial website deployment, digital performance marketing, and hands-on IT operations.
          </p>
        </div>

        {/* Editorial Timeline with Scroll-Drawn Vermilion Spine */}
        <div ref={timelineRef} className="relative ml-4 sm:ml-8 md:ml-12 space-y-12">
          {/* Static Background Spine */}
          <div aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-[2px] bg-bone/10" />
          {/* Scroll-Synchronized Vermilion Progress Spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reducedMotion ? 1 : spineScaleY }}
            className="absolute left-0 top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-red-primary via-red-primary to-champagne/30 shadow-[0_0_12px_rgba(200,30,43,0.65)]"
          />

          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={reducedMotion ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-6 sm:pl-10"
            >
              {/* Bold Red Node centered on the 2px spine */}
              <motion.div
                initial={reducedMotion ? false : { scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.1 }}
                className="absolute -left-[7px] top-1.5 w-4 h-4 bg-red-primary border-2 border-background shadow-[0_0_12px_rgba(200,30,43,0.8)]"
              />

              {/* Card Container */}
              <div className="bg-surface p-6 sm:p-8 border border-bone/10 hover:border-red-primary transition-colors duration-200">
                
                {/* Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-bone/10 mb-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-2xl sm:text-3xl font-black text-bone uppercase tracking-wide">
                        {exp.company}
                      </h3>
                      {exp.current && (
                        <span className="px-2 py-0.5 bg-red-primary text-bone font-mono text-[10px] uppercase font-bold tracking-wider">
                          PRESENT ROLE
                        </span>
                      )}
                    </div>
                    <div className="text-sm sm:text-base font-mono text-red-primary font-bold mt-1">
                      {exp.role}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end font-mono text-xs text-stone">
                    <div className="flex items-center gap-1.5 bg-background/80 px-3 py-1 border border-bone/10 text-bone">
                      <Calendar className="w-3.5 h-3.5 text-red-primary" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-stone mt-1">
                      <MapPin className="w-3 h-3 text-red-primary" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-widest text-stone mb-2 flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-red-primary" />
                    <span>Key Responsibilities &amp; Operations</span>
                  </div>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-3 text-sm text-bone/85 leading-relaxed font-sans">
                        <span className="w-1.5 h-1.5 bg-red-primary shrink-0 mt-2" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skill Badges */}
                <div className="mt-6 pt-4 border-t border-bone/5 flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-background border border-bone/10 text-xs font-mono text-bone/80 hover:text-bone hover:border-red-primary transition-colors"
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
