'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Shield, Cpu, Activity } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

export const HoloPortraitFrame: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = -((y - centerY) / centerY) * 12;
    const rotY = ((x - centerX) / centerX) * 12;

    setRotateX(rotX);
    setRotateY(rotY);
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlarePos({ x: 50, y: 50 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[380px] sm:max-w-[440px] aspect-[4/5] [perspective:1200px] cursor-pointer group"
    >
      {/* 3D Animated Card with Tilt */}
      <motion.div
        animate={{
          rotateX,
          rotateY,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="relative w-full h-full rounded-3xl overflow-hidden [transform-style:preserve-3d] shadow-[0_30px_90px_-20px_rgba(168,85,247,0.35)] border border-purple-500/30 bg-[#0A0912]"
      >
        {/* Dynamic Holographic Glare */}
        <div
          className="absolute inset-0 pointer-events-none z-20 opacity-30 group-hover:opacity-60 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(192, 132, 252, 0.4) 0%, rgba(139, 92, 246, 0.1) 40%, transparent 80%)`,
          }}
        />

        {/* Ambient Purple Rim Glow */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-purple-600 via-violet-500 to-indigo-600 opacity-30 blur-xl group-hover:opacity-70 transition-opacity duration-500 -z-10" />

        {/* Authentic Portrait Image */}
        <Image
          src={PERSONAL_INFO.portraitPath}
          alt="Aditya Moitra"
          fill
          priority
          className="object-cover object-top filter contrast-[1.04] brightness-95 group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, 440px"
        />

        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent opacity-90" />

        {/* Futuristic 3D Floating HUD Telemetry Overlay */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-purple-500/30 text-[10px] font-mono text-purple-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>SYS.LIVE // 2026</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-300">
            <Cpu className="w-3 h-3 text-purple-400" />
            <span>DEV.ID #8389</span>
          </div>
        </div>

        {/* Bottom Glass Identity Plaque */}
        <div className="absolute bottom-4 left-4 right-4 z-20 p-4 rounded-2xl bg-[#0F0E18]/85 backdrop-blur-xl border border-purple-500/30 shadow-2xl [transform:translateZ(40px)]">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="text-white font-extrabold text-sm uppercase tracking-wider">
                {PERSONAL_INFO.name}
              </div>
              <div className="text-xs font-mono text-purple-400">
                Web Developer &bull; TripMozy
              </div>
            </div>
            <div className="w-8 h-8 rounded-xl bg-purple-600/30 border border-purple-500/50 flex items-center justify-center text-purple-300">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 pt-2 border-t border-white/10">
            <span>WEST BENGAL, INDIA</span>
            <span className="text-emerald-400">&bull; AVAILABLE FOR ROLES</span>
          </div>
        </div>

        {/* Futuristic Cybernetic Corner Brackets */}
        <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-purple-400/80 rounded-tl pointer-events-none" />
        <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-purple-400/80 rounded-tr pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-purple-400/80 rounded-bl pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-purple-400/80 rounded-br pointer-events-none" />
      </motion.div>
    </div>
  );
};
