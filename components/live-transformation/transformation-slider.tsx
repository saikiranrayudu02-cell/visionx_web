'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';
import { BeforeWebsite } from './before-website';
import { AfterWebsite } from './after-website';

interface TransformationSliderProps {
  /** Ref that exposes current slider position (0–1) to parent / Three.js scene */
  sliderPositionRef: React.RefObject<number>;
}

export function TransformationSlider({ sliderPositionRef }: TransformationSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const hasInteracted = useRef(false);
  const demoRan = useRef(false);
  const rafId = useRef<number>(0);

  const [sliderPercent, setSliderPercent] = useState(50);
  const [showHint, setShowHint] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Update the shared ref whenever slider changes
  useEffect(() => {
    if (sliderPositionRef && 'current' in sliderPositionRef) {
      (sliderPositionRef as React.MutableRefObject<number>).current = sliderPercent / 100;
    }
  }, [sliderPercent, sliderPositionRef]);

  // ─── First-load auto-demo: 50% → 35% → 65% → 50% ───
  useEffect(() => {
    if (!isInView || demoRan.current || hasInteracted.current || reducedMotion) return;
    demoRan.current = true;

    const steps = [
      { target: 35, delay: 600 },
      { target: 65, delay: 1200 },
      { target: 50, delay: 1800 },
    ];

    const timeouts: NodeJS.Timeout[] = [];
    steps.forEach(({ target, delay }) => {
      const t = setTimeout(() => {
        if (!hasInteracted.current) {
          setSliderPercent(target);
        }
      }, delay);
      timeouts.push(t);
    });

    return () => timeouts.forEach(clearTimeout);
  }, [isInView, reducedMotion]);

  // ─── Pointer / Touch drag logic ───
  const updateSlider = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPercent(percent);
  }, []);

  const handleStart = useCallback((clientX: number) => {
    isDragging.current = true;
    hasInteracted.current = true;
    setShowHint(false);
    updateSlider(clientX);
  }, [updateSlider]);

  const handleMove = useCallback((clientX: number) => {
    if (!isDragging.current) return;
    cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      updateSlider(clientX);
    });
  }, [updateSlider]);

  const handleEnd = useCallback(() => {
    isDragging.current = false;
  }, []);

  // Attach global listeners for move/end to allow dragging beyond the container
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const onTouchMove = (e: TouchEvent) => {
      if (isDragging.current) {
        e.preventDefault();
        handleMove(e.touches[0].clientX);
      }
    };
    const onEnd = () => handleEnd();

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onEnd);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
      cancelAnimationFrame(rafId.current);
    };
  }, [handleMove, handleEnd]);

  // ─── Desktop parallax tilt ───
  const handleParallax = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window === 'undefined' || window.innerWidth < 768) return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${x * 2.5}deg) rotateX(${-y * 2}deg)`;
  }, []);

  const resetParallax = useCallback(() => {
    const el = containerRef.current;
    if (el) el.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-4xl mx-auto"
    >
      {/* Labels */}
      <div className="flex justify-between items-center mb-4 px-1">
        <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-neutral-500">
          Before
        </span>
        <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-blue-400">
          After — Techie Guys
        </span>
      </div>

      {/* Browser Frame */}
      <div
        className="rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950/50 shadow-2xl shadow-black/40"
        style={{ transition: 'transform 0.15s ease-out' }}
        onMouseMove={!reducedMotion ? handleParallax : undefined}
        onMouseLeave={!reducedMotion ? resetParallax : undefined}
      >
        {/* Browser Header */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900/80 border-b border-zinc-800">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
          </div>
          <div className="flex-1 mx-3">
            <div className="bg-zinc-800 rounded-md px-3 py-1 text-[10px] text-zinc-500 font-mono text-center max-w-50 mx-auto">
              techieguys-preview
            </div>
          </div>
        </div>

        {/* Comparison Stage */}
        <div
          ref={containerRef}
          className="relative w-full aspect-16/11 sm:aspect-16/10 cursor-grab select-none overflow-hidden"
          onMouseDown={(e) => handleStart(e.clientX)}
          onTouchStart={(e) => handleStart(e.touches[0].clientX)}
          role="slider"
          aria-label="Drag to compare before and after website designs"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(sliderPercent)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              hasInteracted.current = true;
              setShowHint(false);
              setSliderPercent((p) => Math.max(0, p - 2));
            }
            if (e.key === 'ArrowRight') {
              hasInteracted.current = true;
              setShowHint(false);
              setSliderPercent((p) => Math.min(100, p + 2));
            }
          }}
        >
          {/* BEFORE — full width underneath */}
          <div className="absolute inset-0 z-10">
            <BeforeWebsite />
          </div>

          {/* AFTER — clipped from the right by slider position */}
          <div
            className="absolute inset-0 z-20"
            style={{ clipPath: `inset(0 0 0 ${sliderPercent}%)` }}
          >
            <AfterWebsite />
          </div>

          {/* Slider Handle */}
          <div
            ref={sliderRef}
            className="absolute top-0 bottom-0 z-30 flex items-center justify-center"
            style={{
              left: `${sliderPercent}%`,
              transform: 'translateX(-50%)',
              transition: isDragging.current ? 'none' : 'left 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Vertical line */}
            <div className="absolute inset-y-0 w-0.5 bg-white/80 shadow-[0_0_12px_rgba(59,130,246,0.5)]" />

            {/* Glow sweep */}
            <div
              className="absolute inset-y-0 w-8 pointer-events-none slider-glow-sweep"
              style={{ transform: 'translateX(-50%)' }}
            />

            {/* Handle grip */}
            <div className="relative z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-zinc-900 border-2 border-white/80 shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center justify-center cursor-grab">
              <MoveHorizontal className="w-4 h-4 text-white/90" />
            </div>

            {/* Arrow indicators */}
            <div className="absolute -left-6 top-1/2 -translate-y-1/2 text-[10px] text-white/40 hidden sm:block">◀</div>
            <div className="absolute -right-6 top-1/2 -translate-y-1/2 text-[10px] text-white/40 hidden sm:block">▶</div>
          </div>
        </div>
      </div>

      {/* Interaction Hint */}
      {showHint && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex items-center justify-center gap-2 mt-5 text-xs text-neutral-500 slider-hint-pulse"
        >
          <MoveHorizontal className="w-4 h-4" />
          <span className="tracking-wider uppercase font-medium">Drag to Transform</span>
        </motion.div>
      )}
    </motion.div>
  );
}

export default TransformationSlider;
