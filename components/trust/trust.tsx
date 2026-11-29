'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Paintbrush, Cpu, Bot, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function Trust() {
  const pillars = [
    {
      num: '01',
      title: 'Bespoke Design',
      description: 'Custom, high-fidelity interfaces sculpted strictly around your unique brand identity and customer psychology.',
      icon: Paintbrush,
    },
    {
      num: '02',
      title: 'Advanced Engineering',
      description: 'Next.js App Router, React 19, and cloud-edge infrastructure built for sub-second speeds and flawless uptime.',
      icon: Cpu,
    },
    {
      num: '03',
      title: 'Artificial Intelligence',
      description: 'Multilingual conversational voice agents and automated data pipelines that turn standard websites into intelligent workforce assets.',
      icon: Bot,
    },
    {
      num: '04',
      title: 'Measurable Impact',
      description: 'Engineered with SEO structured data, conversion funnels, and enterprise scalability to accelerate real commercial growth.',
      icon: TrendingUp,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } },
  };

  return (
    <section
      id="manifesto"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 overflow-hidden scroll-mt-20 border-t border-[#161616]"
    >
      {/* Background Subtle Lime Light Flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-[#B6FF00]/5 rounded-full blur-[180px] pointer-events-none" />

      {/* Editorial Brand Manifesto */}
      <div className="max-w-4xl mx-auto mb-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#242424] text-[11px] font-mono tracking-widest text-[#B6FF00] uppercase mb-6"
        >
          <span>THE TECHIEGUYS MANIFESTO</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F5F5F5] leading-[1.1]"
        >
          We don&apos;t just build websites.{' '}
          <span className="text-[#B6FF00] inline-block">We build what&apos;s next.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base sm:text-xl text-[#929292] max-w-2xl mx-auto leading-relaxed"
        >
          TechieGuys brings together design, technology, and artificial intelligence to create digital experiences that help businesses move forward.
        </motion.p>
      </div>

      {/* 4 Architectural Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10"
      >
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <motion.div key={pillar.num} variants={cardVariants}>
              <Card className="h-full p-8 rounded-2xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all duration-300 relative group overflow-hidden flex flex-col justify-between">
                {/* Subtle top edge glow on hover */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#B6FF00]/0 to-transparent group-hover:via-[#B6FF00]/60 transition-all duration-500" />

                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-xs font-mono font-bold tracking-widest text-[#929292] group-hover:text-[#B6FF00] transition-colors">
                      {pillar.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#161616] border border-[#242424] flex items-center justify-center text-[#929292] group-hover:text-[#B6FF00] group-hover:border-[#B6FF00]/30 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#F5F5F5] tracking-wide mb-3 group-hover:text-white">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-[#929292] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1a1a1a] flex items-center gap-1.5 text-[11px] font-mono text-[#929292] group-hover:text-[#B6FF00] transition-colors">
                  <span>DISCOVER</span>
                  <span>→</span>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

export default Trust;
