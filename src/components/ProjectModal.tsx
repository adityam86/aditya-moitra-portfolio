'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Layers, Cpu } from 'lucide-react';
import { Project } from '@/types';
import { useSound } from '@/components/SoundSystem';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { playClick, playHover } = useSound();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const hasGithub = Boolean(project?.githubUrl && project.githubUrl !== '#');
  const hasLive = Boolean(project?.liveUrl && project.liveUrl !== '#');

  return (
    <AnimatePresence>
      {project && (
        <div
          key={project.id}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto"
        >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window - Editorial Black & Red */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 w-full max-w-3xl bg-[#0C0C0E] border border-white/20 overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-white/10 flex items-start justify-between gap-4 bg-zinc-950">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2 font-mono text-xs">
                <span className="px-2.5 py-0.5 bg-red-primary text-white font-bold">
                  PROJECT {project.number}
                </span>
                <span className="text-zinc-400 uppercase">
                  {project.category}
                </span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-display font-normal text-white uppercase tracking-wide">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-red-primary mt-1 font-mono">
                {project.subtitle}
              </p>
            </div>

            <button
              onMouseEnter={playHover}
              onClick={() => {
                playClick();
                onClose();
              }}
              className="p-2 bg-zinc-900 hover:bg-red-primary text-zinc-400 hover:text-white transition-colors border border-white/10 shrink-0"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
            
            {/* Overview */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-red-primary mb-2 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                <span>Project Architectural Overview</span>
              </h4>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans">
                {project.longDescription}
              </p>
            </div>

            {/* Features */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-red-primary mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Engineered Features &amp; Deliverables</span>
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-sans">
                {project.features.map((feat, fIdx) => (
                  <li
                    key={fIdx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 bg-zinc-950 p-3 border border-white/10"
                  >
                    <span className="w-1.5 h-1.5 bg-red-primary shrink-0 mt-2" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-red-primary mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                <span>Technology Stack</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-zinc-900 text-zinc-200 border border-white/10 text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Verified Link Status */}
            {(!hasGithub || !hasLive) && (
              <div className="p-4 bg-zinc-950 border border-white/10 text-xs text-zinc-400 flex flex-col gap-1 font-mono">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-white font-bold">STATUS: {project.status.toUpperCase()}</span>
                  <span className="text-red-primary">[ LINKS NOT PUBLISHED YET ]</span>
                </div>
                <p className="text-[11px] text-zinc-500">
                  External live preview and repository links have not been attached yet and can be configured in <code className="text-red-primary">src/data/portfolioData.ts</code>.
                </p>
              </div>
            )}

          </div>

          {/* Footer */}
          <div className="p-6 border-t border-white/10 bg-zinc-950 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <span className="text-zinc-500">ADITYA MOITRA // 2026 ARCHIVE</span>

            <div className="flex flex-wrap items-center gap-3">
              {hasGithub ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CODE"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-white/10 transition-colors uppercase"
                >
                  <Github className="w-3.5 h-3.5 text-red-primary" />
                  <span>Source Code</span>
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900/50 text-zinc-500 border border-white/5 uppercase cursor-not-allowed"
                >
                  <Github className="w-3.5 h-3.5 text-zinc-600" />
                  <span>Source Pending</span>
                </span>
              )}

              {hasLive ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LIVE"
                  className="inline-flex items-center gap-2 px-5 py-2 bg-red-primary hover:bg-red-accent text-white font-bold transition-all uppercase shadow-[0_0_15px_rgba(229,9,20,0.4)]"
                >
                  <span>Live View</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex items-center gap-2 px-5 py-2 bg-zinc-900/50 text-zinc-500 border border-white/5 uppercase cursor-not-allowed"
                >
                  <span>Live Link Pending</span>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-600" />
                </span>
              )}
            </div>
          </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
