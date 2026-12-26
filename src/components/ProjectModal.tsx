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
          className="relative z-10 w-full max-w-3xl bg-surface border border-bone/20 overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-bone/10 flex items-start justify-between gap-4 bg-surface-alt">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2 font-mono text-xs">
                <span className="px-2.5 py-0.5 bg-red-primary text-bone font-bold">
                  PROJECT {project.number}
                </span>
                <span className="text-stone uppercase">
                  {project.category}
                </span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-display font-normal text-bone uppercase tracking-wide">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-champagne mt-1 font-mono">
                {project.subtitle}
              </p>
            </div>

            <button
              onMouseEnter={playHover}
              onClick={() => {
                playClick();
                onClose();
              }}
              className="p-2 bg-background hover:bg-red-primary text-stone hover:text-white transition-colors border border-bone/15 shrink-0"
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
              <p className="text-sm sm:text-base text-bone/85 leading-relaxed font-sans">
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
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-bone/85 bg-surface-alt p-3 border border-bone/10"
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
                <span>Technology Stack &amp; Usage</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-surface-alt text-bone/90 border border-bone/10 text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.techDetails && project.techDetails.length > 0 && (
                <ul className="mt-4 space-y-1.5 font-sans">
                  {project.techDetails.map((detail) => (
                    <li
                      key={detail.name}
                      className="text-xs text-stone leading-relaxed bg-surface-alt px-3 py-2 border border-bone/10"
                    >
                      <span className="font-mono font-semibold text-bone">{detail.name}:</span>{' '}
                      <span>{detail.purpose}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Verified Link Status */}
            {!hasGithub && !hasLive && !project.playStoreUrl && (
              <div className="p-4 bg-surface-alt border border-bone/10 text-xs text-stone flex flex-col gap-1 font-mono">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-bone font-bold">STATUS: {project.status.toUpperCase()}</span>
                  <span className="text-red-primary">[ LINKS PENDING ]</span>
                </div>
                <p className="text-[11px] text-stone/80">
                  Public preview and repository links for this project have not been published yet.
                </p>
              </div>
            )}

          </div>

          {/* Footer */}
          <div className="p-6 border-t border-bone/10 bg-surface-alt flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <span className="text-stone">ADITYA MOITRA // 2026 ARCHIVE</span>

            <div className="flex flex-wrap items-center gap-3">
              {hasGithub ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CODE"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-elevated text-bone/85 hover:text-bone border border-bone/15 transition-colors uppercase"
                >
                  <Github className="w-3.5 h-3.5 text-red-primary" />
                  <span>Source Code</span>
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-surface/50 text-stone/70 border border-bone/5 uppercase cursor-not-allowed"
                >
                  <Github className="w-3.5 h-3.5 text-stone/50" />
                  <span>Source Private</span>
                </span>
              )}

              {project.playStoreUrl && project.playStoreUrl !== '#' && (
                <a
                  href={project.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="ANDROID"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-surface hover:border-red-primary text-champagne hover:text-bone border border-bone/15 transition-colors uppercase"
                >
                  <span>Android Testing</span>
                  <ExternalLink className="w-3.5 h-3.5 text-red-primary" />
                </a>
              )}

              {hasLive ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LIVE"
                  className="inline-flex items-center gap-2 px-5 py-2 bg-red-primary hover:bg-red-accent text-white font-bold transition-all uppercase shadow-[0_0_15px_rgba(200,30,43,0.4)]"
                >
                  <span>Live View</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex items-center gap-2 px-5 py-2 bg-surface/50 text-stone/70 border border-bone/5 uppercase cursor-not-allowed"
                >
                  <span>Live Link Pending</span>
                  <ExternalLink className="w-3.5 h-3.5 text-stone/50" />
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
