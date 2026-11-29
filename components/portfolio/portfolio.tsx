'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { projects, Project } from '@/data/projects';
import { SITE_CONFIG } from '@/lib/constants';

export function Portfolio() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } },
  };

  const [featuredProject, ...remainingProjects] = projects;

  return (
    <section id="portfolio" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 scroll-mt-20">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#172600]/20 rounded-full blur-[200px] pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 relative z-10 border-b border-[#242424] pb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#B6FF00] uppercase mb-4">
            <span>01 / SELECTED WORK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F5] leading-tight">
            Good design.{' '}
            <span className="text-[#B6FF00]">Real impact.</span>
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#929292] max-w-md leading-relaxed">
          Explore production websites and high-performance digital products engineered for ambitious businesses.
        </p>
      </div>

      {/* Full-Width Featured Project Hero Card */}
      {featuredProject && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 relative z-10"
        >
          <a
            href={featuredProject.url || `https://wa.me/${SITE_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <Card className="p-0 rounded-3xl bg-[#111111] border border-[#242424] hover:border-[#353535] transition-all duration-500 overflow-hidden relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
                {/* Visual Media Half */}
                <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0a]">
                  <Image
                    src={featuredProject.image}
                    alt={featuredProject.altText || featuredProject.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-60 lg:opacity-30" />
                </div>

                {/* Content Half */}
                <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-[#161616] border border-[#242424] text-[10px] font-mono tracking-wider uppercase text-[#B6FF00]">
                        {featuredProject.category}
                      </span>
                      {featuredProject.stats && (
                        <span className="px-3 py-1 rounded-full bg-[#161616] border border-[#242424] text-[10px] font-mono tracking-wider text-[#F5F5F5]">
                          {featuredProject.stats.label}: <span className="text-[#B6FF00] font-bold">{featuredProject.stats.value}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F5] group-hover:text-[#B6FF00] transition-colors mb-4 flex items-center gap-2">
                      <span>{featuredProject.title}</span>
                      <ArrowUpRight className="w-5 h-5 text-[#929292] group-hover:text-[#B6FF00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </h3>

                    <p className="text-sm sm:text-base text-[#929292] leading-relaxed mb-6">
                      {featuredProject.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-[#1e1e1e] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {featuredProject.technologies.map((tech) => (
                        <span key={tech} className="text-[11px] font-mono text-[#929292] px-2.5 py-1 rounded-md bg-[#161616] border border-[#242424]">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span className="text-xs font-mono font-bold text-[#B6FF00] flex items-center gap-1">
                      VIEW LIVE PROJECT ↗
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </a>
        </motion.div>
      )}

      {/* Asymmetric 2-Column Grid for Remaining Projects */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10"
      >
        {remainingProjects.map((project: Project) => {
          const ctaUrl = project.url || `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hi TechieGuys, I'm interested in a project similar to ${project.title}`)}`;

          return (
            <motion.div key={project.id} variants={cardVariants} className="flex">
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block w-full"
              >
                <Card className="w-full h-full p-0 rounded-2xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all duration-400 overflow-hidden flex flex-col justify-between">
                  {/* Image Section */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0a] border-b border-[#1e1e1e]">
                    <Image
                      src={project.image}
                      alt={project.altText || `${project.title} showcase`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

                    {/* Category pill */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                      <span className="px-3 py-1 rounded-full bg-[#050505]/80 backdrop-blur-md border border-[#242424] text-[10px] font-mono tracking-wider uppercase text-[#B6FF00]">
                        {project.category}
                      </span>
                    </div>

                    {project.stats && (
                      <div className="absolute top-4 right-4 z-10">
                        <span className="px-2.5 py-1 rounded-full bg-[#050505]/80 backdrop-blur-md border border-[#242424] text-[10px] font-mono text-[#F5F5F5]">
                          {project.stats.label}: <span className="text-[#B6FF00] font-bold">{project.stats.value}</span>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-[#F5F5F5] group-hover:text-[#B6FF00] transition-colors flex items-center gap-1.5">
                          <span>{project.title}</span>
                          <ArrowUpRight className="w-4 h-4 text-[#929292] group-hover:text-[#B6FF00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-[#929292] leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#1e1e1e] flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="text-[10px] font-mono text-[#929292] px-2 py-0.5 rounded bg-[#161616] border border-[#242424]">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <span className="text-xs font-mono font-semibold text-[#929292] group-hover:text-[#B6FF00] transition-colors">
                        VISIT ↗
                      </span>
                    </div>
                  </div>
                </Card>
              </a>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

export default Portfolio;
