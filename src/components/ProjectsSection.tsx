'use client';

import React, { useState } from 'react';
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
  ShoppingBag 
} from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const renderMockup = (project: Project) => {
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
                  <span className="text-red-primary">₹4,500/night</span>
                </div>
                <div className="text-[11px] text-zinc-400 font-sans">Panoramic Himalayan vistas &bull; Organic dining &bull; Direct inquiry</div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="px-3 py-1 bg-red-primary text-white text-[10px] font-mono font-bold">
                    Book Stay
                  </div>
                  <div className="px-2 py-1 bg-black text-zinc-300 text-[10px] font-mono border border-white/10">
                    4.9 &starf; RATED
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-2 border-t border-white/5">
              <span>RESPONSIVE BOOKING SYSTEM</span>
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
                  <div className="text-[10px] text-zinc-400">24/7 Emergency Dispatch</div>
                </div>
                <span className="text-[10px] text-red-primary font-bold">ACTIVE</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-mono">
                <div className="p-2 bg-black border border-white/10">
                  <div className="font-black text-white text-sm">120+</div>
                  Animals Sheltered
                </div>
                <div className="p-2 bg-black border border-white/10">
                  <div className="font-black text-red-primary text-sm">Gaushala</div>
                  Cow Sanctuary
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-2 border-t border-white/5">
              <span>VOLUNTEER &amp; DONATION PLATFORM</span>
              <span className="text-red-primary">&bull; NGO SYSTEM</span>
            </div>
          </div>
        );

      case 'chat':
        return (
          <div className="w-full h-full bg-[#0B0B0C] p-4 flex flex-col justify-between border-b border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2 font-mono">
                <span className="w-2 h-2 bg-red-primary" />
                <span className="text-xs font-bold text-white tracking-wider">CHATBOX MESSENGER</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400">Node &bull; Express</span>
            </div>

            <div className="space-y-2.5 my-auto py-2 font-mono">
              <div className="flex justify-start">
                <div className="max-w-[80%] bg-zinc-900 border border-white/10 p-2.5 text-xs text-zinc-300">
                  How is authentication and database persistence configured?
                </div>
              </div>
              <div className="flex justify-end">
                <div className="max-w-[80%] bg-red-primary p-2.5 text-xs text-white font-medium">
                  Structured with Node.js, Express &amp; MongoDB schemas!
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-zinc-900 border border-white/10 px-3 py-1.5 font-mono text-xs">
              <span className="text-zinc-500 flex-1 truncate">Type a message...</span>
              <Send className="w-3.5 h-3.5 text-red-primary" />
            </div>
          </div>
        );

      case 'browser':
        return (
          <div className="w-full h-full bg-[#0A0A0C] p-4 flex flex-col justify-between border-b border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-red-primary" />
                <span className="text-xs font-bold font-mono text-white tracking-wider">ORGANIQ STORE</span>
              </div>
              <span className="text-[10px] font-mono text-red-primary px-2 py-0.5 bg-red-primary/10 border border-red-primary/30">
                E-Commerce
              </span>
            </div>

            <div className="my-auto py-2.5 grid grid-cols-2 gap-2 font-mono">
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

            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-2 border-t border-white/5">
              <span>MULTI-PAGE FRONTEND</span>
              <span className="text-red-primary">&bull; TAILWIND</span>
            </div>
          </div>
        );

      case 'sports':
        return (
          <div className="w-full h-full bg-[#0C0B0C] p-4 flex flex-col justify-between border-b border-white/10 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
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
                  <div className="text-xs font-bold text-white">Quarter-Final Match</div>
                  <div className="text-[10px] text-zinc-400">Stadium Arena &bull; Live Fixture</div>
                </div>
                <span className="text-xs font-bold text-red-primary">18:00</span>
              </div>
              <div className="p-2 bg-black border border-white/10 flex items-center justify-between text-[10px]">
                <span className="text-zinc-400">Membership Tiers</span>
                <span className="text-white font-bold">MongoDB Integrated</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-2 border-t border-white/5">
              <span>NODE.JS &bull; EXPRESS &bull; MONGODB</span>
              <span className="text-red-primary">&bull; FULL-STACK</span>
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
          <div>[ 5 VERIFIED PRODUCTIONS ]</div>
        </div>

        {/* Section Headline */}
        <div className="mb-16 max-w-4xl">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-normal uppercase tracking-wide text-white leading-[0.95]">
            SELECTED <span className="text-red-primary">PROJECTS.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base font-mono max-w-xl">
            Real-world websites, web applications, and digital platforms engineered with focus on user experience, responsive presentation, and clean code.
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
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#101012] border border-white/10 hover:border-red-primary transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 overflow-hidden group"
            >
              {/* Left Column: Big Mockup Preview */}
              <div className="lg:col-span-7 min-h-[250px] sm:min-h-0 sm:aspect-[16/10] bg-black border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
                {renderMockup(project)}
              </div>

              {/* Right Column: Editorial Information & CTA */}
              <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  {/* Category & Status */}
                  <div className="flex items-center justify-between gap-2 mb-4 font-mono text-xs">
                    <span className="text-red-primary uppercase tracking-widest font-bold">
                      [ {project.number} ] &bull; {project.category}
                    </span>
                    <span className="text-[10px] uppercase px-2 py-0.5 bg-zinc-900 text-zinc-400 border border-white/10">
                      {project.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight font-sans group-hover:text-red-primary transition-colors">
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

                {/* Inspect Action */}
                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-red-primary hover:bg-red-600 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(229,9,20,0.3)] hover:scale-105 active:scale-95"
                  >
                    <Eye className="w-4 h-4" />
                    <span>INSPECT ARCHITECTURE</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <span className="text-xs font-mono text-zinc-500 hidden sm:block">
                    VERIFIED PROJECT
                  </span>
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
