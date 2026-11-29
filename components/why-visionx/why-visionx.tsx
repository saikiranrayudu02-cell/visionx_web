'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Code2, Smartphone, Rocket, MessageSquare, HeartHandshake } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function WhyTechieGuys() {
  const points = [
    {
      num: '01',
      title: 'We Think Beyond Design',
      description: 'A website is not merely an aesthetic portfolio—it is an active commercial engine. We architect user journeys, visual hooks, and conversion funnels to ensure your digital platform generates measurable business revenue.',
      icon: Eye,
      size: 'lg:col-span-2',
    },
    {
      num: '02',
      title: 'State-of-the-Art Architecture',
      description: 'We build exclusively with modern production frameworks (Next.js App Router, React 19, TypeScript) that guarantee sub-second page loads, zero bloat, and enterprise security.',
      icon: Code2,
      size: 'lg:col-span-1',
    },
    {
      num: '03',
      title: 'Mobile-First by Default',
      description: 'More than 65% of customer traffic occurs on mobile devices. We engineer layouts mobile-first, ensuring tactile button states, frictionless navigation, and zero horizontal overflow.',
      icon: Smartphone,
      size: 'lg:col-span-1',
    },
    {
      num: '04',
      title: 'Commercial Goal Alignment',
      description: 'We evaluate your sales milestones before writing code. Every interactive button, CTA funnel, and section sequence is intentionally calibrated to capture qualified leads or close sales.',
      icon: Rocket,
      size: 'lg:col-span-2',
    },
    {
      num: '05',
      title: 'Direct Technical Access',
      description: 'No middle managers or account executives filtering details. You collaborate directly with senior engineers and designers who understand your product requirements intimately.',
      icon: MessageSquare,
      size: 'lg:col-span-1',
    },
    {
      num: '06',
      title: 'Long-Term Evolution',
      description: 'We do not vanish after deployment. We provide continuous technical maintenance, performance monitoring, and iterative enhancements as your business expands.',
      icon: HeartHandshake,
      size: 'lg:col-span-2',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } },
  };

  return (
    <section id="why-techie-guys" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 scroll-mt-20 border-t border-[#161616]">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#172600]/20 rounded-full blur-[180px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 relative z-10 border-b border-[#242424] pb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#B6FF00] uppercase mb-4">
            <span>06 / THE TECHIEGUYS STANDARD</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F5] leading-tight">
            Why ambitious businesses{' '}
            <span className="text-[#B6FF00]">partner with us.</span>
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#929292] max-w-md leading-relaxed">
          We combine engineering rigor with high-craft design to build technology that moves modern companies forward.
        </p>
      </div>

      {/* Grid of Differentiator Bento Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10"
      >
        {points.map((point) => {
          const Icon = point.icon;

          return (
            <motion.div key={point.num} variants={cardVariants} className={`${point.size} flex`}>
              <Card className="w-full p-8 sm:p-10 rounded-3xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-mono font-black text-[#353535] group-hover:text-[#B6FF00] transition-colors">
                      {point.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#161616] border border-[#242424] flex items-center justify-center text-[#929292] group-hover:text-[#B6FF00] group-hover:border-[#B6FF00]/40 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#F5F5F5] group-hover:text-white transition-colors mb-3">
                    {point.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#929292] leading-relaxed">
                    {point.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1a1a1a] flex items-center gap-1.5 text-[10px] font-mono text-[#929292] group-hover:text-[#B6FF00] transition-colors">
                  <span>DISCIPLINES</span>
                  <span>/</span>
                  <span>CORE PRINCIPLE</span>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

export default WhyTechieGuys;
