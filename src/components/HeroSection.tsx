'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, FileText, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { useSound } from '@/components/SoundSystem';

const ROTATING_ROLES = [
  'WEB DEVELOPER',
  'TECHNICAL EXECUTIVE',
  'DIGITAL MARKETER',
  'CREATIVE PROFESSIONAL',
];

export const HeroSection: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const { playClick, playHover } = useSound();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2600);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#070707]"
    >
      {/* Subtle Red Ambient Backlight behind portrait */}
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-red-primary/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Subtle Hairline Grid */}
      <div className="absolute inset-0 bg-subtle-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Top Editorial Index Tag */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 mb-10 text-xs font-mono uppercase tracking-widest text-zinc-400">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-white font-bold">01</span>
            <span className="text-white font-bold tracking-wider">INDEX // PORTFOLIO 2026</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-500">
            <MapPin className="w-3.5 h-3.5 text-red-primary" />
            <span>{PERSONAL_INFO.location}</span>
            <span className="text-zinc-700">&bull;</span>
            <span className="text-emerald-400">AVAILABLE FOR ROLES</span>
          </div>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Dominant Editorial Headline */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <span className="w-2 h-2 bg-red-primary" />
              <span className="text-xs sm:text-sm font-mono tracking-widest text-red-primary uppercase font-bold">
                {PERSONAL_INFO.headline}
              </span>
            </motion.div>

            {/* Giant Editorial Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-6xl sm:text-7xl md:text-8xl xl:text-9xl font-display font-normal uppercase tracking-wide text-white leading-[0.92]"
            >
              ADITYA <br />
              <span className="text-zinc-500 hover:text-white transition-colors duration-300">
                MOITRA
              </span>
            </motion.h1>

            {/* Animated Role Switcher Strip */}
            <div className="mt-5 flex items-center gap-3 min-h-[30px] font-mono text-xs sm:text-sm uppercase tracking-widest">
              <span className="px-2 py-0.5 bg-zinc-900 border border-white/10 text-zinc-400 shrink-0">
                ROLE //
              </span>
              <div className="relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_ROLES[roleIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                    className="inline-block text-red-primary font-bold"
                  >
                    {ROTATING_ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-5 text-base sm:text-lg md:text-xl text-zinc-300 font-normal leading-relaxed max-w-xl border-l-2 border-red-primary pl-4"
            >
              &ldquo;{PERSONAL_INFO.tagline}&rdquo;
            </motion.p>

            {/* Core Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="grid grid-cols-3 gap-2 sm:gap-4 my-8 max-w-lg border-y border-white/10 py-4 font-mono"
            >
              <div>
                <div className="text-lg sm:text-2xl font-black text-white">08</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider sm:tracking-widest">Projects</div>
              </div>
              <div className="border-x border-white/10 px-2 sm:px-4">
                <div className="text-lg sm:text-2xl font-black text-red-primary">BCA</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider sm:tracking-widest">Graduate</div>
              </div>
              <div>
                <div className="text-lg sm:text-2xl font-black text-white">ACTIVE</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider sm:tracking-widest">TripMozy</div>
              </div>
            </motion.div>

            {/* Actions: View My Work, Contact Me, Preview CV, Resume PDF */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href="#projects"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 px-7 py-4 bg-red-primary hover:bg-red-600 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-[0_0_20px_rgba(229,9,20,0.4)] hover:scale-105 active:scale-95 group"
              >
                <span>VIEW MY WORK</span>
                <ArrowDown className="w-4 h-4 text-white group-hover:translate-y-1 transition-transform" />
              </a>

              <a
                href="#contact"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 px-7 py-4 bg-zinc-900 hover:bg-zinc-800 text-white font-mono font-bold text-xs uppercase tracking-wider border border-white/15 hover:border-red-primary transition-all duration-200 hover:scale-105 active:scale-95"
              >
                <span>CONTACT ME</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </a>

              <button
                type="button"
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  window.dispatchEvent(new CustomEvent('portfolio:open-resume'));
                }}
                className="inline-flex items-center gap-2 px-5 py-4 bg-black hover:border-red-primary text-zinc-300 hover:text-white font-mono font-bold text-xs uppercase tracking-wider border border-white/15 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-red-primary" />
                <span>PREVIEW CV</span>
              </button>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Aditya_Moitra_Resume.pdf"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 px-4 py-4 text-zinc-400 hover:text-white font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-red-primary" />
                <span>PDF</span>
              </a>
            </motion.div>

          </div>

          {/* Right Column: Authentic Portrait with Editorial Frame */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] bg-zinc-950 border border-white/15 p-3 group"
            >
              {/* Corner Red Accent Marks */}
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-red-primary" />
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-red-primary" />
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-red-primary" />
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-red-primary" />

              {/* Image Frame */}
              <div className="relative w-full h-full overflow-hidden bg-zinc-900">
                <Image
                  src={PERSONAL_INFO.portraitPath}
                  alt="Aditya Moitra"
                  fill
                  priority
                  className="object-cover object-top filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                  sizes="(max-width: 768px) 100vw, 420px"
                />

                {/* Bottom Plaque */}
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <div>
                      <span className="text-white font-bold block">ADITYA MOITRA</span>
                      <span className="text-zinc-400 text-[10px]">CREATIVE TECHNOLOGIST</span>
                    </div>
                    <div className="px-2 py-0.5 bg-red-primary text-white text-[10px] font-bold">
                      2026
                    </div>
                  </div>
                </div>
              </div>

              {/* Caption stamp */}
              <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                <span>FIG 01. AUTHENTIC IDENTITY</span>
                <span className="text-red-primary">&bull; VERIFIED</span>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
