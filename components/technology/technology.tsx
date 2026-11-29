'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Code2, Server, Cpu } from 'lucide-react';

export function Technology() {
  const techCategories = [
    {
      title: 'Core Frontend',
      description: 'Engineered for sub-second load times, technical SEO, and fluid 60FPS motion.',
      icon: Code2,
      items: [
        { name: 'Next.js 16', desc: 'App Router & Server Actions' },
        { name: 'React 19', desc: 'Modern Declarative UI' },
        { name: 'TypeScript', desc: 'Type-Safe Architecture' },
        { name: 'Tailwind CSS v4', desc: 'High-Performance Token Styling' },
        { name: 'Framer Motion', desc: 'Hardware-Accelerated Animation' },
      ],
    },
    {
      title: 'Backend & Data',
      description: 'Secure, real-time relational databases and high-concurrency cloud backends.',
      icon: Server,
      items: [
        { name: 'PostgreSQL', desc: 'Relational ACID Data Storage' },
        { name: 'Prisma ORM', desc: 'Type-Safe Database Modeling' },
        { name: 'Supabase / Neon', desc: 'Serverless Edge Postgres' },
        { name: 'Node.js', desc: 'Event-Driven Microservices' },
        { name: 'REST & Webhooks', desc: 'Normalized Telemetry Ingestion' },
      ],
    },
    {
      title: 'Intelligence & Media',
      description: 'Conversational voice telephony and production LLM integrations.',
      icon: Cpu,
      items: [
        { name: 'AI Voice Agents', desc: 'Multilingual Telephony Pipeline' },
        { name: 'LLM APIs', desc: 'Contextual Lead Classification' },
        { name: 'WebSockets', desc: 'Low-Latency Audio Streaming' },
        { name: 'Edge CDN', desc: 'Sub-30ms Global Asset Delivery' },
      ],
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="technology" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 overflow-hidden scroll-mt-20 border-t border-[#161616]">
      {/* Background Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#172600]/20 rounded-full blur-[180px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 relative z-10 border-b border-[#242424] pb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#B6FF00] uppercase mb-4">
            <span>07 / ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F5] leading-tight">
            Engineered with{' '}
            <span className="text-[#B6FF00]">modern standards.</span>
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#929292] max-w-md leading-relaxed">
          We build with production-grade technologies that guarantee long-term stability, instant response times, and effortless scale.
        </p>
      </div>

      {/* Tech Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10"
      >
        {techCategories.map((cat, idx) => {
          const Icon = cat.icon;

          return (
            <motion.div key={idx} variants={cardVariants} className="flex">
              <Card className="w-full p-8 rounded-3xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] mb-6 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-[#F5F5F5] group-hover:text-white transition-colors mb-2">
                    {cat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#929292] leading-relaxed mb-6">
                    {cat.description}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-[#1e1e1e]">
                    {cat.items.map((item) => (
                      <div
                        key={item.name}
                        className="p-3 rounded-xl bg-[#0a0a0a] border border-[#242424] flex items-center justify-between text-xs font-mono"
                      >
                        <span className="text-[#F5F5F5] font-semibold">{item.name}</span>
                        <span className="text-[11px] text-[#929292]">{item.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1a1a1a] flex items-center justify-between text-[10px] font-mono text-[#929292]">
                  <span>PRODUCTION READY</span>
                  <span className="text-[#B6FF00]">VERIFIED</span>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

export default Technology;
