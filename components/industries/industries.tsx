'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { industries, Industry } from '@/data/industries';
import { ArrowUpRight, Check, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { SITE_CONFIG } from '@/lib/constants';

export function Industries() {
  const [activeId, setActiveId] = useState<string>(industries[0].id);
  const activeIndustry = industries.find((ind) => ind.id === activeId) || industries[0];

  const industryWhatsAppUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi TechieGuys, I'm interested in building a website or digital platform for the ${activeIndustry.name} industry.`
  )}`;

  return (
    <section id="industries" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 overflow-hidden scroll-mt-20 border-t border-[#161616]">
      {/* Background Subtle Green Glow */}
      <div className="absolute top-1/2 right-0 w-[450px] h-[450px] bg-[#172600]/25 rounded-full blur-[180px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 relative z-10 border-b border-[#242424] pb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#B6FF00] uppercase mb-4">
            <span>04 / SECTORS & SOLUTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F5] leading-tight">
            Different industries.{' '}
            <span className="text-[#B6FF00]">One standard of excellence.</span>
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#929292] max-w-md leading-relaxed">
          Tailored user flows, industry compliance, and conversion hooks aligned specifically with your market.
        </p>
      </div>

      {/* Interactive Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Left Column: Industry List */}
        <div className="lg:col-span-5 flex flex-col gap-2">
          {industries.map((ind: Industry) => {
            const isActive = ind.id === activeId;
            return (
              <button
                key={ind.id}
                onMouseEnter={() => setActiveId(ind.id)}
                onClick={() => setActiveId(ind.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer group ${
                  isActive
                    ? 'bg-[#161616] border-[#353535] shadow-[0_0_20px_rgba(182,255,0,0.06)]'
                    : 'bg-[#111111]/60 border-[#242424] hover:bg-[#161616] hover:border-[#353535]'
                }`}
              >
                <div>
                  <h3 className={`font-bold text-sm tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-[#B6FF00]' : 'text-[#F5F5F5] group-hover:text-white'
                  }`}>
                    {ind.name}
                  </h3>
                  <p className="text-xs text-[#929292] mt-0.5 line-clamp-1">
                    {ind.description}
                  </p>
                </div>
                <ArrowRight
                  className={`w-4 h-4 transition-all duration-300 ${
                    isActive ? 'text-[#B6FF00] translate-x-0 opacity-100' : 'text-[#929292] -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right Column: Sticky Live Feature Mock Preview */}
        <div className="lg:col-span-7 h-full min-h-[380px] lg:sticky lg:top-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-full flex"
            >
              <Card className="w-full h-full p-8 sm:p-10 rounded-3xl bg-[#111111] border border-[#242424] flex flex-col justify-between overflow-hidden relative shadow-2xl">
                <div>
                  <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#242424]">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-[#B6FF00] uppercase">
                        INDUSTRY ARCHITECTURE
                      </span>
                      <h4 className="text-2xl font-black text-[#F5F5F5] mt-1">
                        {activeIndustry.previewHeading}
                      </h4>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#161616] border border-[#242424] text-[10px] font-mono text-[#929292] uppercase">
                      {activeIndustry.name}
                    </span>
                  </div>

                  <p className="text-sm text-[#929292] leading-relaxed mb-8">
                    {activeIndustry.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    <span className="text-xs font-mono font-bold tracking-wider text-[#929292] uppercase block">
                      CORE DELIVERABLES
                    </span>
                    {activeIndustry.previewFeatures.map((feat) => (
                      <div key={feat} className="flex items-center gap-3 p-3 rounded-xl bg-[#0a0a0a] border border-[#242424]">
                        <div className="w-5 h-5 rounded-full bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] shrink-0">
                          <Check className="w-3 h-3 text-[#B6FF00]" />
                        </div>
                        <span className="text-xs font-mono text-[#F5F5F5]">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-[#242424] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs font-mono text-[#929292]">
                    Ready to build for {activeIndustry.name}?
                  </span>
                  <a
                    href={industryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B6FF00] hover:bg-[#CCFF40] text-[#050505] font-extrabold text-xs font-mono tracking-wider uppercase transition-all shadow-md shadow-[#B6FF00]/15"
                  >
                    <span>Inquire Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default Industries;
