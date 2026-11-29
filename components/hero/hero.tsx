'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { SplineScene } from '@/components/ui/splite';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scroll parallax transformations
  const yHeadline1 = useTransform(scrollYProgress, [0, 1], [0, -35]);
  const yHeadline2 = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const yHeadline3 = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[92vh] lg:min-h-screen bg-[#050505] flex items-center overflow-hidden pt-24 pb-16 lg:py-0 bg-grid-pattern"
    >
      {/* Background Controlled Green & Deep Green Ambient Lighting */}
      <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] bg-[#172600]/30 rounded-full blur-[160px] pointer-events-none animate-ambient" />
      <div
        className="absolute bottom-1/4 left-1/5 w-[380px] h-[380px] bg-[#B6FF00]/5 rounded-full blur-[140px] pointer-events-none animate-ambient"
        style={{ animationDelay: '-5s' }}
      />

      <motion.div
        style={{ opacity: opacityHero }}
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8"
      >
        {/* Left Column: Headline & Action Engine */}
        <div className="w-full lg:max-w-2xl flex flex-col justify-center text-left order-2 lg:order-1">
          {/* Introductory Studio Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 sm:mb-8"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#242424] text-[11px] font-mono tracking-widest text-[#929292] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#B6FF00] shadow-[0_0_8px_#B6FF00] animate-pulse" />
              <span>INDEPENDENT DIGITAL TECHNOLOGY STUDIO</span>
            </div>
          </motion.div>

          {/* Exact Primary Headline: WE BUILD. YOU GROW. BEYOND. */}
          <div className="flex flex-col font-black tracking-tight leading-[0.92] select-none text-[clamp(2.75rem,7.5vw,6.5rem)]">
            <motion.span
              style={{ y: yHeadline1 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#F5F5F5]"
            >
              WE BUILD.
            </motion.span>
            <motion.span
              style={{ y: yHeadline2 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#F5F5F5]"
            >
              YOU GROW.
            </motion.span>
            <motion.span
              style={{ y: yHeadline3 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#B6FF00] drop-shadow-[0_0_35px_rgba(182,255,0,0.25)]"
            >
              BEYOND.
            </motion.span>
          </div>

          {/* Supporting Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 sm:mt-8 text-base sm:text-lg text-[#929292] max-w-xl leading-relaxed"
          >
            Exceptional websites. Intelligent applications. AI-powered experiences. Built for ambitious businesses.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 relative z-20"
          >
            {/* Primary CTA */}
            <Link
              href="/#contact"
              onClick={(e) => handleSmoothScroll(e, 'contact')}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#B6FF00] hover:bg-[#CCFF40] text-[#050505] font-extrabold text-sm tracking-wide transition-all duration-200 shadow-lg shadow-[#B6FF00]/15 hover:shadow-[#B6FF00]/30 hover:scale-[1.02] active:scale-95 cursor-pointer text-center"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </Link>

            {/* Secondary CTA */}
            <Link
              href="/#portfolio"
              onClick={(e) => handleSmoothScroll(e, 'portfolio')}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#111111] hover:bg-[#161616] border border-[#353535] hover:border-[#B6FF00]/40 text-[#F5F5F5] font-semibold text-sm tracking-wide transition-all duration-200 cursor-pointer text-center"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-4 h-4 text-[#929292]" />
            </Link>
          </motion.div>

          {/* Supporting Brand Label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-10 sm:mt-12 pt-6 border-t border-[#242424] flex items-center gap-3 text-[11px] font-mono tracking-[0.25em] text-[#929292] uppercase"
          >
            <span>DESIGN</span>
            <span className="text-[#353535]">/</span>
            <span>DEVELOPMENT</span>
            <span className="text-[#353535]">/</span>
            <span className="text-[#B6FF00]">INTELLIGENCE</span>
          </motion.div>
        </div>

        {/* Right Column: Single Interactive 3D Robot Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-1/2 h-[420px] sm:h-[500px] lg:h-[620px] relative flex items-center justify-center order-1 lg:order-2 select-none"
        >
          {/* Ambient Green Atmosphere */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#172600]/30 via-[#B6FF00]/10 to-transparent blur-[80px] pointer-events-none" />

          {/* Interactive Spline Robot Canvas */}
          <div className="w-full h-full relative z-10 flex items-center justify-center">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Smooth Edge Blend Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none lg:hidden z-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent pointer-events-none hidden lg:block z-20" />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
