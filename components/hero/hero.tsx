'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import { getWhatsAppLink } from '@/lib/constants';
import { Check } from 'lucide-react';

export function Hero() {
  const handleQuoteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const floatingTransition = {
    duration: 6,
    ease: "easeInOut" as const,
    repeat: Infinity,
    repeatType: "reverse" as const
  };

  return (
    <section className="relative w-full h-auto min-h-screen md:h-dvh md:min-h-162.5 bg-background flex items-center overflow-hidden">
      {/* Visual background ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-125 h-125 bg-blue-500/10 rounded-full blur-[150px] pointer-events-none animate-ambient" />
      <div className="absolute bottom-1/4 right-1/4 w-125 h-125 bg-purple-500/10 rounded-full blur-[150px] pointer-events-none animate-ambient" style={{ animationDelay: '-3s' }} />

      {/* Cursor tracking Spotlight from hero template across the entire section */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        size={500}
      />

      <div className="w-full h-auto md:h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center relative z-10 pb-12 md:pb-0">
        {/* Left Content Column */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={floatingTransition}
          className="w-full md:flex-1 pt-6 pb-8 md:py-0 relative z-10 flex flex-col justify-center text-left md:max-w-lg lg:max-w-xl md:mr-auto order-2 md:order-1"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Small Premium Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-blue-400 mb-6 w-fit hover:border-blue-500/30 transition-colors duration-300">
              <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
              Web Development Agency
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-white to-neutral-400 leading-[1.1]"
          >
            We Build Digital <br />
            <span className="text-gradient-primary">Experiences</span> That <br className="hidden sm:inline" />
            Grow Businesses.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-base sm:text-lg text-neutral-400 max-w-xl leading-relaxed"
          >
            Techie Guys Technologies creates premium websites and powerful web applications designed to attract customers, build trust and help businesses grow online.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 relative z-20"
          >
            <a
              href="#contact"
              onClick={handleQuoteClick}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-200 transform hover:scale-[1.02] shadow-lg shadow-blue-500/25 hover:shadow-blue-500/35 cursor-pointer text-center"
            >
              Get Free Quote
            </a>
            <a
              href="#portfolio"
              onClick={handleExploreClick}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white font-semibold transition-all duration-200 cursor-pointer text-center"
            >
              Explore Our Work
            </a>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 pt-6 border-t border-zinc-900/60 grid grid-cols-2 gap-y-3 gap-x-4"
          >
            {[
              "Premium Design",
              "Mobile First",
              "Fast Performance",
              "Business Focused",
            ].map((indicator) => (
              <div key={indicator} className="flex items-center gap-2 text-sm text-neutral-400">
                <Check className="w-4 h-4 text-blue-500 shrink-0" />
                <span>{indicator}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right 3D Visual Column */}
        <div className="w-full md:flex-1 h-[45vh] md:h-full relative bg-radial from-zinc-900/20 to-black select-none order-1 md:order-2 pt-20 md:pt-0">
          <div className="absolute inset-y-0 left-[0%] md:left-[10%] right-[-20%] md:right-[-50%] z-0 w-[120%] md:w-[140%] h-full">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Subtle overlay gradients to blend the 3D scene */}
          <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent pointer-events-none md:hidden" />
          <div className="absolute inset-0 bg-linear-to-r from-background via-transparent to-transparent pointer-events-none hidden md:block" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
