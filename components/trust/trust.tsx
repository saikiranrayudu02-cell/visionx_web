'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Paintbrush, Smartphone, Zap, Layers } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function Trust() {
  const cards = [
    {
      title: "Premium Design",
      description: "Modern, bespoke interfaces designed strictly around your unique brand identity.",
      icon: Paintbrush,
      color: "text-blue-500",
      bgGlow: "rgba(59, 130, 246, 0.03)"
    },
    {
      title: "Mobile First",
      description: "Flawless screen responsiveness engineered across mobile, tablet, and desktop viewports.",
      icon: Smartphone,
      color: "text-purple-500",
      bgGlow: "rgba(139, 92, 246, 0.03)"
    },
    {
      title: "Fast Performance",
      description: "High-performance loaders and optimized structures built to secure high Google Lighthouse ratings.",
      icon: Zap,
      color: "text-amber-500",
      bgGlow: "rgba(245, 158, 11, 0.03)"
    },
    {
      title: "Scalable Architecture",
      description: "Modular development foundations prepared to adapt as your corporate operations expand.",
      icon: Layers,
      color: "text-emerald-500",
      bgGlow: "rgba(16, 185, 129, 0.03)"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } }
  };

  return (
    <section id="trust" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 overflow-hidden scroll-mt-20">
      {/* Background glow strip */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-87.5 bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-white to-neutral-400"
        >
          Built to Make Your Business Look Better Online.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed"
        >
          Techie Guys combines strategy, design, and technology to create digital experiences that don&apos;t just look good — they help businesses make a stronger first impression.
        </motion.p>
      </div>

      {/* Grid of Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10"
      >
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div key={idx} variants={cardVariants}>
              <Card
                className="h-full glass-panel glass-panel-hover p-8 rounded-xl border border-zinc-800/80 bg-zinc-950/40 relative overflow-hidden group"
                style={{
                  background: `radial-gradient(circle at 10% 10%, ${card.bgGlow}, transparent 50%), rgba(10, 10, 12, 0.7)`
                }}
              >
                {/* Accent line overlay */}
                <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-zinc-800 to-transparent group-hover:via-blue-500/50 transition-all duration-500" />
                
                {/* Icon box */}
                <div className={`p-3 rounded-lg bg-zinc-900 border border-zinc-800/60 w-fit mb-6 ${card.color} transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-bold text-white mb-3 tracking-wide">
                  {card.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {card.description}
                </p>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
export default Trust;
