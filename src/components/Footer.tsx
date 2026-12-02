'use client';

import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { PERSONAL_INFO, NAV_LINKS } from '@/data/portfolioData';

export const Footer: React.FC = () => {
  const triggerWipe = () => {
    window.dispatchEvent(new CustomEvent('portfolio:section-wipe'));
  };

  const scrollToTop = () => {
    triggerWipe();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-background text-bone border-t border-bone/10 pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Editorial Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-bone/10">
          
          {/* Monogram Brand */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs text-red-primary font-bold">[ AM ]</span>
              <span className="text-xl font-display font-normal uppercase tracking-wider text-bone">
                ADITYA MOITRA
              </span>
            </div>
            <p className="text-xs text-stone font-mono">
              DIGITAL CREATOR &bull; DEVELOPER &bull; TECHNOLOGY ENTHUSIAST
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-mono uppercase tracking-wider text-stone">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={triggerWipe}
                className="hover:text-red-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social & Back to top */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="GITHUB"
              aria-label="GitHub"
              className="p-2.5 bg-surface border border-bone/10 hover:border-red-primary text-bone/80 hover:text-bone transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LINKEDIN"
              aria-label="LinkedIn"
              className="p-2.5 bg-surface border border-bone/10 hover:border-red-primary text-bone/80 hover:text-bone transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="WHATSAPP"
              aria-label="WhatsApp"
              className="p-2.5 bg-surface border border-bone/10 hover:border-red-primary text-bone/80 hover:text-bone transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              data-cursor="EMAIL"
              aria-label="Email"
              className="p-2.5 bg-surface border border-bone/10 hover:border-red-primary text-bone/80 hover:text-bone transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              data-cursor="TOP"
              className="flex items-center gap-2 px-5 py-2.5 bg-surface border border-bone/10 hover:border-red-primary text-xs font-mono text-bone/80 hover:text-bone uppercase tracking-wider transition-all"
              aria-label="Back to top"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5 text-red-primary" />
            </button>
          </div>

        </div>

        {/* Bottom Details Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            &copy; {PERSONAL_INFO.year} {PERSONAL_INFO.name.toUpperCase()}. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-zinc-400">RANIGANJ / WEST BENGAL, INDIA</span>
            <span className="text-zinc-600">&bull;</span>
            <span className="text-red-500">IST (UTC+5:30)</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
