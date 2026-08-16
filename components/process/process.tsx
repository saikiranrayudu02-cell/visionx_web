'use client';

import React from 'react';
import { motion, useScroll } from 'framer-motion';
import { useRef } from 'react';

export function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end center"]
  });

  const steps = [
    {
      num: "01",
      title: "Discovery",
      description: "We deep-dive into understanding your target audience, business model, visual competitors, and core conversion requirements to structure a qualified proposal.",
      details: ["Competitor Analysis", "Audience Persona Study", "Feature Mapping"]
    },
    {
      num: "02",
      title: "Strategy",
      description: "We map the complete user journey, visual wireframes, information architecture, and technical database planning to maximize sales conversions.",
      details: ["User Flow Mapping", "Sitemap Definitions", "CTA Funnel Layouts"]
    },
    {
      num: "03",
      title: "Design",
      description: "We establish a high-end visual style. You receive responsive UI mockups showing desktop, tablet, and mobile views before a single line of code is written.",
      details: ["High-Fidelity UI Layouts", "Bespoke Design Token Definition", "Responsive Screen Reviews"]
    },
    {
      num: "04",
      title: "Development",
      description: "We transform design files into a high-performance website. Using clean Next.js/TypeScript architecture, we build fast interfaces that load instantly.",
      details: ["Next.js & React Coding", "Clean TypeScript Systems", "Interactive Micro-Animations"]
    },
    {
      num: "05",
      title: "Testing",
      description: "We conduct QA reviews testing browser compatibility (Safari, Chrome, Firefox), responsive layouts (320px up to 4K), form validations, and Google Lighthouse scores.",
      details: ["Cross-Device Responsive QA", "Lighthouse Optimization", "Link & Navigation Audits"]
    },
    {
      num: "06",
      title: "Launch",
      description: "Your product goes live. We configure host systems, analytics trackers, robots configurations, and deliver full post-launch documentation to keep the site scaling.",
      details: ["Domain & Hosting Hookups", "Analytics Integration", "SEO Robots Configuration"]
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } }
  };

  return (
    <section ref={sectionRef} id="process" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-20">
      {/* Background ambient light */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-wider text-blue-500 uppercase mb-3"
        >
          OUR METHODOLOGY
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
        >
          From Idea To Launch.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed"
        >
          Our development pipeline is structured to minimize friction, maintain constant visibility, and guarantee premium code quality at every milestone.
        </motion.p>
      </div>

      {/* Vertical Timeline Layout */}
      <div className="relative max-w-4xl mx-auto z-10">
        {/* Central timeline line */}
        <motion.div 
          className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-linear-to-b from-blue-500 via-purple-500 to-zinc-900 origin-top hidden sm:block" 
          style={{ scaleY: scrollYProgress }}
        />

        {/* Steps Grid */}
        <div className="flex flex-col gap-12 sm:gap-16">
          {steps.map((step, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div key={step.num} className="relative flex flex-col sm:flex-row items-stretch w-full">
                {/* Timeline Dot Indicator */}
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0.5 }}
                  whileInView={{ scale: 1.2, opacity: 1 }}
                  viewport={{ once: false, margin: "-100px" }}
                  transition={{ duration: 0.4 }}
                  className="absolute left-4 sm:left-1/2 top-6 h-4 w-4 rounded-full bg-black border-2 border-blue-500 -translate-x-1/2 hidden sm:block z-20 shadow-[0_0_12px_rgba(59,130,246,0.6)]" 
                />

                {/* Left space filler for alternating layout */}
                <div className={`w-full sm:w-1/2 pr-0 sm:pr-12 flex ${isLeft ? 'justify-start sm:justify-end' : 'hidden sm:flex order-last justify-start pl-12'}`}>
                  {isLeft && (
                    <motion.div
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-80px" }}
                      className="w-full text-left sm:text-right"
                    >
                      <span className="text-sm font-mono font-bold text-blue-500 block mb-2">{step.num}</span>
                      <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{step.title}</h3>
                      <p className="text-sm text-neutral-400 leading-relaxed max-w-md ml-auto">{step.description}</p>
                      
                      <div className="flex flex-wrap gap-2 justify-start sm:justify-end mt-4">
                        {step.details.map((detail) => (
                          <span key={detail} className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400">
                            {detail}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Right space filler for alternating layout */}
                <div className={`w-full sm:w-1/2 pl-8 sm:pl-12 flex ${!isLeft ? 'justify-start' : 'hidden sm:flex order-first justify-end pr-12'}`}>
                  {!isLeft && (
                    <motion.div
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-80px" }}
                      className="w-full text-left"
                    >
                      <span className="text-sm font-mono font-bold text-blue-500 block mb-2">{step.num}</span>
                      <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{step.title}</h3>
                      <p className="text-sm text-neutral-400 leading-relaxed max-w-md">{step.description}</p>
                      
                      <div className="flex flex-wrap gap-2 justify-start mt-4">
                        {step.details.map((detail) => (
                          <span key={detail} className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400">
                            {detail}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Mobile-only layout fallback rendering (if not desktop) */}
                <div className="sm:hidden pl-8 w-full text-left">
                  <motion.div
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                  >
                    <span className="text-xs font-mono font-bold text-blue-500 block mb-1">{step.num}</span>
                    <h3 className="text-lg font-bold text-white mb-2 tracking-wide">{step.title}</h3>
                    <p className="text-xs text-neutral-400 leading-relaxed mb-3">{step.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {step.details.map((detail) => (
                        <span key={detail} className="px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-[9px] text-zinc-400">
                          {detail}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export default Process;
