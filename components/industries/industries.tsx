'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { industries, Industry } from '@/data/industries';
import { ArrowRight, Check } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { SITE_CONFIG } from '@/lib/constants';

export function Industries() {
  const [activeId, setActiveId] = useState<string>(industries[0].id);

  const activeIndustry = industries.find((ind) => ind.id === activeId) || industries[0];

  return (
    <section id="industries" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 overflow-hidden scroll-mt-20">
      {/* Background ambient light */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="max-w-3xl mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-wider text-blue-500 uppercase mb-3"
        >
          INDUSTRIES WE SERVE
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight"
        >
          Built For Businesses Like Yours.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed"
        >
          We engineer tailored solutions for a diverse range of business sectors, aligning feature structures directly with client-facing requirements.
        </motion.p>
      </div>

      {/* Interactive Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Left Column: Industry List */}
        <div className="lg:col-span-5 flex flex-col gap-2.5">
          {industries.map((ind: Industry) => {
            const isActive = ind.id === activeId;
            return (
              <button
                key={ind.id}
                onMouseEnter={() => setActiveId(ind.id)}
                onClick={() => setActiveId(ind.id)}
                className={`w-full text-left p-4.5 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer group ${
                  isActive
                    ? 'bg-zinc-900 border-zinc-700 text-white shadow-md shadow-black/30'
                    : 'bg-zinc-950/20 border-zinc-800/40 text-neutral-400 hover:text-white hover:border-zinc-800'
                }`}
              >
                <div>
                  <h3 className="font-bold text-base tracking-wide transition-colors duration-200">
                    {ind.name}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1 line-clamp-1">
                    {ind.description}
                  </p>
                </div>
                <ArrowRight
                  className={`w-4 h-4 text-blue-500 transition-transform duration-300 ${
                    isActive ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right Column: Live Feature Mock Preview */}
        <div className="lg:col-span-7 h-full min-h-100 lg:sticky lg:top-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="h-full flex"
            >
              <Card className="w-full h-full glass-panel border border-zinc-800 bg-zinc-950/40 p-8 rounded-2xl flex flex-col justify-between overflow-hidden relative">
                {/* Visual Glow Ambient Inside Card */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none" />

                <div>
                  {/* Browser Mock Header */}
                  <div className="flex items-center gap-1.5 pb-6 border-b border-zinc-900">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                    <span className="text-[10px] text-zinc-500 font-mono ml-4">https://www.techieguys.in/preview/{activeIndustry.id}</span>
                  </div>

                  {/* Mock content representation */}
                  <div className="mt-8">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">
                      Tailored Preview System
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-2 mb-4 tracking-wide leading-tight">
                      {activeIndustry.previewHeading}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed max-w-xl mb-8">
                      We optimize customer pathways for {activeIndustry.name.toLowerCase()} businesses, delivering custom components such as:
                    </p>

                    {/* Features list */}
                    <div className="flex flex-col gap-3">
                      {activeIndustry.previewFeatures.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-sm text-neutral-200">
                          <div className="h-5 w-5 rounded-full bg-blue-900/20 border border-blue-800/40 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-blue-400" />
                          </div>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* WhatsApp consultation CTA */}
                <div className="mt-12 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="text-xs text-neutral-400 leading-snug">
                    Need a website for your <span className="text-white font-medium">{activeIndustry.name.toLowerCase()}</span> business?
                  </div>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hi Techie Guys 👋 I'm interested in building a website for a business in the ${activeIndustry.name} industry.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4.5 py-2.5 text-xs font-semibold rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-white transition-all cursor-pointer text-center"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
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
