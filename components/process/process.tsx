'use client';

import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Card } from '@/components/ui/card';

export function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end center'],
  });

  const steps = [
    {
      num: '01',
      title: 'Discover',
      tagline: 'Understand the business, audience, goals, and requirements.',
      deliverables: ['Audience Persona Study', 'Competitive Analysis', 'Conversion Architecture Mapping'],
    },
    {
      num: '02',
      title: 'Design',
      tagline: 'Develop the creative direction, user experience, and visual identity.',
      deliverables: ['Bespoke High-Fidelity UI', 'Design Token Foundations', 'Mobile & Desktop Prototyping'],
    },
    {
      num: '03',
      title: 'Develop',
      tagline: 'Build reliable, scalable, high-performance digital solutions.',
      deliverables: ['Next.js App Router & React 19', 'Strict TypeScript Architecture', 'Database & API Integrations'],
    },
    {
      num: '04',
      title: 'Launch',
      tagline: 'Test, optimize, and deliver the final experience.',
      deliverables: ['100/100 Lighthouse Audit', 'Cross-Device QA & Validation', 'Search Engine Robots & Sitemaps'],
    },
    {
      num: '05',
      title: 'Evolve',
      tagline: 'Support continued improvement, monitoring, and scaling.',
      deliverables: ['Telemetry & Performance Tracking', 'Feature Iterations', 'Ongoing Technical Support'],
    },
  ];

  return (
    <section ref={sectionRef} id="process" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 scroll-mt-20 border-t border-[#161616]">
      {/* Background Subtle Lime Glow */}
      <div className="absolute top-1/4 left-1/3 w-[450px] h-[450px] bg-[#172600]/25 rounded-full blur-[180px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 relative z-10 border-b border-[#242424] pb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#B6FF00] uppercase mb-4">
            <span>05 / HOW WE WORK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F5] leading-tight">
            From idea{' '}
            <span className="text-[#B6FF00]">to impact.</span>
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#929292] max-w-md leading-relaxed">
          A disciplined engineering workflow structured to eliminate delays, maintain total transparency, and launch exceptional products.
        </p>
      </div>

      {/* Timeline Layout */}
      <div className="relative max-w-5xl mx-auto z-10">
        {/* Central Vertical Line for Desktop */}
        <motion.div
          className="absolute left-8 lg:left-1/2 top-4 bottom-4 w-[2px] bg-[#B6FF00] origin-top hidden sm:block shadow-[0_0_10px_#B6FF00]"
          style={{ scaleY: scrollYProgress }}
        />
        <div className="absolute left-8 lg:left-1/2 top-4 bottom-4 w-[2px] bg-[#242424] hidden sm:block -z-10" />

        <div className="space-y-12 sm:space-y-16">
          {steps.map((step, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col sm:flex-row items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Step Circle Indicator */}
                <div className="absolute left-8 lg:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#050505] border-2 border-[#B6FF00] shadow-[0_0_12px_#B6FF00] items-center justify-center hidden sm:flex z-20">
                  <div className="w-2 h-2 rounded-full bg-[#B6FF00]" />
                </div>

                {/* Content Card */}
                <div className={`w-full sm:w-[calc(50%-40px)] ${isEven ? 'lg:ml-auto' : 'lg:mr-auto'}`}>
                  <Card className="p-8 rounded-3xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all duration-300 group">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-3xl font-black font-mono text-[#353535] group-hover:text-[#B6FF00] transition-colors">
                        {step.num}
                      </span>
                      <span className="text-xs font-mono font-bold tracking-widest text-[#B6FF00] uppercase">
                        PHASE {step.num}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] group-hover:text-white transition-colors mb-2">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#929292] leading-relaxed mb-6">
                      {step.tagline}
                    </p>

                    <div className="pt-4 border-t border-[#1e1e1e] space-y-2">
                      {step.deliverables.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs font-mono text-[#929292]">
                          <span className="text-[#B6FF00] font-bold">›</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Process;
