'use client';

import React, { useEffect, useState } from 'react';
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

  useEffect(() => {
    const handleOpenResume = () => setResumeOpen(true);
    window.addEventListener('portfolio:open-resume', handleOpenResume);
    return () => window.removeEventListener('portfolio:open-resume', handleOpenResume);
  }, []);

  return (
    <SoundProvider>
      <SmoothScroll>
        <div className="relative min-h-screen bg-[#070707] text-white custom-cursor-active overflow-x-hidden selection:bg-red-600 selection:text-white">
          {/* 1. Cinematic Red & Black Editorial Opening Sequence */}
          <LoadingScreen onComplete={() => setLoadingComplete(true)} />

          {/* 2. Sleek Custom Magnetic Cursor */}
          <CustomCursor />

          {/* 3. Global Quick-Jump Command Palette & In-Page Resume Modal */}
          <CommandPalette />
          <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

          {/* Main Portfolio Layout (Smooth reveal after loading) */}
          <div
            className={`transition-opacity duration-700 ${
              loadingComplete ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Minimal Editorial Header Navigation + Scroll Progress */}
            <Navbar />

            {/* Editorial Showcase Sections */}
            <main className="relative z-10 flex flex-col">
              <HeroSection />
              <AboutSection />
              <ExperienceSection />
              <SkillsSection />
              <ProjectsSection />
              <EducationSection />
              <ContactSection />
            </main>

            {/* Brutalist Footer */}
            <Footer />
          </div>
        </div>
      </SmoothScroll>
    </SoundProvider>
  );
}
