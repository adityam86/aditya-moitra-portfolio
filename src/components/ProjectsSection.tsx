'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PROJECTS } from '@/data/portfolioData';
import { Project } from '@/types';
import { ProjectModal } from '@/components/ProjectModal';
import { useSound } from '@/components/SoundSystem';
import { 
  Eye, 
  ArrowUpRight, 
  Github,
  ExternalLink
} from 'lucide-react';

type FilterTab = 'ALL' | 'LIVE' | 'FULLSTACK' | 'FRONTEND';

const FULLSTACK_KEYWORDS = ['Next.js', 'Node.js', 'Express.js', 'Prisma ORM', 'MySQL', 'MongoDB', 'Mongoose'];

function isFullStackProject(project: Project): boolean {
  return project.technologies.some((tech) => FULLSTACK_KEYWORDS.includes(tech));
}

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterTab>('ALL');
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
    <section id="projects" className="relative py-28 sm:py-36 bg-[#070707] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Marker */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 mb-14 text-xs font-mono uppercase tracking-widest text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-white font-bold">05</span>
            <span className="text-white font-bold tracking-wider">WORKS // SELECTED PROJECTS</span>
          </div>
          <div>[ 08 PROJECTS &bull; 06 LIVE ON VERCEL ]</div>
        </div>

        {/* Section Headline & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-3xl">
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-normal uppercase tracking-wide text-white leading-[0.95]">
              SELECTED <span className="text-red-primary">PROJECTS.</span>
            </h2>
            <p className="mt-4 text-zinc-400 text-sm sm:text-base font-mono max-w-xl">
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
                  className={`px-3.5 py-2 border uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-red-primary border-red-primary text-white font-bold shadow-[0_0_15px_rgba(229,9,20,0.35)]'
                      : 'bg-[#0D0D10] border-white/10 text-zinc-400 hover:text-white hover:border-red-primary/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {visibleProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
              className="bg-[#101012] border border-white/10 hover:border-red-primary transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 overflow-hidden group"
            >
              {/* Left Column: Unobstructed Browser Chrome Header + Clean Image Viewport */}
              <div className="lg:col-span-7 flex flex-col bg-black border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
                {/* Clean Chrome Top Bar Above Image (Zero Logo/UI Overlap) */}
                <div className="px-4 py-2.5 bg-[#0A0A0D] border-b border-white/10 flex items-center justify-between gap-3 font-mono text-[10px]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex items-center gap-1 shrink-0" aria-hidden="true">
                      <span className="w-2 h-2 rounded-full bg-red-primary" />
                      <span className="w-2 h-2 rounded-full bg-zinc-700" />
                      <span className="w-2 h-2 rounded-full bg-zinc-700" />
                    </span>
                    <span className="text-zinc-300 truncate">
                      {getHeaderDomain(project)}
                    </span>
                  </div>
                  <span
                    className={`px-2 py-0.5 font-bold uppercase tracking-wider shrink-0 ${
                      project.liveUrl && project.liveUrl !== '#'
                        ? 'bg-red-primary text-white'
                        : 'bg-zinc-900 border border-white/15 text-zinc-300'
                    }`}
                  >
                    {getHeaderBadge(project)}
                  </span>
                </div>

                {/* Unobstructed 16:10 Image Viewport */}
                <div className="relative flex-1 min-h-[220px] sm:min-h-[260px] lg:min-h-[340px] aspect-[16/10] bg-[#08080A] overflow-hidden">
                  {project.imagePath ? (
                    <Image
                      src={project.imagePath}
                      alt={`${project.title} preview`}
                      fill
                      className={`object-cover ${
                        project.mockupType === 'grocery' ? 'object-top' : 'object-center'
                      } group-hover:scale-[1.03] transition-transform duration-700`}
                      sizes="(max-width: 1024px) 100vw, 680px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs font-mono text-zinc-500">
                      {project.title}
                    </div>
                  )}
                </div>

                {/* Clean Editorial Caption Strip Below Image */}
                <div className="px-4 py-2 bg-[#0A0A0D] border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-zinc-400">
                  <span className="uppercase tracking-wider truncate">{project.subtitle}</span>
                  <span className="text-red-primary font-bold shrink-0">PROJECT {project.number}</span>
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
                    <span className="text-[10px] uppercase px-2 py-0.5 bg-zinc-900 text-zinc-300 border border-white/10">
                      {project.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-4xl font-display font-normal text-white uppercase tracking-wide group-hover:text-red-primary transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed font-sans">
                    {project.description}
                  </p>

                  {/* Technology Stack Pills */}
                  <div className="mt-6 flex flex-wrap gap-1.5 font-mono">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-black border border-white/10 text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions: Inspect + Direct Live / GitHub Links */}
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <button
                    onMouseEnter={playHover}
                    onClick={() => {
                      playClick();
                      setSelectedProject(project);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-red-primary hover:bg-red-600 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(229,9,20,0.3)] hover:scale-105 active:scale-95"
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
                      onMouseEnter={playHover}
                      onClick={playClick}
                      className="inline-flex items-center gap-2 px-4 py-3 bg-zinc-900 hover:bg-white hover:text-black text-white font-mono font-bold text-xs uppercase tracking-wider border border-white/15 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>LIVE SITE</span>
                    </a>
                  )}

                  {project.githubUrl && project.githubUrl !== '#' && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={playHover}
                      onClick={playClick}
                      className="inline-flex items-center gap-2 px-4 py-3 bg-black hover:border-red-primary text-zinc-300 hover:text-white font-mono font-bold text-xs uppercase tracking-wider border border-white/15 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5 text-red-primary" />
                      <span>CODE</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
