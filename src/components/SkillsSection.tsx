'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EDITORIAL_SKILL_CATEGORIES, SOFT_SKILLS, SPOKEN_LANGUAGES } from '@/data/portfolioData';
import { Code, Layout, Megaphone, Cpu, Video, Users } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const categoryIcons: Record<string, React.ReactNode> = {
    'Web Development': <Code className="w-5 h-5 text-red-primary" />,
    'UI/UX Design': <Layout className="w-5 h-5 text-red-primary" />,
    'Digital Marketing': <Megaphone className="w-5 h-5 text-red-primary" />,
    'IT Operations': <Cpu className="w-5 h-5 text-red-primary" />,
    'Photography & Video Editing': <Video className="w-5 h-5 text-red-primary" />,
  };

  return (
    <section id="skills" className="relative py-28 sm:py-36 bg-[#0B0B0D] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Marker */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 mb-14 text-xs font-mono uppercase tracking-widest text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-white font-bold">04</span>
            <span className="text-white font-bold tracking-wider">CAPABILITIES // SKILL MATRIX</span>
          </div>
          <div>[ 5 CORE DISCIPLINES ]</div>
        </div>

        {/* Section Headline */}
        <div className="mb-16 max-w-4xl">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-normal uppercase tracking-wide text-white leading-[0.95]">
            TECHNICAL &amp; <span className="text-red-primary">CREATIVE SKILLS.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base font-mono max-w-xl">
            A comprehensive matrix categorized by development standards, design systems, operational IT, and digital creative production.
          </p>
        </div>

        {/* 5 Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EDITORIAL_SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`bg-[#070707] p-6 sm:p-8 border border-white/10 hover:border-red-primary transition-all duration-300 flex flex-col justify-between group ${
                idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-900 border border-white/10 text-red-primary">
                      {categoryIcons[cat.category]}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                        CATEGORY 0{idx + 1}
                      </span>
                      <h3 className="text-lg font-bold text-white uppercase tracking-wider group-hover:text-red-primary transition-colors">
                        {cat.category}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 font-sans mb-6">
                  {cat.description}
                </p>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-[#121214] border border-white/10 text-xs font-mono text-zinc-200 hover:text-white hover:border-red-primary transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Stamp */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                <span>{cat.skills.length} VERIFIED SKILLS</span>
                <span className="text-red-primary font-bold">&rarr;</span>
              </div>
            </motion.div>
          ))}

          {/* Combined Soft Skills & Languages Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="bg-[#070707] p-6 sm:p-8 border border-white/10 hover:border-red-primary transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-zinc-900 border border-white/10 text-red-primary">
                    <Users className="w-5 h-5 text-red-primary" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                      SUPPLEMENTAL
                    </span>
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider">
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
                      className="px-2.5 py-1 bg-zinc-900 border border-white/10 text-xs font-mono text-zinc-300"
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
                    <div key={lang.language} className="flex items-center justify-between text-zinc-400">
                      <span className="text-white font-bold">{lang.language}</span>
                      <span className="text-[11px] text-zinc-500">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/5 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              COMMUNICATION &bull; LEADERSHIP &bull; COLLABORATION
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
