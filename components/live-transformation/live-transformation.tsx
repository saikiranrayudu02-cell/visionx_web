'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { TransformationSlider } from './transformation-slider';
import { SITE_CONFIG } from '@/lib/constants';

// Lazy-load Three.js scene — no SSR, reduces initial bundle
const TransformationScene = dynamic(
  () => import('./transformation-scene').then((mod) => mod.TransformationScene),
  { ssr: false }
);

// Custom WhatsApp message for this feature's CTA
const transformationWhatsAppUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
  `Hi Techie Guys Technologies 👋\n\nI just explored your Before → After website transformation and I'm interested in building or transforming a website for my business.\n\nBusiness Type: \nCurrent Website: \nMain Requirement: `
)}`;

export function LiveTransformation() {
  // Shared ref for slider position (0–1) consumed by Three.js scene
  const sliderPositionRef = useRef<number>(0.5);

  return (
    <section
      id="live-transformation"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 overflow-hidden scroll-mt-20"
    >
      {/* Background ambient glow — matching existing section patterns */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-100 bg-blue-500/5 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-75 h-75 bg-purple-500/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Three.js particle background — behind everything */}
      <TransformationScene sliderPosition={sliderPositionRef} />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-wider text-blue-500 uppercase mb-3"
        >
          SEE THE DIFFERENCE
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white"
        >
          From Ordinary
          <br />
          <span className="text-gradient-primary">To Techie Guys.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed"
        >
          See how the right design can transform the way customers experience your business.
        </motion.p>
      </div>

      {/* Comparison Slider */}
      <div className="relative z-10">
        <TransformationSlider sliderPositionRef={sliderPositionRef} />
      </div>

      {/* CTA Block */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-center mt-16 sm:mt-20 relative z-10"
      >
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3">
          Your Website Could Look Like This.
        </h3>
        <p className="text-sm sm:text-base text-neutral-400 max-w-lg mx-auto mb-8 leading-relaxed">
          Let&apos;s transform your digital presence into an experience your customers remember.
        </p>
        <a
          href={transformationWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="transformation-cta"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-wide transition-all duration-200 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 hover:-translate-y-0.5 cursor-pointer"
        >
          <span>Start My Transformation</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </motion.div>
    </section>
  );
}

export default LiveTransformation;
