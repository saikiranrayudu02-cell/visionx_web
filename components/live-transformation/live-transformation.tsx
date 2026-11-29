'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { TransformationSlider } from './transformation-slider';
import { SITE_CONFIG } from '@/lib/constants';

// Lazy-load Three.js particle background — no SSR
const TransformationScene = dynamic(
  () => import('./transformation-scene').then((mod) => mod.TransformationScene),
  { ssr: false }
);

const transformationWhatsAppUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
  `Hi TechieGuys Technologies 👋\n\nI explored your Before → After website transformation and I'm interested in elevating my business website.\n\nBusiness Type: \nCurrent Website: `
)}`;

export function LiveTransformation() {
  const sliderPositionRef = useRef<number>(0.5);

  return (
    <section
      id="live-transformation"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 overflow-hidden scroll-mt-20 border-t border-[#161616]"
    >
      {/* Background ambient deep green glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-[#172600]/25 rounded-full blur-[180px] pointer-events-none" />

      {/* Three.js particle background */}
      <TransformationScene sliderPosition={sliderPositionRef} />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#242424] text-[11px] font-mono tracking-widest text-[#B6FF00] uppercase mb-4"
        >
          <span>INTERACTIVE COMPARISON</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F5] leading-tight"
        >
          From ordinary{' '}
          <span className="text-[#B6FF00]">to extraordinary.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-sm sm:text-base text-[#929292] max-w-xl mx-auto leading-relaxed"
        >
          Drag the interactive slider to see how strategic layout, bespoke typography, and high-converting UX redefine your digital impression.
        </motion.p>
      </div>

      {/* Comparison Slider */}
      <div className="relative z-10">
        <TransformationSlider
          onPositionChange={(pos) => {
            sliderPositionRef.current = pos;
          }}
        />
      </div>

      {/* CTA Block */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-center mt-16 sm:mt-20 relative z-10"
      >
        <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] mb-2">
          Your Website Could Look Like This.
        </h3>
        <p className="text-xs sm:text-sm text-[#929292] max-w-md mx-auto mb-6 leading-relaxed">
          Let&apos;s turn your digital presence into a measurable growth asset.
        </p>
        <a
          href={transformationWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="transformation-cta"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#B6FF00] hover:bg-[#CCFF40] text-[#050505] font-extrabold text-xs font-mono tracking-wider uppercase transition-all duration-200 shadow-lg shadow-[#B6FF00]/15 hover:scale-[1.02] cursor-pointer"
        >
          <span>Start My Transformation</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </motion.div>
    </section>
  );
}

export default LiveTransformation;
