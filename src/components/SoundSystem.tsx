'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface SoundContextType {
  isMuted: boolean;
  toggleMute: () => void;
  playHover: () => void;
  playClick: () => void;
  playWhoosh: () => void;
}

const SoundContext = createContext<SoundContextType>({
  isMuted: true,
  toggleMute: () => {},
  playHover: () => {},
  playClick: () => {},
  playWhoosh: () => {},
});

export const useSound = () => useContext(SoundContext);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Disabled (muted) by default as strictly required by prompt
  const [isMuted, setIsMuted] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getAudioContext = () => {
    if (!audioCtxRef.current && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const toggleMute = () => {
    const nextState = !isMuted;
    setIsMuted(nextState);
    if (!nextState) {
      const ctx = getAudioContext();
      if (ctx) {
        playClick();
      }
    }
  };

  // Subtle futuristic hover chirp (soft sine wave, 40ms)
  const playHover = () => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch (e) {
      // Audio fallback safety
    }
  };

  // Crisp mechanical tactile click (sine decay, 50ms)
  const playClick = () => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) {
      // Audio fallback safety
    }
  };

  // Smooth filtered whoosh for carousel/navigation
  const playWhoosh = () => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (e) {
      // Audio fallback safety
    }
  };

  return (
    <SoundContext.Provider value={{ isMuted, toggleMute, playHover, playClick, playWhoosh }}>
      {children}

      {/* Floating User-Controlled Audio Toggle Pill */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={toggleMute}
          className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full glass-panel border transition-all duration-300 shadow-2xl ${
            !isMuted
              ? 'bg-purple-600/30 border-purple-400 text-purple-200 shadow-[0_0_20px_rgba(168,85,247,0.5)]'
              : 'border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
          }`}
          aria-label={isMuted ? 'Enable Sound Design' : 'Mute Sound Design'}
          title={isMuted ? 'Sound: Muted (Click to enable)' : 'Sound: Enabled (Click to mute)'}
        >
          {isMuted ? (
            <>
              <VolumeX className="w-4 h-4 text-zinc-500" />
              <span className="text-[11px] font-mono uppercase tracking-wider hidden sm:inline">
                AUDIO: OFF
              </span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-purple-400 animate-pulse" />
              <span className="text-[11px] font-mono uppercase tracking-wider text-purple-200 hidden sm:inline">
                AUDIO: ON
              </span>
            </>
          )}
        </button>
      </div>
    </SoundContext.Provider>
  );
};
