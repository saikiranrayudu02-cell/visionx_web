'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Card } from '@/components/ui/card';
import { services } from '@/data/services';
import { SITE_CONFIG } from '@/lib/constants';

export function Services() {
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
    <section id="services" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-20">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 right-1/4 w-125 h-125 bg-purple-500/5 rounded-full blur-[180px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-wider text-blue-500 uppercase mb-3"
        >
          OUR EXPERTISE
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
        >
          What Can We Build For You?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed"
        >
          From a simple business website to a complete custom web application, we build digital products structured entirely around your corporate goals.
        </motion.p>
        <div className="mt-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>Explore Full Service Catalog</span>
            <Icons.ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Grid of services */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10"
      >
        {services.map((service) => {
          // Dynamically map icon name string to Lucide icon component
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const Icon = (Icons as any)[service.iconName] || Icons.HelpCircle;

          // Encode service-specific WhatsApp link
          const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(service.whatsAppSubject)}`;

          return (
            <motion.div key={service.id} variants={cardVariants} className="flex">
              <Card className="flex flex-col justify-between w-full glass-panel premium-glowing-card hover:-translate-y-1.5 transition-all duration-300 p-8 rounded-2xl border border-zinc-800 bg-zinc-950/30 group">
                <div>
                  {/* Top Header Card */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-blue-400 group-hover:text-blue-300 transition-all duration-300 group-hover:scale-110">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-blue-400 transition-colors duration-300">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Bullet features */}
                  <ul className="space-y-3 mb-8 border-t border-zinc-900/60 pt-6">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-300 group/item transition-colors duration-200 hover:text-white">
                        <Icons.Check className="w-4 h-4 text-blue-500 shrink-0 mt-0.5 group-hover/item:text-blue-400 group-hover/item:scale-110 transition-all duration-200" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Actions */}
                <div className="space-y-2.5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 hover:text-white text-zinc-300 text-sm font-semibold transition-all duration-200 cursor-pointer"
                  >
                    <span>{service.ctaText}</span>
                    <Icons.ArrowUpRight className="w-4 h-4 text-blue-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                  </a>
                  <Link
                    href={`/services/${service.id}`}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-neutral-400 hover:text-blue-400 transition-colors"
                  >
                    <span>Explore {service.title} Details</span>
                    <Icons.ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
export default Services;
