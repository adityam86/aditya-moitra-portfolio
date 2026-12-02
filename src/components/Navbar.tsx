'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight, Download, Github, Search, FileText } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '@/data/portfolioData';
import { useSound } from '@/components/SoundSystem';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { playClick, playHover } = useSound();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openCommandPalette = () => {
    playClick();
    window.dispatchEvent(new CustomEvent('portfolio:open-command-palette'));
  };

  const openResumeModal = () => {
    playClick();
    setMobileMenuOpen(false);
    window.dispatchEvent(new CustomEvent('portfolio:open-resume'));
  };

  const triggerSectionWipe = () => {
    playClick();
    window.dispatchEvent(new CustomEvent('portfolio:section-wipe'));
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-background/90 backdrop-blur-md border-b border-bone/10 py-3.5' : 'py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            
            {/* Brand Monogram */}
            <a
              href="#hero"
              onClick={triggerSectionWipe}
              className="flex items-center gap-3 group focus:outline-none shrink-0"
              aria-label="Aditya Moitra Home"
            >
              <div className="px-2.5 py-1 bg-red-primary text-bone font-mono font-black text-xs tracking-wider uppercase group-hover:bg-red-accent transition-colors">
                AM
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm tracking-wider text-bone uppercase group-hover:text-red-primary transition-colors">
                  ADITYA MOITRA
                </span>
                <span className="text-[10px] font-mono text-stone tracking-widest hidden xl:block">
                  CREATOR &bull; DEVELOPER
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-3.5 xl:gap-6 text-[11px] xl:text-xs font-mono tracking-wider xl:tracking-widest uppercase shrink-0">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onMouseEnter={playHover}
                    onClick={triggerSectionWipe}
                    className={`relative py-1 whitespace-nowrap transition-colors ${
                      isActive ? 'text-bone font-bold' : 'text-stone hover:text-bone'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeNavLine"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-red-primary"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Action CTA Buttons */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0">
              <button
                onClick={openCommandPalette}
                onMouseEnter={playHover}
                data-cursor="SEARCH"
                title="Quick Command Palette (Ctrl+K)"
                aria-label="Open Command Palette"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 bg-surface hover:border-red-primary text-stone hover:text-bone border border-bone/10 font-mono text-[10px] uppercase tracking-wider transition-all whitespace-nowrap"
              >
                <Search className="w-3.5 h-3.5 text-red-primary" />
                <span className="hidden xl:inline">⌘K</span>
              </button>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GITHUB"
                onMouseEnter={playHover}
                onClick={playClick}
                aria-label="GitHub Profile"
                title="GitHub (@adityam86)"
                className="inline-flex items-center justify-center p-2 bg-surface hover:bg-red-primary text-bone/80 hover:text-white border border-bone/10 hover:border-red-primary transition-all duration-200 shrink-0"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Aditya_Moitra_Resume.pdf"
                data-cursor="PDF"
                onMouseEnter={playHover}
                onClick={playClick}
                className="group inline-flex items-center gap-2 px-3 xl:px-3.5 py-2 text-[11px] xl:text-xs font-mono font-bold tracking-wider uppercase rounded-none bg-surface hover:bg-red-primary text-bone border border-bone/10 hover:border-red-primary transition-all duration-200 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-red-primary group-hover:text-white shrink-0" />
                <span>RESUME</span>
              </a>

              <a
                href="#contact"
                data-cursor="CONTACT"
                onMouseEnter={playHover}
                onClick={triggerSectionWipe}
                className="inline-flex items-center gap-2 px-3.5 xl:px-4 py-2 text-[11px] xl:text-xs font-mono font-bold tracking-wider uppercase bg-red-primary hover:bg-red-accent text-white transition-all shadow-[0_0_15px_rgba(200,30,43,0.3)] hover:scale-105 active:scale-95 whitespace-nowrap"
              >
                <span>LET&apos;S TALK</span>
              </a>
            </div>

            {/* Mobile & Tablet Command + Hamburger Toggle */}
            <div className="flex lg:hidden items-center gap-1.5 shrink-0">
              <button
                onClick={openCommandPalette}
                className="p-2 text-bone hover:text-white border border-bone/10 bg-surface"
                aria-label="Quick search"
              >
                <Search className="w-4 h-4 text-red-primary" />
              </button>

              <button
                onClick={() => {
                  playClick();
                  setMobileMenuOpen(!mobileMenuOpen);
                }}
                className="p-2 text-bone hover:text-white focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-red-primary" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Atelier Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-700 via-red-primary to-champagne origin-left pointer-events-none"
          style={{ scaleX }}
        />
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 lg:hidden bg-surface-alt border-b border-bone/10 p-6 shadow-2xl"
          >
            <div className="flex flex-col gap-4 font-mono text-sm tracking-widest uppercase">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    triggerSectionWipe();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-between text-bone/85 hover:text-red-primary py-2.5 border-b border-bone/10"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-stone" />
                </a>
              ))}

              <div className="pt-2 flex flex-col gap-3">
                <button
                  onClick={openResumeModal}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-surface border border-bone/10 text-bone hover:text-white font-mono text-xs tracking-wider uppercase"
                >
                  <FileText className="w-4 h-4 text-red-primary" />
                  <span>PREVIEW CV IN PAGE</span>
                </button>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-surface border border-bone/10 text-bone hover:text-white font-mono text-xs tracking-wider uppercase"
                >
                  <Github className="w-4 h-4 text-red-primary" />
                  <span>GITHUB PROFILE</span>
                </a>

                <a
                  href={PERSONAL_INFO.resumePath}
                  download="Aditya_Moitra_Resume.pdf"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-surface border border-bone/10 text-bone font-mono text-xs tracking-wider uppercase"
                >
                  <Download className="w-4 h-4 text-red-primary" />
                  <span>DOWNLOAD RESUME PDF</span>
                </a>

                <a
                  href="#contact"
                  onClick={() => {
                    triggerSectionWipe();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-red-primary text-white font-mono text-xs font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(200,30,43,0.4)]"
                >
                  <span>LET&apos;S WORK TOGETHER</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
