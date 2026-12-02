'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  const springX = useSpring(cursorX, { damping: 28, stiffness: 420, mass: 0.18 });
  const springY = useSpring(cursorY, { damping: 28, stiffness: 420, mass: 0.18 });
  const dotSpringX = useSpring(dotX, { damping: 38, stiffness: 520, mass: 0.08 });
  const dotSpringY = useSpring(dotY, { damping: 38, stiffness: 520, mass: 0.08 });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const labelledEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target?.closest('button, a, [role="button"]') as HTMLElement | null;

      const label = labelledEl?.getAttribute('data-cursor') || null;
      setCursorLabel(label);

      const activeEl = labelledEl || interactiveEl;
      if (activeEl) {
        setIsHovered(true);
        const rect = activeEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const dist = Math.hypot(dx, dy);

        // Subtle magnetic pull on compact interactive elements
        if (!label && dist < 50) {
          cursorX.set(e.clientX - dx * 0.2);
          cursorY.set(e.clientY - dy * 0.2);
        } else {
          cursorX.set(e.clientX);
          cursorY.set(e.clientY);
        }
      } else {
        setIsHovered(false);
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
      }

      dotX.set(e.clientX - 3);
      dotY.set(e.clientY - 3);
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY, dotX, dotY, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Contextual Pill OR Outer Magnetic Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none flex items-center justify-center"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <AnimatePresence mode="wait">
          {cursorLabel ? (
            <motion.div
              key={cursorLabel}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.14 }}
              className="px-2.5 py-1 bg-red-primary text-bone font-mono font-bold text-[10px] tracking-widest uppercase shadow-[0_0_20px_rgba(200,30,43,0.65)] border border-champagne/40 whitespace-nowrap"
            >
              {cursorLabel} &rarr;
            </motion.div>
          ) : (
            <motion.div
              key="ring"
              animate={{
                width: isHovered ? 44 : 26,
                height: isHovered ? 44 : 26,
                backgroundColor: isHovered ? 'rgba(200, 30, 43, 0.14)' : 'transparent',
                borderColor: isHovered ? '#C81E2B' : 'rgba(236, 232, 225, 0.32)',
                boxShadow: isHovered ? '0 0 16px rgba(200, 30, 43, 0.42)' : 'none',
              }}
              transition={{ duration: 0.16 }}
              className="rounded-full border"
            />
          )}
        </AnimatePresence>
      </motion.div>

      {/* Inner Pinpoint Red Core Dot (hidden when badge pill is active) */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-red-primary shadow-[0_0_8px_rgba(200,30,43,1)] pointer-events-none"
        style={{ x: dotSpringX, y: dotSpringY }}
        animate={{
          opacity: cursorLabel ? 0 : 1,
          scale: isHovered ? 0.5 : 1,
        }}
        transition={{ duration: 0.12 }}
      />
    </div>
  );
};
