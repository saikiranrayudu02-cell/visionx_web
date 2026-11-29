'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

export function Technology() {
  const techCategories = [
    {
      title: "Core Frontend",
      description: "Optimized for speed, SEO, and visual excellence.",
      items: [
        { name: "Next.js", desc: "Production React Framework", color: "from-white to-zinc-400" },
        { name: "React", desc: "Declarative UI Library", color: "from-blue-400 to-blue-600" },
        { name: "TypeScript", desc: "Type-Safe Scale Control", color: "from-blue-500 to-indigo-600" },
        { name: "Vercel", desc: "Premium Hosting & Edge Delivery", color: "from-white to-zinc-600" }
      ]
    },
    {
      title: "Backend & Data",
      description: "Secure, real-time database management systems.",
      items: [
        { name: "Node.js", desc: "High-Performance Server System", color: "from-green-400 to-emerald-600" },
        { name: "Express", desc: "Flexible Backend Routing", color: "from-zinc-300 to-zinc-500" },
        { name: "PostgreSQL", desc: "Relational Data Systems", color: "from-blue-400 to-indigo-700" },
        { name: "MongoDB", desc: "Document-Based Cache Engine", color: "from-emerald-400 to-emerald-700" },
        { name: "MySQL", desc: "Standard SQL Structured Storage", color: "from-amber-400 to-amber-600" }
      ]
    },
    {
      title: "Media & Intelligence",
      description: "Modern asset hosting and LLM API configurations.",
      items: [
        { name: "AI / LLM APIs", desc: "Chatbots, Assistants & Agents", color: "from-purple-400 to-indigo-500" },
        { name: "Cloudinary", desc: "High-Performance CDN & Video", color: "from-sky-400 to-blue-500" }
      ]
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
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="technology" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 overflow-hidden scroll-mt-20">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-175 h-75 bg-blue-500/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-wider text-blue-500 uppercase mb-3"
        >
          OUR ENGINEERING STACK
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
        >
          Powered By Modern Technology
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed"
        >
          We build with robust, industry-standard systems to ensure fast load times, responsive accessibility, and long-term scalability.
        </motion.p>
      </div>

      {/* Tech Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10"
      >
        {techCategories.map((cat, idx) => (
          <motion.div key={idx} variants={cardVariants} className="flex">
            <Card className="w-full glass-panel border border-zinc-800/80 bg-zinc-950/20 p-8 rounded-2xl flex flex-col">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white tracking-wide mb-2">
                  {cat.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              {/* Items in category */}
              <div className="flex flex-col gap-4.5 mt-auto">
                {cat.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 transition-all duration-300 group"
                  >
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white tracking-wide group-hover:text-blue-400 transition-colors duration-200">
                        {item.name}
                      </span>
                      <span className="text-[10px] text-neutral-500 mt-0.5">
                        {item.desc}
                      </span>
                    </div>

                    {/* Accent glow orb */}
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)] opacity-20 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
export default Technology;
