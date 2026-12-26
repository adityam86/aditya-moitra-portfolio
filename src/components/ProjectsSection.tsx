'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { PROJECTS } from '@/data/portfolioData';
import { Project } from '@/types';
import { ProjectModal } from '@/components/ProjectModal';
import { useSound } from '@/components/SoundSystem';
import { SpotlightCard } from '@/components/SpotlightCard';
import {
  Eye,
  ArrowUpRight,
  Github,
  ExternalLink,
} from 'lucide-react';

type FilterTab = 'ALL' | 'LIVE' | 'FULLSTACK' | 'FRONTEND';

const FULLSTACK_KEYWORDS = ['Next.js', 'Node.js', 'Express.js', 'Prisma ORM', 'MySQL', 'MongoDB', 'Mongoose'];

function isFullStackProject(project: Project): boolean {
  return project.technologies.some((tech) => FULLSTACK_KEYWORDS.includes(tech));
}

interface ProjectCardProps {
  project: Project;
  idx: number;
  reducedMotion: boolean | null;
  headerDomain: string;
  headerBadge: string;
  onInspect: (project: Project) => void;
  onHover: () => void;
  onClickSound: () => void;
}

/**
 * Editorial showcase card with scroll-linked image parallax, spotlight frame,
 * click-to-inspect preview viewport, and contextual cursor labels.
 */
