'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { Code, Layout, Cpu, Megaphone, Video, ArrowUpRight } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const capabilities = [
    {
      num: "01",
      title: "Web Engineering",
      desc: "Full-stack development using React, Next.js, TypeScript, Tailwind CSS, Node.js and MongoDB with clean architecture."
    },
    {
      num: "02",
      title: "UI/UX Design",
      desc: "Creating high-contrast, responsive, component-driven interfaces with refined typography and micro-interactions."
    },
    {
      num: "03",
      title: "Digital Marketing",
      desc: "Executing Meta Ads campaigns, social promotional creatives, audience targeting, and web analytics at TripMozy."
    },
    {
      num: "04",
      title: "IT Operations",
      desc: "Providing day-to-day hardware/software troubleshooting, technical systems support, and equipment maintenance."
    }
  ];

  return (
    <section id="about" className="relative py-28 sm:py-36 bg-[#0B0B0D] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Marker */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-14 text-xs font-mono uppercase tracking-widest text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-red-primary text-white font-bold">02</span>
            <span className="text-white font-bold tracking-wider">ABOUT // PROFESSIONAL DOSSIER</span>
          </div>
          <div>[ BACKGROUND &amp; CAPABILITIES ]</div>
        </div>

        {/* Headline */}
        <div className="mb-16 max-w-4xl">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white font-sans leading-none">
            A LITTLE <span className="text-red-primary">ABOUT ME.</span>
          </h2>
        </div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Portrait & Credentials Stamp */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative w-full aspect-[4/5] bg-zinc-900 border border-white/15 p-2">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={PERSONAL_INFO.portraitPath}
                  alt="Aditya Moitra"
                  fill
                  className="object-cover object-center filter grayscale hover:grayscale-0 transition-all duration-700"
                  sizes="(max-width: 768px) 100vw, 420px"
                />
              </div>
              <div className="absolute top-4 left-4 px-3 py-1 bg-black/90 border border-white/20 text-xs font-mono text-white">
                ADITYA MOITRA // BCA
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-2 mt-4 font-mono">
              <div className="bg-zinc-950 p-4 border border-white/10 text-center">
                <div className="text-2xl font-black text-white">05+</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">Projects</div>
              </div>
              <div className="bg-zinc-950 p-4 border border-white/10 text-center">
                <div className="text-2xl font-black text-red-primary">2025</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">Graduation</div>
              </div>
              <div className="bg-zinc-950 p-4 border border-white/10 text-center">
                <div className="text-2xl font-black text-white">100%</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">Dedication</div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & 4 Core Capabilities */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* Narrative text */}
            <div className="space-y-6 text-zinc-300 text-base sm:text-lg md:text-xl leading-relaxed mb-12">
              <p className="text-white font-semibold leading-relaxed">
                &ldquo;{PERSONAL_INFO.about.lead}&rdquo;
              </p>
              <p className="text-zinc-400">
                &ldquo;{PERSONAL_INFO.about.p1}&rdquo;
              </p>
              <p className="text-zinc-400">
                &ldquo;{PERSONAL_INFO.about.p2}&rdquo;
              </p>
            </div>

            {/* Capabilities Header */}
            <div className="text-xs font-mono uppercase tracking-widest text-red-primary mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-red-primary" />
              <span>CORE DISCIPLINES</span>
            </div>

            {/* 4 Capabilities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {capabilities.map((cap) => (
                <div
                  key={cap.num}
                  className="bg-zinc-950 p-6 border border-white/10 hover:border-red-primary transition-colors duration-200 group"
                >
                  <div className="text-xs font-mono text-red-primary mb-2">
                    [ {cap.num} ]
                  </div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2 group-hover:text-red-primary transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
