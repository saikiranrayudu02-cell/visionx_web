'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';
import { BeforeWebsite } from './before-website';
import { AfterWebsite } from './after-website';

interface TransformationSliderProps {
  onPositionChange?: (pos: number) => void;
}

export function TransformationSlider({ onPositionChange }: TransformationSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const hasInteracted = useRef(false);
  const demoRan = useRef(false);
  const rafId = useRef<number>(0);

  const [sliderPercent, setSliderPercent] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const initTimer = setTimeout(() => setReducedMotion(mq.matches), 0);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => {
      clearTimeout(initTimer);
      mq.removeEventListener('change', handler);
    };
  }, []);

  useEffect(() => {
    onPositionChange?.(sliderPercent / 100);
  }, [sliderPercent, onPositionChange]);

  // First-load auto-demo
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
    setDragging(true);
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
    setDragging(false);
  }, []);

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

  // Desktop subtle parallax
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
      <div className="flex justify-between items-center mb-4 px-2 text-xs font-mono">
        <span className="px-3 py-1 rounded-full bg-[#111111] border border-[#242424] text-[#929292] uppercase">
          Standard Website
        </span>
        <span className="px-3 py-1 rounded-full bg-[#111111] border border-[#B6FF00]/40 text-[#B6FF00] font-bold uppercase shadow-[0_0_12px_rgba(182,255,0,0.15)]">
          TechieGuys Bespoke
        </span>
      </div>

      {/* Browser Frame */}
      <div
        className="rounded-3xl overflow-hidden border border-[#242424] bg-[#0a0a0a] shadow-2xl"
        style={{ transition: 'transform 0.15s ease-out' }}
        onMouseMove={!reducedMotion ? handleParallax : undefined}
        onMouseLeave={!reducedMotion ? resetParallax : undefined}
      >
        {/* Browser Header */}
        <div className="flex items-center gap-2 px-5 py-3 bg-[#111111] border-b border-[#242424]">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#353535]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#353535]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#353535]" />
          </div>
          <div className="flex-1 mx-3">
            <div className="bg-[#161616] border border-[#242424] rounded-md px-3 py-1 text-[10px] text-[#929292] font-mono text-center max-w-[200px] mx-auto">
              techieguys-engine.preview
            </div>
          </div>
        </div>

        {/* Comparison Stage */}
        <div
          ref={containerRef}
          className="relative w-full aspect-[16/11] sm:aspect-[16/10] cursor-grab select-none overflow-hidden"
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
          {/* BEFORE — underneath */}
          <div className="absolute inset-0 z-10">
            <BeforeWebsite />
          </div>

          {/* AFTER — clipped */}
          <div
            className="absolute inset-0 z-20"
            style={{ clipPath: `inset(0 0 0 ${sliderPercent}%)` }}
          >
            <AfterWebsite />
          </div>

          {/* Slider Handle in Electric Lime */}
          <div
            ref={sliderRef}
            className="absolute top-0 bottom-0 z-30 flex items-center justify-center"
            style={{
              left: `${sliderPercent}%`,
              transform: 'translateX(-50%)',
              transition: dragging ? 'none' : 'left 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Vertical Lime line */}
            <div className="absolute inset-y-0 w-0.5 bg-[#B6FF00] shadow-[0_0_12px_#B6FF00]" />

            {/* Lime Glow sweep */}
            <div
              className="absolute inset-y-0 w-8 pointer-events-none slider-glow-sweep"
              style={{ transform: 'translateX(-50%)' }}
            />

            {/* Handle grip */}
            <div className="relative z-10 w-10 h-10 rounded-full bg-[#050505] border-2 border-[#B6FF00] shadow-[0_0_20px_rgba(182,255,0,0.4)] flex items-center justify-center cursor-grab">
              <MoveHorizontal className="w-4 h-4 text-[#B6FF00]" />
            </div>

            {/* Arrow indicators */}
            <div className="absolute -left-6 top-1/2 -translate-y-1/2 text-[10px] text-[#B6FF00]/60 hidden sm:block">◀</div>
            <div className="absolute -right-6 top-1/2 -translate-y-1/2 text-[10px] text-[#B6FF00]/60 hidden sm:block">▶</div>
          </div>
        </div>
      </div>

      {/* Interaction Hint */}
      {showHint && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex items-center justify-center gap-2 mt-5 text-xs text-[#929292] font-mono slider-hint-pulse"
        >
          <MoveHorizontal className="w-4 h-4 text-[#B6FF00]" />
          <span className="tracking-widest uppercase">DRAG TO REVEAL TRANSFORMATION</span>
        </motion.div>
      )}
    </motion.div>
  );
}

export default TransformationSlider;
