'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ExternalLink, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { projects, Project } from '@/data/projects';
import { SITE_CONFIG } from '@/lib/constants';

export function Portfolio() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } }
  };

  return (
    <section id="portfolio" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-20">
      {/* Background glow ambient */}
      <div className="absolute top-1/2 left-1/3 w-150 h-150 bg-blue-500/5 rounded-full blur-[200px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-wider text-blue-500 uppercase mb-3"
        >
          FEATURED PROJECTS
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
        >
          Work That Speaks For Itself.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed"
        >
          Don&apos;t take our word for it. Explore the web applications and storefronts we&apos;ve engineered.
        </motion.p>
      </div>

      {/* Grid of Projects */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10"
      >
        {projects.map((project: Project) => {
          // Prefilled message for project inquiries
          const inquiryMessage = `Hi Techie Guys 👋 I was viewing your project "${project.title}" (${project.category}) and I'd like to build a similar website for my business.`;
          const ctaUrl = project.url || `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(inquiryMessage)}`;

          return (
            <motion.div key={project.id} variants={cardVariants} className="flex">
              <Card className="w-full glass-panel border border-zinc-800 bg-zinc-950/20 rounded-2xl overflow-hidden group flex flex-col justify-between">
                {/* Image Section */}
                <div className="relative aspect-16/10 w-full overflow-hidden border-b border-zinc-900">
                  {/* Project Image */}
                  <Image
                    src={project.image}
                    alt={project.altText || `${project.title} — ${project.category} web showcase`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-20">
                    <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-zinc-800 text-[10px] font-semibold tracking-wider uppercase text-blue-400">
                      {project.category}
                    </span>
                    {project.isConcept && (
                      <span className="px-3 py-1 rounded-full bg-purple-950/70 backdrop-blur-md border border-purple-800/50 text-[10px] font-semibold tracking-wider uppercase text-purple-300 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Concept Design
                      </span>
                    )}
                  </div>

                  {/* Performance/metric badge bottom left */}
                  {project.stats && (
                    <div className="absolute bottom-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-zinc-950/80 backdrop-blur-md border border-zinc-800/80 text-xs font-medium text-white flex items-center gap-1.5">
                      <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">{project.stats.label}:</span>
                      <span className="text-blue-400 font-bold">{project.stats.value}</span>
                    </div>
                  )}
                </div>

                {/* Info Content Section */}
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-400">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* View Button */}
                    <a
                      href={ctaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-sm font-semibold text-zinc-200 hover:text-white transition-all duration-200 cursor-pointer"
                    >
                      <span>{project.url ? 'View Live Website' : 'Request Case Study'}</span>
                      <ExternalLink className="w-4 h-4 text-blue-500" />
                    </a>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
export default Portfolio;