const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  idx,
  reducedMotion,
  headerDomain,
  headerBadge,
  onInspect,
  onHover,
  onClickSound,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const imageParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? ['0%', '0%'] : ['-3%', '3%']
  );

  return (
    <motion.div
      ref={cardRef}
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
    >
      <SpotlightCard className="bg-surface border border-bone/10 hover:border-red-primary transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 overflow-hidden group">
        {/* Left Column: Unobstructed Browser Chrome Header + Clean Image Viewport */}
        <div className="lg:col-span-7 flex flex-col bg-background border-b lg:border-b-0 lg:border-r border-bone/10 overflow-hidden">
          {/* Clean Chrome Top Bar Above Image (Zero Logo/UI Overlap) */}
          <div className="px-4 py-2.5 bg-surface-alt border-b border-bone/10 flex items-center justify-between gap-3 font-mono text-[10px]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex items-center gap-1 shrink-0" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-red-primary" />
                <span className="w-2 h-2 rounded-full bg-zinc-700" />
                <span className="w-2 h-2 rounded-full bg-zinc-700" />
              </span>
              <span className="text-bone/80 truncate">
                {headerDomain}
              </span>
            </div>
            <span
              className={`px-2 py-0.5 font-bold uppercase tracking-wider shrink-0 ${
                project.liveUrl && project.liveUrl !== '#'
                  ? 'bg-red-primary text-bone'
                  : 'bg-surface border border-bone/15 text-stone'
              }`}
            >
              {headerBadge}
            </span>
          </div>

          {/* Unobstructed 16:10 Image Viewport (Click anywhere on preview to inspect) */}
          <button
            type="button"
            onMouseEnter={onHover}
            onClick={() => {
              onClickSound();
              onInspect(project);
            }}
            data-cursor="INSPECT"
            aria-label={`Inspect ${project.title} details`}
            className="relative flex-1 w-full min-h-[220px] sm:min-h-[260px] lg:min-h-[340px] aspect-[16/10] bg-background overflow-hidden text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-red-primary"
          >
            {project.imagePath ? (
              <motion.div style={{ y: imageParallaxY }} className="relative w-full h-[108%] -top-[4%]">
                <Image
                  src={project.imagePath}
                  alt={`${project.title} preview`}
                  fill
                  className={`object-cover ${
                    project.mockupType === 'grocery' ? 'object-top' : 'object-center'
                  } group-hover:scale-[1.03] transition-transform duration-700`}
                  sizes="(max-width: 1024px) 100vw, 680px"
                />
              </motion.div>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs font-mono text-stone">
                {project.title}
              </div>
            )}
          </button>

          {/* Clean Editorial Caption Strip Below Image */}
          <div className="px-4 py-2 bg-surface-alt border-t border-bone/10 flex items-center justify-between font-mono text-[10px] text-stone">
            <span className="uppercase tracking-wider truncate">{project.subtitle}</span>
            <span className="text-champagne font-bold shrink-0">PROJECT {project.number}</span>
          </div>
        </div>

        {/* Right Column: Editorial Information & CTAs */}
        <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between">
          <div>
            {/* Category & Status */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 font-mono text-xs">
              <span className="text-red-primary uppercase tracking-widest font-bold">
                [ {project.number} ] &bull; {project.category}
              </span>
              <span className="text-[10px] uppercase px-2 py-0.5 bg-background text-champagne border border-bone/10">
                {project.status}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-2xl sm:text-4xl font-display font-normal text-bone uppercase tracking-wide group-hover:text-red-primary transition-colors">
              {project.title}
            </h3>

            {/* Description */}
            <p className="mt-4 text-sm sm:text-base text-bone/80 leading-relaxed font-sans">
              {project.description}
            </p>

            {/* Technology Stack Pills */}
            <div className="mt-6 flex flex-wrap gap-1.5 font-mono">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 bg-background border border-bone/10 text-xs text-bone/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions: Inspect + Direct Live / GitHub Links */}
          <div className="mt-8 pt-6 border-t border-bone/10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-cursor="INSPECT"
              onMouseEnter={onHover}
              onClick={() => {
                onClickSound();
                onInspect(project);
              }}
              className="inline-flex items-center gap-2 px-5 py-3 bg-red-primary hover:bg-red-accent text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(200,30,43,0.3)] hover:scale-105 active:scale-95"
            >
              <Eye className="w-4 h-4" />
              <span>INSPECT</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {project.liveUrl && project.liveUrl !== '#' && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LIVE"
                onMouseEnter={onHover}
                onClick={onClickSound}
                className="inline-flex items-center gap-2 px-4 py-3 bg-surface-elevated hover:bg-bone hover:text-background text-bone font-mono font-bold text-xs uppercase tracking-wider border border-bone/15 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>LIVE SITE</span>
              </a>
            )}

            {project.playStoreUrl && project.playStoreUrl !== '#' && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="ANDROID"
                onMouseEnter={onHover}
                onClick={onClickSound}
                className="inline-flex items-center gap-2 px-4 py-3 bg-surface-elevated hover:border-red-primary text-champagne hover:text-bone font-mono font-bold text-xs uppercase tracking-wider border border-bone/15 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-red-primary" />
                <span>ANDROID APP</span>
              </a>
            )}

            {project.githubUrl && project.githubUrl !== '#' && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="CODE"
                onMouseEnter={onHover}
                onClick={onClickSound}
                className="inline-flex items-center gap-2 px-4 py-3 bg-background hover:border-red-primary text-stone hover:text-bone font-mono font-bold text-xs uppercase tracking-wider border border-bone/15 transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-red-primary" />
                <span>CODE</span>
              </a>
            )}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterTab>('ALL');
  const reducedMotion = useReducedMotion();
  const { playClick, playHover, playWhoosh } = useSound();

  useEffect(() => {
    const handleOpenProject = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const found = PROJECTS.find((p) => p.id === id);
      if (found) setSelectedProject(found);
    };
    window.addEventListener('portfolio:open-project', handleOpenProject);
    return () => window.removeEventListener('portfolio:open-project', handleOpenProject);
  }, []);

  const filterCounts = useMemo(
    () => ({
      ALL: PROJECTS.length,
      LIVE: PROJECTS.filter((p) => Boolean(p.liveUrl && p.liveUrl !== '#')).length,
      FULLSTACK: PROJECTS.filter(isFullStackProject).length,
      FRONTEND: PROJECTS.filter((p) => !isFullStackProject(p)).length,
    }),
    []
  );

  const visibleProjects = useMemo(() => {
    switch (activeFilter) {
      case 'LIVE':
        return PROJECTS.filter((p) => Boolean(p.liveUrl && p.liveUrl !== '#'));
      case 'FULLSTACK':
        return PROJECTS.filter(isFullStackProject);
      case 'FRONTEND':
        return PROJECTS.filter((p) => !isFullStackProject(p));
      default:
        return PROJECTS;
    }
  }, [activeFilter]);

  const tabs: { key: FilterTab; label: string }[] = [
    { key: 'ALL', label: `ALL [${filterCounts.ALL}]` },
    { key: 'LIVE', label: `LIVE SITES [${filterCounts.LIVE}]` },
    { key: 'FULLSTACK', label: `FULL-STACK [${filterCounts.FULLSTACK}]` },
    { key: 'FRONTEND', label: `FRONTEND [${filterCounts.FRONTEND}]` },
  ];

  const getHeaderDomain = (project: Project) => {
    if (project.liveUrl && project.liveUrl !== '#') {
      return project.liveUrl.replace(/^https?:\/\//, '');
    }
    if (project.githubUrl && project.githubUrl !== '#') {
      return project.githubUrl.replace(/^https?:\/\//, '');
    }
    return project.category.toUpperCase();
  };

  const getHeaderBadge = (project: Project) => {
    if (project.liveUrl && project.liveUrl !== '#') {
      return project.liveUrl.includes('vercel.app') ? 'LIVE VERCEL' : 'LIVE SITE';
    }
    if (project.githubUrl && project.githubUrl !== '#') {
      return 'GITHUB REPO';
    }
    return project.status.toUpperCase();
  };

  return (
    <section id="projects" className="relative py-28 sm:py-36 bg-background border-t border-bone/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Marker */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-bone/10 pb-4 mb-14 text-xs font-mono uppercase tracking-widest text-stone">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-bone font-bold">05</span>
            <span className="text-bone font-bold tracking-wider">WORKS // SELECTED PROJECTS</span>
          </div>
          <div className="text-champagne/80">[ 09 PROJECTS &bull; 07 LIVE DEPLOYMENTS ]</div>
        </div>

        {/* Section Headline & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-3xl overflow-hidden">
            <motion.h2
              initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl md:text-7xl font-display font-normal uppercase tracking-wide text-bone leading-[0.95]"
            >
              SELECTED{' '}
              <span className="font-serif italic text-red-primary font-normal lowercase tracking-normal">
                projects.
              </span>
            </motion.h2>
            <p className="mt-4 text-stone text-sm sm:text-base font-mono max-w-xl">
              Production full-stack applications, live Vercel deployments, and GitHub repositories built with React, Next.js, TypeScript, Node.js, and MongoDB/Prisma.
            </p>
          </div>

          {/* Editorial Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 font-mono text-xs" role="tablist" aria-label="Filter projects by category">
            {tabs.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={playHover}
                  onClick={() => {
                    playWhoosh();
                    setActiveFilter(tab.key);
                  }}
                  className={`relative px-3.5 py-2 border uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'border-red-primary text-bone font-bold shadow-[0_0_15px_rgba(200,30,43,0.35)]'
                      : 'bg-surface border-bone/10 text-stone hover:text-bone hover:border-red-primary/60'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilterBg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-red-primary -z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid with AnimatePresence layout choreography */}
        <motion.div layout={!reducedMotion} className="space-y-12">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                idx={idx}
                reducedMotion={reducedMotion}
                headerDomain={getHeaderDomain(project)}
                headerBadge={getHeaderBadge(project)}
                onInspect={setSelectedProject}
                onHover={playHover}
                onClickSound={playClick}
              />
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
