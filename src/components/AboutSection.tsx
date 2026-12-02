'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { SpotlightCard } from '@/components/SpotlightCard';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ['0%', '0%'] : ['-4%', '4%']);

  const capabilities = [
    {
      num: "01",
      title: "Web Engineering",
      desc: "Full-stack development using React, Next.js, TypeScript, Tailwind CSS, Node.js and MongoDB with clean architecture."
    },
    {
      num: "02",
      title: "UI/UX Design",
      desc: "Creating high-contrast, responsive, component-driven interfaces with refined typography and micro-interactions."
    },
    {
      num: "03",
      title: "Digital Marketing",
      desc: "Executing Meta Ads campaigns, social promotional creatives, audience targeting, and web analytics at TripMozy."
    },
    {
      num: "04",
      title: "IT Operations",
      desc: "Providing day-to-day hardware/software troubleshooting, technical systems support, and equipment maintenance."
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="relative py-28 sm:py-36 bg-surface-alt border-t border-bone/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Marker */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bone/10 pb-4 mb-14 text-xs font-mono uppercase tracking-widest text-stone">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-bone font-bold">02</span>
            <span className="text-bone font-bold tracking-wider">ABOUT // PROFESSIONAL DOSSIER</span>
          </div>
          <div className="text-champagne/80">[ BACKGROUND &amp; CAPABILITIES ]</div>
        </div>

        {/* Headline */}
        <div className="mb-16 max-w-4xl overflow-hidden">
          <motion.h2
            initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-display font-normal uppercase tracking-wide text-bone leading-[0.95]"
          >
            A LITTLE{' '}
            <span className="font-serif italic text-red-primary font-normal lowercase tracking-normal">
              about me.
            </span>
          </motion.h2>
        </div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Portrait & Credentials Stamp */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative w-full aspect-[4/5] bg-surface border border-bone/15 p-2">
              <div className="relative w-full h-full overflow-hidden">
                <motion.div style={{ y: portraitY }} className="relative w-full h-[108%] -top-[4%]">
                  <Image
                    src={PERSONAL_INFO.portraitPath}
                    alt="Aditya Moitra"
                    fill
                    className="object-cover object-center filter grayscale hover:grayscale-0 transition-all duration-700"
                    sizes="(max-width: 768px) 100vw, 420px"
                  />
                </motion.div>
              </div>
              <div className="absolute top-4 left-4 px-3 py-1 bg-background/90 border border-bone/20 text-xs font-mono text-bone">
                ADITYA MOITRA // BCA
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-2 mt-4 font-mono">
              <div className="bg-surface p-4 border border-bone/10 text-center">
                <div className="text-2xl font-black text-bone">08</div>
                <div className="text-[10px] text-stone uppercase tracking-widest mt-1">Projects</div>
              </div>
              <div className="bg-surface p-4 border border-bone/10 text-center">
                <div className="text-2xl font-black text-red-primary">2025</div>
                <div className="text-[10px] text-stone uppercase tracking-widest mt-1">Graduation</div>
              </div>
              <div className="bg-surface p-4 border border-bone/10 text-center">
                <div className="text-2xl font-black text-champagne">100%</div>
                <div className="text-[10px] text-stone uppercase tracking-widest mt-1">Dedication</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative & 4 Core Capabilities */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* Narrative text */}
            <div className="space-y-6 text-bone/85 text-base sm:text-lg md:text-xl leading-relaxed mb-12">
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55 }}
                className="text-bone font-semibold leading-relaxed"
              >
                &ldquo;{PERSONAL_INFO.about.lead}&rdquo;
              </motion.p>
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="text-stone"
              >
                &ldquo;{PERSONAL_INFO.about.p1}&rdquo;
              </motion.p>
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="text-stone"
              >
                &ldquo;{PERSONAL_INFO.about.p2}&rdquo;
              </motion.p>
            </div>

            {/* Capabilities Header */}
            <div className="text-xs font-mono uppercase tracking-widest text-red-primary mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-red-primary" />
              <span>CORE DISCIPLINES</span>
            </div>

            {/* 4 Capabilities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {capabilities.map((cap, idx) => (
                <motion.div
                  key={cap.num}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <SpotlightCard className="h-full bg-surface p-6 border border-bone/10 hover:border-red-primary transition-colors duration-200 group">
                    <div className="text-xs font-mono text-champagne mb-2">
                      [ {cap.num} ]
                    </div>
                    <h3 className="text-lg font-bold text-bone uppercase tracking-wider mb-2 group-hover:text-red-primary transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-xs text-stone leading-relaxed font-sans">
                      {cap.desc}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
