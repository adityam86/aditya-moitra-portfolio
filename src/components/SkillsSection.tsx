'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_SKILL_CATEGORIES, SOFT_SKILLS, SPOKEN_LANGUAGES } from '@/data/portfolioData';
import { Code, Layout, Megaphone, Cpu, Video, Users, Palette, Target, Globe, Sparkles } from 'lucide-react';
import { SpotlightCard } from '@/components/SpotlightCard';

const CREATIVE_DISCIPLINES = [
  {
    code: 'DM-01',
    title: 'Travel Package Posters & Social Creatives',
    context: 'TripMozy (Present Role)',
    summary: 'Designing campaign posters and high-contrast promotional layouts tailored for seasonal travel packages and online promotions.',
    tags: ['Promotional Posters', 'Social Graphics', 'Brand Framing'],
    icon: <Palette className="w-4 h-4 text-red-primary" />,
  },
  {
    code: 'DM-02',
    title: 'Meta Ads Campaign Support',
    context: 'TripMozy Digital Marketing',
    summary: 'Supporting Meta Ads execution through audience-aligned creatives, platform copy structuring, and conversion-focused promotion support.',
    tags: ['Meta Ads', 'Campaign Support', 'Audience Targeting'],
    icon: <Target className="w-4 h-4 text-red-primary" />,
  },
  {
    code: 'DM-03',
    title: 'Commercial Website Maintenance',
    context: 'Production Operations',
    summary: 'Day-to-day updates, content deployments, and frontend maintenance supporting live company websites and digital visibility.',
    tags: ['Site Updates', 'Web Ops', 'Content Publishing'],
    icon: <Globe className="w-4 h-4 text-red-primary" />,
  },
  {
    code: 'DM-04',
    title: 'Visual Retouching & Short-Form Timing',
    context: 'Multimedia Editing',
    summary: 'Applying photography composition principles, crisp photo retouching, and pacing edits for modern digital content streams.',
    tags: ['Photo Retouching', 'Video Timing', 'Storytelling'],
    icon: <Sparkles className="w-4 h-4 text-red-primary" />,
  },
];

export const SkillsSection: React.FC = () => {
  const reducedMotion = useReducedMotion();

  const categoryIcons: Record<string, React.ReactNode> = {
    'Web Development': <Code className="w-5 h-5 text-red-primary" />,
    'UI/UX Design': <Layout className="w-5 h-5 text-red-primary" />,
    'Digital Marketing': <Megaphone className="w-5 h-5 text-red-primary" />,
    'IT Operations': <Cpu className="w-5 h-5 text-red-primary" />,
    'Photography & Video Editing': <Video className="w-5 h-5 text-red-primary" />,
  };

  return (
    <section id="skills" className="relative py-28 sm:py-36 bg-surface-alt border-t border-bone/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Marker */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bone/10 pb-4 mb-14 text-xs font-mono uppercase tracking-widest text-stone">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-bone font-bold">04</span>
            <span className="text-bone font-bold tracking-wider">CAPABILITIES // SKILL MATRIX</span>
          </div>
          <div className="text-champagne/80">[ 5 CORE DISCIPLINES ]</div>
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
            TECHNICAL &amp;{' '}
            <span className="font-serif italic text-red-primary font-normal lowercase tracking-normal">
              creative skills.
            </span>
          </motion.h2>
          <p className="mt-4 text-stone text-sm sm:text-base font-mono max-w-xl">
            A comprehensive matrix categorized by development standards, design systems, operational IT, and digital creative production.
          </p>
        </div>

        {/* 5 Category Grid + Soft Skills Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EDITORIAL_SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <SpotlightCard className="h-full bg-surface p-6 sm:p-8 border border-bone/10 hover:border-red-primary transition-all duration-300 flex flex-col justify-between group">
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-bone/10 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-background border border-bone/10 text-red-primary">
                        {categoryIcons[cat.category]}
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-champagne uppercase tracking-widest block">
                          CATEGORY 0{idx + 1}
                        </span>
                        <h3 className="text-lg font-bold text-bone uppercase tracking-wider group-hover:text-red-primary transition-colors">
                          {cat.category}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-stone font-sans mb-6">
                    {cat.description}
                  </p>

                  {/* Skill Badges */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-background border border-bone/10 text-xs font-mono text-bone/85 hover:text-bone hover:border-red-primary transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Stamp */}
                <div className="mt-8 pt-4 border-t border-bone/5 flex items-center justify-between text-[10px] font-mono text-stone uppercase tracking-widest">
                  <span>{cat.skills.length} VERIFIED SKILLS</span>
                  <span className="text-red-primary font-bold">&rarr;</span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}

          {/* Combined Soft Skills & Languages Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <SpotlightCard className="h-full bg-surface p-6 sm:p-8 border border-bone/10 hover:border-red-primary transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-bone/10 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-background border border-bone/10 text-red-primary">
                      <Users className="w-5 h-5 text-red-primary" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-champagne uppercase tracking-widest block">
                        SUPPLEMENTAL
                      </span>
                      <h3 className="text-lg font-bold text-bone uppercase tracking-wider group-hover:text-red-primary transition-colors">
                        Soft Skills &amp; Languages
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="mb-5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-red-primary block mb-2 font-bold">
                    Professional Attributes
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {SOFT_SKILLS.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 bg-background border border-bone/10 text-xs font-mono text-bone/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-red-primary block mb-2 font-bold">
                    Spoken Languages
                  </span>
                  <div className="space-y-1.5 font-mono text-xs">
                    {SPOKEN_LANGUAGES.map((lang) => (
                      <div key={lang.language} className="flex items-center justify-between text-stone">
                        <span className="text-bone font-bold">{lang.language}</span>
                        <span className="text-[11px] text-stone">{lang.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-bone/5 text-[10px] font-mono text-stone uppercase tracking-widest">
                COMMUNICATION &bull; LEADERSHIP &bull; COLLABORATION
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Digital Marketing & Creative Deliverables Showcase */}
        <div className="mt-16 pt-12 border-t border-bone/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-red-primary mb-2">
                <span className="w-2 h-2 bg-red-primary inline-block" />
                CREATIVE &amp; DIGITAL MARKETING IN PRACTICE
              </div>
              <h3 className="text-2xl sm:text-4xl font-display font-normal uppercase tracking-wide text-bone">
                CREATIVE &amp; CAMPAIGN{' '}
                <span className="font-serif italic text-red-primary font-normal lowercase tracking-normal">
                  deliverables.
                </span>
              </h3>
            </div>
            <span className="text-xs font-mono text-champagne/80 uppercase">
              VERIFIED TRIPMOZY &amp; VISUAL WORKFLOWS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CREATIVE_DISCIPLINES.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <SpotlightCard className="h-full bg-surface p-6 border border-bone/10 hover:border-red-primary transition-colors flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-[10px] text-champagne font-bold tracking-widest">
                        [ {item.code} ]
                      </span>
                      <div className="p-1.5 bg-background border border-bone/10">
                        {item.icon}
                      </div>
                    </div>
                    <div className="text-[11px] font-mono text-stone uppercase mb-1">
                      {item.context}
                    </div>
                    <h4 className="text-base font-bold text-bone uppercase tracking-wide mb-2 group-hover:text-red-primary transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone leading-relaxed font-sans mb-4">
                      {item.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-bone/5 font-mono">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-background border border-bone/10 text-[10px] text-bone/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
