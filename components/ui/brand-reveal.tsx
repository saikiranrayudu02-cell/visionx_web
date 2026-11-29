'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const STATUS_STAGES = [
  'INITIALIZING STUDIO CORE',
  'CALIBRATING 3D & AI PIPELINE',
  'SYSTEM READY',
] as const;

export function BrandReveal() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);

  const dismiss = useCallback(() => {
    setVisible(false);
    try {
      sessionStorage.setItem('tg_v2_reveal_played', 'true');
    } catch {
      // Ignore session storage write errors (e.g. private browsing)
    }
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const hasPlayed = sessionStorage.getItem('tg_v2_reveal_played');
    if (hasPlayed) return;

    const startDelay = setTimeout(() => {
      setVisible(true);
    }, 0);

    const duration = 2100;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const raw = Math.min(elapsed / duration, 1);
      // Cubic ease-out for crisp, accelerating-then-settling counter
      const eased = 1 - Math.pow(1 - raw, 3);
      const pct = Math.round(eased * 100);

      setProgress(pct);
      if (pct >= 85) {
        setStageIndex(2);
      } else if (pct >= 38) {
        setStageIndex(1);
      }

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const hideTimer = setTimeout(() => {
      dismiss();
    }, 2350);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(startDelay);
      clearTimeout(hideTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-reveal-curtain"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          style={{ clipPath: 'inset(0 0 0% 0)' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] select-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Architectural Blueprint Micro-Grid */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage: 'radial-gradient(circle at center, black 35%, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 80%)',
            }}
          />

          {/* Subtle Ambient Radial Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(182,255,0,0.12)_0%,rgba(23,38,0,0.08)_45%,transparent_75%)] blur-2xl pointer-events-none"
          />

          {/* Sweeping Laser Scanline */}
          <motion.div
            initial={{ top: '-10%', opacity: 0 }}
            animate={{ top: ['0%', '100%'], opacity: [0, 0.45, 0] }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
            className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#B6FF00] to-transparent pointer-events-none"
          />

          {/* Top Telemetry Bar */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="absolute top-6 left-6 right-6 sm:top-8 sm:left-10 sm:right-10 flex items-center justify-between text-[10px] font-mono tracking-[0.22em] text-[#929292] uppercase"
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B6FF00] animate-pulse" />
              <span>TECHIEGUYS.IN</span>
            </div>
            <span className="hidden sm:inline text-[#666666]">DIGITAL TECHNOLOGY STUDIO</span>
            <span>V2.0 // AI-NATIVE</span>
          </motion.div>

          {/* Center Core: Orbital HUD + TG Emblem + Masked Wordmark */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Orbital Emblem Container */}
            <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center mb-6">
              {/* Outer Rotating Precision SVG Ring */}
              <motion.svg
                viewBox="0 0 140 140"
                className="absolute inset-0 w-full h-full"
                initial={{ opacity: 0, rotate: -60, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 120, scale: 1 }}
                transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <circle
                  cx="70"
                  cy="70"
                  r="66"
                  fill="none"
                  stroke="#242424"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="70"
                  cy="70"
                  r="66"
                  fill="none"
                  stroke="#B6FF00"
                  strokeWidth="1.5"
                  strokeDasharray="55 360"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* Inner Counter-Rotating Arc Ring */}
              <motion.svg
                viewBox="0 0 140 140"
                className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)]"
                initial={{ opacity: 0, rotate: 90 }}
                animate={{ opacity: 0.7, rotate: -90 }}
                transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <circle
                  cx="70"
                  cy="70"
                  r="60"
                  fill="none"
                  stroke="#353535"
                  strokeWidth="0.75"
                />
                <circle
                  cx="70"
                  cy="70"
                  r="60"
                  fill="none"
                  stroke="#00DC82"
                  strokeWidth="1.25"
                  strokeDasharray="24 350"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* TG Logo Reveal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75, filter: 'blur(12px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center"
              >
                <div className="absolute inset-0 rounded-full bg-[#B6FF00]/15 blur-xl" />
                <Image
                  src="/icon-192.png"
                  alt="TechieGuys"
                  width={76}
                  height={76}
                  priority
                  className="object-contain relative z-10 drop-shadow-[0_0_24px_rgba(182,255,0,0.35)]"
                />
              </motion.div>
            </div>

            {/* Masked Kinetic Wordmark */}
            <div className="overflow-hidden py-1">
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-center"
              >
                <span className="text-2xl sm:text-3xl font-extrabold tracking-[0.28em] text-[#F5F5F5]">
                  TECHIE<span className="text-[#B6FF00]">GUYS</span>
                </span>
              </motion.div>
            </div>

            {/* Dynamic Status & Progress Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mt-5 flex flex-col items-center w-64 sm:w-72"
            >
              {/* Razor-Sharp 1px Progress Track */}
              <div className="w-full h-[2px] bg-[#161616] rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-[#00DC82] via-[#B6FF00] to-[#CCFF40] transition-[width] duration-75 ease-out shadow-[0_0_12px_rgba(182,255,0,0.6)]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="w-full flex items-center justify-between mt-2.5 text-[10px] font-mono tracking-[0.18em] uppercase">
                <span className="text-[#929292]">{STATUS_STAGES[stageIndex]}</span>
                <span className="text-[#B6FF00] tabular-nums font-semibold">
                  {String(progress).padStart(3, '0')}%
                </span>
              </div>
            </motion.div>
          </div>

          {/* Bottom Architectural Footer & Skip Action */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-10 sm:right-10 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] text-[#666666] uppercase"
          >
            <span>DESIGN / DEVELOPMENT / INTELLIGENCE</span>
            <button
              type="button"
              onClick={dismiss}
              className="text-[#929292] hover:text-[#B6FF00] transition-colors cursor-pointer pointer-events-auto px-2 py-1 border border-[#242424] hover:border-[#B6FF00]/40 rounded bg-[#111111]/80"
            >
              Skip [ESC]
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
