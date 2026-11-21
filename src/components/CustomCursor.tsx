'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMagnetic, setIsMagnetic] = useState(false);
  const [magneticOffset, setMagneticOffset] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest('button, a, [role="button"]') as HTMLElement | null;

      if (interactiveEl) {
        setIsHovered(true);
        const rect = interactiveEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;
        const distance = Math.hypot(distanceX, distanceY);

        if (distance < 50) {
          setIsMagnetic(true);
          setMagneticOffset({
            x: -distanceX * 0.25,
            y: -distanceY * 0.25,
          });
        } else {
          setIsMagnetic(false);
          setMagneticOffset({ x: 0, y: 0 });
        }
      } else {
        setIsHovered(false);
        setIsMagnetic(false);
        setMagneticOffset({ x: 0, y: 0 });
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer Magnetic Ring - Bold Red Accent */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border pointer-events-none"
        animate={{
          x: mousePosition.x + magneticOffset.x - (isHovered ? 24 : 14),
          y: mousePosition.y + magneticOffset.y - (isHovered ? 24 : 14),
          width: isHovered ? 48 : 28,
          height: isHovered ? 48 : 28,
          backgroundColor: isHovered ? 'rgba(229, 9, 20, 0.15)' : 'transparent',
          borderColor: isHovered ? '#E50914' : 'rgba(255, 255, 255, 0.35)',
          boxShadow: isHovered ? '0 0 16px rgba(229, 9, 20, 0.4)' : 'none',
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 420,
          mass: 0.18,
        }}
      />

      {/* Inner Pinpoint Red Core */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-red-primary shadow-[0_0_8px_rgba(229,9,20,1)] pointer-events-none"
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
          scale: isHovered ? 0.5 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 35,
          stiffness: 500,
          mass: 0.1,
        }}
      />
    </div>
  );
};
