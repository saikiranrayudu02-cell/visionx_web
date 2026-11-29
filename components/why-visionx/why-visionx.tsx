'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Code, Smartphone, Rocket, MessageSquare, HeartHandshake } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function WhyTechieGuys() {
  const points = [
    {
      num: "01",
      title: "We Think Beyond Design",
      description: "A website must be more than just pretty. It is a business engine. We design with marketing hooks, user psychology, and conversion funnels to ensure your site generates revenue.",
      icon: Eye,
      size: "md:col-span-2",
      gradient: "from-blue-600/10 to-transparent"
    },
    {
      num: "02",
      title: "Modern Technology",
      description: "We code using state-of-the-art architectures (Next.js, React, Server Components) that guarantee quick page loads and stable security.",
      icon: Code,
      size: "md:col-span-1",
      gradient: "from-purple-600/10 to-transparent"
    },
    {
      num: "03",
      title: "Mobile First",
      description: "Over 60% of web traffic is mobile. We design mobile-responsive layouts from the ground up, verifying that interactions feel native on any smartphone screen.",
      icon: Smartphone,
      size: "md:col-span-1",
      gradient: "from-amber-600/10 to-transparent"
    },
    {
      num: "04",
      title: "Business Focused",
      description: "We study your business goals first. Every CTA, feature, and visual accent is built to capture leads, sell products, or automate booking schedules based on your success metrics.",
      icon: Rocket,
      size: "md:col-span-2",
      gradient: "from-emerald-600/10 to-transparent"
    },
    {
      num: "05",
      title: "Direct Communication",
      description: "No project managers or account executives filtering details. You speak directly with the engineers coding your website to get precise solutions faster.",
      icon: MessageSquare,
      size: "md:col-span-1",
      gradient: "from-indigo-600/10 to-transparent"
    },
    {
      num: "06",
      title: "Long-Term Partnership",
      description: "We don't disappear after launch. We provide reliable maintenance support, analytics reviews, and iterative upgrades to scale your site as your operations grow.",
      icon: HeartHandshake,
      size: "md:col-span-1",
      gradient: "from-rose-600/10 to-transparent"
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
    hidden: { opacity: 0, y: 25 },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } }
  };

  return (
    <section id="why-techie-guys" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-20">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="max-w-3xl mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-wider text-blue-500 uppercase mb-3"
        >
          OUR PHILOSOPHY
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight"
        >
          Why Businesses Choose Techie Guys
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed"
        >
          We operate at the intersection of aesthetic design, high-performance software engineering, and digital growth strategy.
        </motion.p>
      </div>

      {/* Bento Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10"
      >
        {points.map((point) => {
          const Icon = point.icon;
          return (
            <motion.div
              key={point.num}
              variants={cardVariants}
              className={`${point.size} flex`}
            >
              <Card
                className="w-full glass-panel premium-glowing-card hover:-translate-y-1.5 transition-all duration-300 p-8 rounded-2xl border border-zinc-800 bg-zinc-950/20 flex flex-col justify-between relative overflow-hidden group"
                style={{
                  background: `radial-gradient(circle at 15% 15%, ${point.gradient}, transparent 50%), rgba(10, 10, 12, 0.7)`
                }}
              >
                {/* Hover Moving Glow Overlay */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${point.gradient}, transparent 60%)`
                  }}
                />

                {/* Accent top border glow */}
                <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-zinc-800 to-transparent group-hover:via-blue-500/40 transition-all duration-500" />

                <div className="flex items-start justify-between mb-6 relative z-10">
                  {/* Icon */}
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-blue-400 group-hover:scale-110 group-hover:text-blue-300 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  {/* Number identifier */}
                  <span className="text-sm font-mono text-zinc-700 group-hover:text-blue-500/50 group-hover:translate-x-0.5 transition-all duration-300">
                    {point.num}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white mb-3 tracking-wide group-hover:text-blue-400 transition-colors duration-300">
                    {point.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {point.description}
                  </p>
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
export const WhyVisionX = WhyTechieGuys;
