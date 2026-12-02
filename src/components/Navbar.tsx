'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Download, Github } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '@/data/portfolioData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-[#070707]/90 backdrop-blur-md border-b border-white/10 py-3.5' : 'py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Brand Monogram */}
            <a
              href="#hero"
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="Aditya Moitra Home"
            >
              <div className="px-2.5 py-1 bg-red-primary text-white font-mono font-black text-xs tracking-wider uppercase group-hover:bg-red-600 transition-colors">
                AM
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm tracking-wider text-white uppercase group-hover:text-red-primary transition-colors">
                  ADITYA MOITRA
                </span>
                <span className="text-[10px] font-mono text-zinc-500 tracking-widest hidden sm:block">
                  CREATOR &bull; DEVELOPER
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-mono tracking-widest uppercase">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`relative py-1 transition-colors ${
                      isActive ? 'text-white font-bold' : 'text-zinc-400 hover:text-white'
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
            <div className="hidden sm:flex items-center gap-3">
              <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest hidden lg:block mr-1">
                WEST BENGAL, IN
              </span>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub (@adityam86)"
                className="inline-flex items-center justify-center p-2 bg-zinc-900 hover:bg-red-primary text-zinc-300 hover:text-white border border-white/10 hover:border-red-primary transition-all duration-200"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Aditya_Moitra_Resume.pdf"
                className="group inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold tracking-wider uppercase rounded-none bg-zinc-900 hover:bg-red-primary text-white border border-white/10 hover:border-red-primary transition-all duration-200"
              >
                <Download className="w-3.5 h-3.5 text-red-primary group-hover:text-white" />
                <span>RESUME</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2 text-xs font-mono font-bold tracking-wider uppercase bg-red-primary hover:bg-red-600 text-white transition-all shadow-[0_0_15px_rgba(229,9,20,0.3)] hover:scale-105 active:scale-95"
              >
                <span>LET&apos;S TALK</span>
              </a>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-zinc-300 hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-red-primary" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 md:hidden bg-[#0A0A0C] border-b border-white/10 p-6 shadow-2xl"
          >
            <div className="flex flex-col gap-4 font-mono text-sm tracking-widest uppercase">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-zinc-300 hover:text-red-primary py-2.5 border-b border-white/5"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500" />
                </a>
              ))}

              <div className="pt-2 flex flex-col gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-zinc-900 border border-white/10 text-zinc-200 hover:text-white font-mono text-xs tracking-wider uppercase"
                >
                  <Github className="w-4 h-4 text-red-primary" />
                  <span>GITHUB PROFILE</span>
                </a>

                <a
                  href={PERSONAL_INFO.resumePath}
                  download="Aditya_Moitra_Resume.pdf"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-zinc-900 border border-white/10 text-white font-mono text-xs tracking-wider uppercase"
                >
                  <Download className="w-4 h-4 text-red-primary" />
                  <span>DOWNLOAD RESUME PDF</span>
                </a>

                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-red-primary text-white font-mono text-xs font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(229,9,20,0.4)]"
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
