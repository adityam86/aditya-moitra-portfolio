'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, FileText, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { useSound } from '@/components/SoundSystem';

const ROTATING_ROLES = [
  'WEB DEVELOPER',
  'TECHNICAL EXECUTIVE',
  'DIGITAL MARKETER',
  'CREATIVE PROFESSIONAL',
];

interface HeroSectionProps {
  isReady?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isReady = true }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { playClick, playHover } = useSound();

  // Subtle GPU-accelerated 3D pointer tilt for portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 180, damping: 24 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 180, damping: 24 });
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [15, 85]), { stiffness: 180, damping: 24 });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, 85]), { stiffness: 180, damping: 24 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2600);

    return () => clearInterval(timer);
  }, []);

  const handlePortraitMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const reveal = isReady || reducedMotion;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-background"
    >
      {/* Subtle Vermilion Ambient Backlight behind portrait */}
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-red-primary/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Subtle Hairline Grid */}
      <div className="absolute inset-0 bg-subtle-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Top Editorial Index Tag */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-2 border-b border-bone/10 pb-4 mb-10 text-xs font-mono uppercase tracking-widest text-stone"
        >
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-bone font-bold">01</span>
            <span className="text-bone font-bold tracking-wider">INDEX // PORTFOLIO 2026</span>
          </div>
          <div className="flex items-center gap-2 text-stone">
            <MapPin className="w-3.5 h-3.5 text-red-primary" />
            <span>{PERSONAL_INFO.location}</span>
            <span className="text-zinc-700">&bull;</span>
            <span className="text-champagne">AVAILABLE FOR ROLES</span>
          </div>
        </motion.div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Masked Editorial Typography & Choreography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Tagline Badge */}
            <div className="overflow-hidden mb-4">
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={reveal ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2"
              >
                <span className="w-2 h-2 bg-red-primary" />
                <span className="text-xs sm:text-sm font-mono tracking-widest text-red-primary uppercase font-bold">
                  {PERSONAL_INFO.headline}
                </span>
              </motion.div>
            </div>

            {/* Giant Masked Editorial Name */}
            <h1 className="text-6xl sm:text-7xl md:text-8xl xl:text-9xl font-display font-normal uppercase tracking-wide text-bone leading-[0.92]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={reveal ? { y: '0%' } : { y: '105%' }}
                  transition={{ duration: 0.78, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                >
                  ADITYA
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-stone hover:text-bone transition-colors duration-300"
                  initial={{ y: '105%' }}
                  animate={reveal ? { y: '0%' } : { y: '105%' }}
                  transition={{ duration: 0.78, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  MOITRA
                </motion.span>
              </span>
            </h1>

            {/* Animated Role Switcher Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.55, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 flex items-center gap-3 min-h-[30px] font-mono text-xs sm:text-sm uppercase tracking-widest"
            >
              <span className="px-2 py-0.5 bg-surface border border-bone/10 text-stone shrink-0">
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
            </motion.div>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-base sm:text-lg md:text-xl text-bone/85 font-normal leading-relaxed max-w-xl border-l-2 border-red-primary pl-4"
            >
              &ldquo;{PERSONAL_INFO.tagline}&rdquo;
            </motion.p>

            {/* Core Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-3 gap-2 sm:gap-4 my-8 max-w-lg border-y border-bone/10 py-4 font-mono"
            >
              <div>
                <div className="text-lg sm:text-2xl font-black text-bone">08</div>
                <div className="text-[10px] text-stone uppercase tracking-wider sm:tracking-widest">Projects</div>
              </div>
              <div className="border-x border-bone/10 px-2 sm:px-4">
                <div className="text-lg sm:text-2xl font-black text-red-primary">BCA</div>
                <div className="text-[10px] text-stone uppercase tracking-wider sm:tracking-widest">Graduate</div>
              </div>
              <div>
                <div className="text-lg sm:text-2xl font-black text-champagne">ACTIVE</div>
                <div className="text-[10px] text-stone uppercase tracking-wider sm:tracking-widest">TripMozy</div>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href="#projects"
                data-cursor="PROJECTS"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 px-7 py-4 bg-red-primary hover:bg-red-accent text-white font-mono font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-[0_0_20px_rgba(200,30,43,0.38)] hover:scale-105 active:scale-95 group"
              >
                <span>VIEW MY WORK</span>
                <ArrowDown className="w-4 h-4 text-white group-hover:translate-y-1 transition-transform" />
              </a>

              <a
                href="#contact"
                data-cursor="CONTACT"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 px-7 py-4 bg-surface hover:bg-surface-elevated text-bone font-mono font-bold text-xs uppercase tracking-wider border border-bone/15 hover:border-red-primary transition-all duration-200 hover:scale-105 active:scale-95"
              >
                <span>CONTACT ME</span>
                <ArrowUpRight className="w-4 h-4 text-stone" />
              </a>

              <button
                type="button"
                data-cursor="CV"
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  window.dispatchEvent(new CustomEvent('portfolio:open-resume'));
                }}
                className="inline-flex items-center gap-2 px-5 py-4 bg-background hover:border-red-primary text-bone/80 hover:text-bone font-mono font-bold text-xs uppercase tracking-wider border border-bone/15 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-red-primary" />
                <span>PREVIEW CV</span>
              </button>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Aditya_Moitra_Resume.pdf"
                data-cursor="PDF"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 px-4 py-4 text-stone hover:text-bone font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-red-primary" />
                <span>PDF</span>
              </a>
            </motion.div>

          </div>

          {/* Right Column: 3D Interactive Portrait Frame with Shutter Reveal */}
          <div className="lg:col-span-5 flex justify-center items-center [perspective:1100px]">
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(12% 0% 12% 0%)', scale: 0.96 }}
              animate={
                reveal
                  ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                  : { opacity: 0, clipPath: 'inset(12% 0% 12% 0%)', scale: 0.96 }
              }
              transition={{ duration: 0.9, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={{ rotateX, rotateY }}
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
              className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] bg-surface border border-bone/15 p-3 group transition-colors hover:border-red-primary/60"
            >
              {/* Corner Vermilion Accent Marks */}
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-red-primary z-20" />
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-red-primary z-20" />
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-red-primary z-20" />
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-red-primary z-20" />

              {/* Image Frame */}
              <div className="relative w-full h-full overflow-hidden bg-surface-alt">
                <Image
                  src={PERSONAL_INFO.portraitPath}
                  alt="Aditya Moitra"
                  fill
                  priority
                  className="object-cover object-top filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
                  sizes="(max-width: 768px) 100vw, 420px"
                />

                {/* Pointer-Driven Subtle Studio Rim Sheen */}
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: useTransform(
                      [glareX, glareY],
                      ([x, y]) =>
                        `radial-gradient(280px circle at ${x}% ${y}%, rgba(200, 30, 43, 0.16), transparent 65%)`
                    ),
                  }}
                />

                {/* Bottom Plaque */}
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-background via-background/85 to-transparent z-10">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <div>
                      <span className="text-bone font-bold block">ADITYA MOITRA</span>
                      <span className="font-serif italic text-champagne text-sm leading-none">Creative Technologist</span>
                    </div>
                    <div className="px-2 py-0.5 bg-red-primary text-bone text-[10px] font-bold">
                      2026
                    </div>
                  </div>
                </div>
              </div>

              {/* Caption stamp */}
              <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-stone uppercase tracking-widest">
                <span>FIG 01. AUTHENTIC IDENTITY</span>
                <span className="text-champagne">&bull; VERIFIED</span>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
