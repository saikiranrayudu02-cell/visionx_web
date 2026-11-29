'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export function BrandReveal() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Respect reduced motion preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Check if opening sequence has already played in this browser session
    const hasPlayed = sessionStorage.getItem('tg_v2_reveal_played');
    if (hasPlayed) return;

    const showTimer = setTimeout(() => {
      setVisible(true);
    }, 0);

    const hideTimer = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('tg_v2_reveal_played', 'true');
      } catch {
        // Ignore session storage write errors (e.g. private browsing)
      }
    }, 1800);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-reveal-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-[#050505] pointer-events-none select-none"
        >
          {/* Subtle Electric Lime Horizon Line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.6 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute h-[1px] w-48 bg-gradient-to-r from-transparent via-[#B6FF00] to-transparent"
          />

          {/* TG Emblem Reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-24 h-24 mb-4 flex items-center justify-center"
          >
            <div className="absolute inset-0 rounded-full bg-[#B6FF00]/10 blur-xl animate-pulse" />
            <Image
              src="/icon-192.png"
              alt="TechieGuys"
              width={80}
              height={80}
              priority
              className="object-contain relative z-10 drop-shadow-[0_0_20px_rgba(182,255,0,0.3)]"
            />
          </motion.div>

          {/* Typography Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 text-center"
          >
            <span className="text-xl font-extrabold tracking-[0.25em] text-[#F5F5F5]">
              TECHIE<span className="text-[#B6FF00]">GUYS</span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 0.4, delay: 0.9 }}
            className="text-[10px] tracking-[0.3em] uppercase text-[#929292] mt-2 font-mono"
          >
            STUDIO / INTELLIGENCE
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

