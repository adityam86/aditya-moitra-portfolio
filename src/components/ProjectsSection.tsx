'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PROJECTS } from '@/data/portfolioData';
import { Project } from '@/types';
import { ProjectModal } from '@/components/ProjectModal';
import { 
  Eye, 
  ArrowUpRight, 
  Send, 
  Heart, 
  Hotel, 
  Trophy, 
  ShoppingBag,
  ShoppingBasket,
  Github,
  ExternalLink
} from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const renderPreview = (project: Project) => {
    // Render real downloaded imagery when present (Hill Queen, Ayudar, Blue Eagle Esports)
    if (project.imagePath) {
      return (
        <div className="w-full h-full relative bg-[#0B0B0D] overflow-hidden group-hover:bg-black transition-colors">
          <Image
            src={project.imagePath}
            alt={`${project.title} preview`}
            fill
            className={`object-cover ${project.mockupType === 'grocery' ? 'object-top' : 'object-center'} scale-[1.01] group-hover:scale-105 transition-transform duration-700`}
            sizes="(max-width: 1024px) 100vw, 680px"
          />
          {/* Subtle Top Browser Strip Overlay */}
          <div className="absolute top-0 inset-x-0 p-3 bg-gradient-to-b from-black/85 via-black/40 to-transparent flex items-center justify-between font-mono text-[10px]">
            <span className="px-2.5 py-1 bg-black/80 border border-white/15 text-zinc-200 truncate max-w-[72%]">
              {project.liveUrl
                ? project.liveUrl.replace(/^https?:\/\//, '')
                : project.githubUrl
                ? project.githubUrl.replace(/^https?:\/\//, '')
                : project.category.toUpperCase()}
            </span>
            <span className="px-2 py-0.5 bg-red-primary text-white font-bold uppercase tracking-wider shrink-0">
              {project.liveUrl
                ? project.liveUrl.includes('vercel.app')
                  ? 'LIVE VERCEL'
                  : 'LIVE SITE'
                : project.githubUrl
                ? 'GITHUB REPO'
                : project.status}
            </span>
          </div>
          {/* Bottom Editorial Caption Overlay */}
          <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black via-black/75 to-transparent flex items-center justify-between font-mono text-[10px] text-zinc-300">
            <span className="uppercase tracking-wider">{project.subtitle}</span>
            <span className="text-red-primary font-bold">PROJECT {project.number}</span>
          </div>
        </div>
      );
    }

    switch (project.mockupType) {
      case 'resort':
        return (
          <div className="w-full h-full bg-[#0D0D10] p-4 flex flex-col justify-between border-b border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <Hotel className="w-4 h-4 text-red-primary" />
                <span className="text-xs font-bold font-mono text-white tracking-wider">HILL QUEEN ECO RESORTS</span>
              </div>
              <span className="text-[10px] font-mono text-red-primary px-2 py-0.5 bg-red-primary/10 border border-red-primary/30">
                Hospitality
              </span>
            </div>
            <div className="my-auto py-3">
              <div className="p-4 bg-zinc-900 border border-white/10">
                <div className="flex items-center justify-between text-xs text-white font-mono mb-1">
                  <span className="font-bold">Pine Luxury Cottage</span>
                  <span className="text-red-primary">Murguma, Purulia</span>
                </div>
                <div className="text-[11px] text-zinc-400 font-sans">Ajodhya Hills vistas &bull; Admin Dashboard &bull; Direct WhatsApp enquiry</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-2 border-t border-white/5">
              <span>NEXT.JS &bull; PRISMA &bull; TAILWIND</span>
              <span className="text-red-primary">&bull; LIVE</span>
            </div>
          </div>
        );

      case 'ngo':
        return (
          <div className="w-full h-full bg-[#0E0C0D] p-4 flex flex-col justify-between border-b border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-primary" />
                <span className="text-xs font-bold font-mono text-white tracking-wider">AYUDAR ANIMAL RESCUE</span>
              </div>
              <span className="text-[10px] font-mono text-red-primary px-2 py-0.5 bg-red-primary/10 border border-red-primary/30">
                Rescue &bull; NGO
              </span>
            </div>
            <div className="my-auto py-2.5 space-y-2">
              <div className="p-3 bg-zinc-900 border border-white/10 flex items-center justify-between font-mono">
                <div>
                  <div className="text-xs font-bold text-white">Rescue Reporting Line</div>
                  <div className="text-[10px] text-zinc-400">Raniganj &bull; Asansol &bull; Durgapur</div>
                </div>
                <span className="text-[10px] text-red-primary font-bold">ACTIVE</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-2 border-t border-white/5">
              <span>NEXT.JS &bull; PRISMA &bull; RAZORPAY</span>
              <span className="text-red-primary">&bull; LIVE</span>
            </div>
          </div>
        );

      case 'chat':
        return (
          <div className="w-full h-full bg-[#0B0B0C] p-5 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 font-mono">
                <span className="w-2 h-2 bg-red-primary" />
                <span className="text-xs font-bold text-white tracking-wider">CHATBOX MESSENGER</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400">SOCKET.IO &bull; MYSQL</span>
            </div>

            <div className="space-y-2.5 my-auto py-2 font-mono">
              <div className="flex justify-start">
                <div className="max-w-[85%] bg-zinc-900 border border-white/10 p-3 text-xs text-zinc-300">
                  Real-time messaging with online presence, typing indicators &amp; read receipts?
                </div>
              </div>
              <div className="flex justify-end">
                <div className="max-w-[85%] bg-red-primary p-3 text-xs text-white font-medium">
                  Yes! Powered by React, Socket.IO WebSockets, Express, JWT &amp; MySQL. &#10003;&#10003;
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 bg-zinc-900 border border-white/10 px-3 py-2 font-mono text-xs">
              <span className="text-zinc-400 truncate">client-tau-ashen-85.vercel.app</span>
              <Send className="w-3.5 h-3.5 text-red-primary shrink-0" />
            </div>
          </div>
        );

      case 'grocery':
        return (
          <div className="w-full h-full bg-[#0A0B0D] p-5 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <ShoppingBasket className="w-4 h-4 text-red-primary" />
                <span className="text-xs font-bold font-mono text-white tracking-wider">APNA BAZAR GROCERY</span>
              </div>
              <span className="text-[10px] font-mono text-red-primary px-2 py-0.5 bg-red-primary/10 border border-red-primary/30">
                REDUX &bull; EXPRESS
              </span>
            </div>

            <div className="my-auto py-2.5 grid grid-cols-2 gap-2.5 font-mono">
              <div className="p-3 bg-zinc-900 border border-white/10 text-left">
                <div className="text-[10px] text-zinc-500 mb-1">CATEGORY 01</div>
                <div className="text-xs font-bold text-white">Staples &amp; Grains</div>
                <div className="text-[10px] text-red-primary mt-1">Spices &amp; Masalas</div>
              </div>
              <div className="p-3 bg-zinc-900 border border-white/10 text-left">
                <div className="text-[10px] text-zinc-500 mb-1">CATEGORY 02</div>
                <div className="text-xs font-bold text-white">Dairy &amp; Fresh</div>
                <div className="text-[10px] text-red-primary mt-1">Sweets &amp; Beverages</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-2 border-t border-white/10">
              <span className="truncate">grocery-store-frontend-steel.vercel.app</span>
              <span className="text-red-primary shrink-0">&bull; LIVE</span>
            </div>
          </div>
        );

      case 'browser':
        return (
          <div className="w-full h-full bg-[#0A0A0C] p-5 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-red-primary" />
                <span className="text-xs font-bold font-mono text-white tracking-wider">ORGANIQ STORE</span>
              </div>
              <span className="text-[10px] font-mono text-red-primary px-2 py-0.5 bg-red-primary/10 border border-red-primary/30">
                E-Commerce
              </span>
            </div>

            <div className="my-auto py-2.5 grid grid-cols-2 gap-2.5 font-mono">
              <div className="p-3 bg-zinc-900 border border-white/10 text-left">
                <div className="text-[10px] text-zinc-500 mb-1">HARVEST 01</div>
                <div className="text-xs font-bold text-white">Organic Tea</div>
                <div className="text-[10px] text-red-primary mt-1">Bio-Certified</div>
              </div>
              <div className="p-3 bg-zinc-900 border border-white/10 text-left">
                <div className="text-[10px] text-zinc-500 mb-1">HARVEST 02</div>
                <div className="text-xs font-bold text-white">Pure Honey</div>
                <div className="text-[10px] text-red-primary mt-1">Cold-Pressed</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-2 border-t border-white/10">
              <span>MULTI-PAGE FRONTEND</span>
              <span className="text-red-primary">&bull; TAILWIND</span>
            </div>
          </div>
        );

      case 'sports':
        return (
          <div className="w-full h-full bg-[#0C0B0C] p-5 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-red-primary" />
                <span className="text-xs font-bold font-mono text-white tracking-wider">SPORTS CLUB PORTAL</span>
              </div>
              <span className="text-[10px] font-mono text-red-primary px-2 py-0.5 bg-red-primary/10 border border-red-primary/30">
                Academy
              </span>
            </div>

            <div className="my-auto py-2.5 space-y-2 font-mono">
              <div className="p-3 bg-zinc-900 border border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">Club &amp; Academy Pages</div>
                  <div className="text-[10px] text-zinc-400">Fixtures &bull; Roster &bull; Contact API</div>
                </div>
                <span className="text-xs font-bold text-red-primary">MERN</span>
              </div>
              <div className="p-2.5 bg-black border border-white/10 flex items-center justify-between text-[10px]">
                <span className="text-zinc-400">Backend Structure</span>
                <span className="text-white font-bold">Node.js + MongoDB Ready</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-2 border-t border-white/10">
              <span>NODE.JS &bull; EXPRESS &bull; MONGODB</span>
              <span className="text-red-primary">&bull; ARCHITECTURE</span>
            </div>
          </div>
        );

      default:
        return null;
    }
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
          <div>[ 08 PROJECTS &bull; GITHUB &amp; VERCEL ]</div>
        </div>

        {/* Section Headline */}
        <div className="mb-16 max-w-4xl">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-normal uppercase tracking-wide text-white leading-[0.95]">
            SELECTED <span className="text-red-primary">PROJECTS.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base font-mono max-w-xl">
            Production full-stack applications, live Vercel deployments, and GitHub repositories built with React, Next.js, TypeScript, Node.js, and MongoDB/Prisma.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.08, 0.35) }}
              className="bg-[#101012] border border-white/10 hover:border-red-primary transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 overflow-hidden group"
            >
              {/* Left Column: Real Project Image or Interactive Mockup */}
              <div className="lg:col-span-7 min-h-[250px] sm:min-h-0 sm:aspect-[16/10] bg-black border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden relative">
                {renderPreview(project)}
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
                    onClick={() => setSelectedProject(project)}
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
