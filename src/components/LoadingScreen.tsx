'use client';

import React, { useEffect, useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 3D Crimson, Scarlet & White Particle Tunnel Flight
function RedParticleTunnelScene({ progress }: { progress: number }) {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 2200;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const cVividRed = new THREE.Color('#E50914');
    const cDeepCrimson = new THREE.Color('#991B1B');
    const cBrightScarlet = new THREE.Color('#EF4444');
    const cWhite = new THREE.Color('#FFFFFF');
    const cEmber = new THREE.Color('#FCA5A5');

    for (let i = 0; i < count; i++) {
      // Cylinder distribution along Z-axis (tunnel)
      const radius = 2.4 + Math.random() * 3.2;
      const angle = Math.random() * Math.PI * 2;
      const z = (Math.random() - 0.5) * 90; // Tunnel length

      pos[i * 3] = radius * Math.cos(angle);
      pos[i * 3 + 1] = radius * Math.sin(angle);
      pos[i * 3 + 2] = z;

      // Color gradation (vivid red, scarlet, deep crimson, and glistening white stars)
      const rand = Math.random();
      const mixed =
        rand > 0.82
          ? cWhite
          : rand > 0.58
          ? cVividRed
          : rand > 0.35
          ? cBrightScarlet
          : rand > 0.15
          ? cDeepCrimson
          : cEmber;

      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    // Rotate tunnel gently with smooth acceleration as progress advances
    const speedMultiplier = 1 + (progress / 100) * 1.6;
    pointsRef.current.rotation.z += delta * 0.35 * speedMultiplier;

    // Camera flight through tunnel towards singularity at z = -32
    const targetZ = THREE.MathUtils.lerp(22, -32, progress / 100);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.12);
    // Subtle cinematic banking
    state.camera.rotation.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.04;
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.065}
          vertexColors
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Glowing Singularity at the far end of the particle tunnel */}
      <mesh position={[0, 0, -34]}>
        <sphereGeometry args={[1.4, 32, 32]} />
        <meshBasicMaterial color="#E50914" />
      </mesh>
      <pointLight position={[0, 0, -33]} intensity={5} color="#E50914" distance={35} />
    </group>
  );
}

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(1);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setProgress(100);
      setIsDone(true);
      onComplete();
      return;
    }

    const duration = 2400; // Cinematic 2.4s for deep tunnel immersion 1% -> 100%
    const intervalTime = 20;
    const steps = duration / intervalTime;
    let currentStep = 1;

    const timer = setInterval(() => {
      currentStep++;
      const nextProgress = Math.max(1, Math.min(Math.round((currentStep / steps) * 100), 100));
      setProgress(nextProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setIsDone(true);
          setTimeout(onComplete, 600);
        }, 250);
      }
    }, intervalTime);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        clearInterval(timer);
        setIsDone(true);
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="cinematic-particle-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070707] text-white overflow-hidden select-none"
        >
          {/* 3D Flying Red Particle Tunnel Canvas */}
          <div className="absolute inset-0 pointer-events-none">
            <Canvas
              camera={{ position: [0, 0, 22], fov: 65 }}
              gl={{ antialias: true, alpha: true }}
            >
              <RedParticleTunnelScene progress={progress} />
            </Canvas>
          </div>

          {/* Vignette & Depth Mask */}
          <div className="absolute inset-0 bg-radial-vignette opacity-70 pointer-events-none" />

          {/* Subtle Ambient Lighting */}
          <div className="absolute w-[600px] h-[600px] rounded-full bg-red-primary/10 blur-[150px] pointer-events-none" />

          {/* Center Brand Identity & Progress Overlay */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 pointer-events-none">
            {/* Top Pill: PORTFOLIO / 2026 */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs tracking-[0.25em] text-red-primary uppercase font-mono shadow-[0_0_25px_rgba(229,9,20,0.25)]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-primary animate-pulse" />
              PORTFOLIO / 2026
            </motion.div>

            {/* Main Headline: ADITYA MOITRA */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-normal tracking-wide uppercase mb-8 text-white drop-shadow-[0_10px_40px_rgba(0,0,0,0.95)]"
            >
              ADITYA MOITRA
            </motion.h1>

            {/* Progress Bar & Percentage: 1% to 100% */}
            <div className="w-full max-w-[260px] sm:max-w-[384px] flex flex-col items-center gap-3">
              {/* Thin Animated Glowing Progress Line */}
              <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative shadow-[0_0_10px_rgba(0,0,0,0.8)]">
                <motion.div
                  className="h-full bg-gradient-to-r from-red-primary via-red-accent to-white shadow-[0_0_15px_rgba(229,9,20,0.9)]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'linear' }}
                />
              </div>

              {/* Numeric Percentage & Status */}
              <div className="w-full flex justify-between items-center text-xs font-mono text-zinc-400">
                <span className="tracking-widest uppercase">TUNNEL FLIGHT SPEED</span>
                <span className="text-red-primary font-bold text-sm tabular-nums">{progress}%</span>
              </div>
            </div>
          </div>

          {/* Singularity Arrival Flash on Complete */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: progress >= 98 ? 0.75 : 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 bg-white pointer-events-none"
          />

          {/* Quick Skip for accessibility */}
          <button
            onClick={() => {
              setIsDone(true);
              onComplete();
            }}
            className="absolute bottom-8 text-xs font-mono text-zinc-500 hover:text-white transition-colors uppercase tracking-widest px-4 py-2 pointer-events-auto"
          >
            Press [Esc] to skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
