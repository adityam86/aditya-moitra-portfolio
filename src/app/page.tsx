'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LoadingScreen } from '@/components/LoadingScreen';
import { CustomCursor } from '@/components/CustomCursor';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { EducationSection } from '@/components/EducationSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { SmoothScroll } from '@/components/SmoothScroll';
import { SoundProvider } from '@/components/SoundSystem';
import { CommandPalette } from '@/components/CommandPalette';
import { ResumeModal } from '@/components/ResumeModal';

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [wipeActive, setWipeActive] = useState(false);

  useEffect(() => {
    const handleOpenResume = () => setResumeOpen(true);
    const handleSectionWipe = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      setWipeActive(true);
      setTimeout(() => setWipeActive(false), 420);
    };

    window.addEventListener('portfolio:open-resume', handleOpenResume);
    window.addEventListener('portfolio:section-wipe', handleSectionWipe);
    return () => {
      window.removeEventListener('portfolio:open-resume', handleOpenResume);
      window.removeEventListener('portfolio:section-wipe', handleSectionWipe);
    };
  }, []);

  return (
    <SoundProvider>
      <SmoothScroll>
        <div className="relative min-h-screen bg-background text-bone custom-cursor-active overflow-x-hidden selection:bg-red-primary selection:text-bone">
          {/* 1. 3D Red Particle Tunnel Opening Sequence */}
          <LoadingScreen onComplete={() => setLoadingComplete(true)} />

          {/* 2. Sleek Contextual Magnetic Cursor */}
          <CustomCursor />

          {/* 3. Editorial Navigation Vermilion Scan Micro-Transition */}
          <AnimatePresence>
            {wipeActive && (
              <motion.div
                key="nav-wipe"
                initial={{ scaleX: 0, opacity: 0.9 }}
                animate={{ scaleX: 1, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-red-primary via-champagne to-red-primary origin-left z-50 pointer-events-none shadow-[0_0_24px_rgba(200,30,43,0.9)]"
              />
            )}
          </AnimatePresence>

          {/* 4. Global Quick-Jump Command Palette & In-Page Resume Modal */}
          <CommandPalette />
          <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

          {/* Main Portfolio Layout */}
          <div
            className={`transition-opacity duration-500 ${
              loadingComplete ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Navbar />

            <main className="relative z-10 flex flex-col">
              <HeroSection isReady={loadingComplete} />
              <AboutSection />
              <ExperienceSection />
              <SkillsSection />
              <ProjectsSection />
              <EducationSection />
              <ContactSection />
            </main>

            <Footer />
          </div>
        </div>
      </SmoothScroll>
    </SoundProvider>
  );
}
