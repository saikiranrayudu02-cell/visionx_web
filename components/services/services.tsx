'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Globe, 
  ShoppingBag, 
  Cpu, 
  Layout, 
  Calendar, 
  ArrowUpRight,
  CheckCircle2,
  Mic,
  Database,
  Zap
} from 'lucide-react';
import { Card } from '@/components/ui/card';

export function Services() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } },
  };

  return (
    <section id="services" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 scroll-mt-20">
      {/* Background Subtle Accent Glow */}
      <div className="absolute top-1/2 right-1/4 w-[480px] h-[480px] bg-[#172600]/25 rounded-full blur-[180px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 relative z-10 border-b border-[#242424] pb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#B6FF00] uppercase mb-4">
            <span>02 / OUR EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F5] leading-tight">
            Built for{' '}
            <span className="text-[#B6FF00]">what&apos;s next.</span>
          </h2>
        </div>
        <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end gap-2">
          <p className="text-sm sm:text-base text-[#929292] max-w-md leading-relaxed text-left md:text-right">
            Full-spectrum digital capabilities from bespoke high-converting websites to complex cloud software and autonomous voice AI.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#B6FF00] hover:text-[#CCFF40] transition-colors"
          >
            <span>VIEW COMPLETE CATALOG</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Interactive Bento Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10"
      >
        {/* BENTO CARD 1 (Span 2 cols): Business Websites & Web Design */}
        <motion.div variants={cardVariants} className="md:col-span-2 flex">
          <Card className="w-full p-8 sm:p-10 rounded-3xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all duration-400 flex flex-col justify-between group relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] group-hover:scale-105 transition-transform">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#929292] uppercase">ARCHITECTURE & BRAND</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] group-hover:text-white transition-colors">
                    Custom Business Websites
                  </h3>
                </div>
              </div>

              <Link
                href="/services/business-websites"
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#161616] border border-[#242424] text-xs font-mono text-[#929292] group-hover:text-[#B6FF00] group-hover:border-[#B6FF00]/40 transition-all"
              >
                <span>SPECIFICATIONS</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <p className="text-sm sm:text-base text-[#929292] leading-relaxed mb-8 max-w-xl">
              Engineered with bespoke Next.js architecture, strict Core Web Vitals compliance, and conversion-focused UX designed to establish dominant market authority.
            </p>

            {/* Visual Bento Feature Element: Interactive Browser Preview */}
            <div className="rounded-2xl bg-[#0a0a0a] border border-[#242424] p-4 sm:p-5 relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#1c1c1c] text-xs font-mono text-[#929292]">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#353535]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#353535]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#353535]" />
                  </div>
                  <span className="text-[11px] text-[#737373] ml-2">https://yourbrand.com</span>
                </div>
                <span className="text-[#B6FF00] text-[10px] font-semibold">100/100 LIGHTHOUSE</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {['Sub-Second Load', 'Dynamic SEO Schema', 'Mobile-First Viewports', 'Direct WhatsApp Routing'].map((feat) => (
                  <div key={feat} className="flex items-center gap-2 text-[#929292]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#B6FF00] shrink-0" />
                    <span className="text-[11px] leading-tight">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* BENTO CARD 2: Web Applications */}
        <motion.div variants={cardVariants} className="flex">
          <Card className="w-full p-8 rounded-3xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all duration-400 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] group-hover:scale-105 transition-transform">
                  <Cpu className="w-6 h-6" />
                </div>
                <Link
                  href="/services/web-applications"
                  className="w-8 h-8 rounded-full bg-[#161616] border border-[#242424] flex items-center justify-center text-[#929292] group-hover:text-[#B6FF00] group-hover:border-[#B6FF00]/40 transition-all"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <span className="text-[10px] font-mono tracking-widest text-[#929292] uppercase block mb-1">FULL-STACK CLOUD</span>
              <h3 className="text-xl font-bold text-[#F5F5F5] group-hover:text-white transition-colors mb-3">
                Web Applications
              </h3>

              <p className="text-xs sm:text-sm text-[#929292] leading-relaxed mb-6">
                Enterprise dashboards, role-based CRM portals, and scalable cloud APIs built on Next.js, PostgreSQL, and TypeScript.
              </p>
            </div>

            {/* UI Dashboard Mini Widget */}
            <div className="p-4 rounded-xl bg-[#0a0a0a] border border-[#242424] space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#929292]">
                <span className="flex items-center gap-1.5">
                  <Database className="w-3 h-3 text-[#B6FF00]" />
                  POSTGRESQL / PRISMA
                </span>
                <span className="text-[#00DC82]">REALTIME</span>
              </div>
              <div className="h-1.5 w-full bg-[#242424] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#B6FF00] to-[#00DC82] w-[88%]" />
              </div>
            </div>
          </Card>
        </motion.div>

        {/* BENTO CARD 3: AI Voice Agents & Intelligence */}
        <motion.div variants={cardVariants} className="flex">
          <Card className="w-full p-8 rounded-3xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all duration-400 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] group-hover:scale-105 transition-transform">
                  <Mic className="w-6 h-6" />
                </div>
                <Link
                  href="/services/ai-solutions"
                  className="w-8 h-8 rounded-full bg-[#161616] border border-[#242424] flex items-center justify-center text-[#929292] group-hover:text-[#B6FF00] group-hover:border-[#B6FF00]/40 transition-all"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <span className="text-[10px] font-mono tracking-widest text-[#929292] uppercase block mb-1">CONVERSATIONAL AI</span>
              <h3 className="text-xl font-bold text-[#F5F5F5] group-hover:text-white transition-colors mb-3">
                AI Voice Agents
              </h3>

              <p className="text-xs sm:text-sm text-[#929292] leading-relaxed mb-6">
                Multilingual AI callers that answer customer queries, qualify leads, and log data in real-time.
              </p>
            </div>

            {/* Audio Waveform Graphic */}
            <div className="p-4 rounded-xl bg-[#0a0a0a] border border-[#242424]">
              <div className="flex items-center justify-between mb-2 text-[10px] font-mono text-[#929292]">
                <span className="text-[#B6FF00]">3 LANGUAGES</span>
                <span>LATENCY &lt; 300MS</span>
              </div>
              <div className="flex items-center justify-between h-7 gap-1">
                {[40, 75, 30, 90, 60, 100, 45, 80, 50, 95, 35, 70, 85].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className="w-1.5 rounded-full bg-[#B6FF00]/70 group-hover:bg-[#B6FF00] transition-all"
                  />
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* BENTO CARD 4 (Span 2 cols): E-Commerce Stores */}
        <motion.div variants={cardVariants} className="md:col-span-2 flex">
          <Card className="w-full p-8 sm:p-10 rounded-3xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all duration-400 flex flex-col justify-between group relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] group-hover:scale-105 transition-transform">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#929292] uppercase">HIGH CONVERSION</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] group-hover:text-white transition-colors">
                    E-Commerce Storefronts
                  </h3>
                </div>
              </div>

              <Link
                href="/services/e-commerce"
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#161616] border border-[#242424] text-xs font-mono text-[#929292] group-hover:text-[#B6FF00] group-hover:border-[#B6FF00]/40 transition-all"
              >
                <span>SPECIFICATIONS</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <p className="text-sm sm:text-base text-[#929292] leading-relaxed mb-8 max-w-xl">
              High-speed shopping carts, zero-friction checkout, automated inventory sync, and multi-currency payment integration designed to maximize average order value.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {['Instant Checkout', 'Multi-Payment Gateway', 'Inventory Sync Engine', 'WhatsApp Order Flow'].map((feat) => (
                <div key={feat} className="p-3 rounded-xl bg-[#0a0a0a] border border-[#242424] flex items-center gap-2 text-[#929292]">
                  <Zap className="w-3.5 h-3.5 text-[#B6FF00] shrink-0" />
                  <span className="text-[11px] font-mono text-[#F5F5F5]">{feat}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* BENTO CARD 5: Online Booking Systems */}
        <motion.div variants={cardVariants} className="flex">
          <Card className="w-full p-8 rounded-3xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all duration-400 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] group-hover:scale-105 transition-transform">
                  <Calendar className="w-6 h-6" />
                </div>
                <Link
                  href="/services/booking-systems"
                  className="w-8 h-8 rounded-full bg-[#161616] border border-[#242424] flex items-center justify-center text-[#929292] group-hover:text-[#B6FF00] group-hover:border-[#B6FF00]/40 transition-all"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <span className="text-[10px] font-mono tracking-widest text-[#929292] uppercase block mb-1">AUTOMATION</span>
              <h3 className="text-xl font-bold text-[#F5F5F5] group-hover:text-white transition-colors mb-3">
                Booking Systems
              </h3>

              <p className="text-xs sm:text-sm text-[#929292] leading-relaxed mb-6">
                Interactive reservation portals with automated reminders, calendar sync, and deposit processing for clinics and studios.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0a0a0a] border border-[#242424] flex items-center justify-between text-xs font-mono">
              <span className="text-[#929292]">SLOT AVAILABILITY</span>
              <span className="text-[#B6FF00] font-bold">24/7 LIVE</span>
            </div>
          </Card>
        </motion.div>

        {/* BENTO CARD 6 (Span 2 cols on desktop): Landing Pages */}
        <motion.div variants={cardVariants} className="md:col-span-2 flex">
          <Card className="w-full p-8 rounded-3xl bg-[#111111] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all duration-400 flex flex-col sm:flex-row items-center justify-between gap-6 group">
            <div className="max-w-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00]">
                  <Layout className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#929292] uppercase">GROWTH & CAMPAIGNS</span>
                  <h3 className="text-xl font-bold text-[#F5F5F5] group-hover:text-white transition-colors">
                    High-Converting Landing Pages
                  </h3>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#929292] leading-relaxed">
                Laser-focused single page sites designed for product launches and ad campaigns. Built to convert paid traffic into qualified leads.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <Link
                href="/services/landing-pages"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#B6FF00] text-[#050505] font-bold text-xs font-mono uppercase tracking-wider hover:bg-[#CCFF40] transition-all cursor-pointer shadow-md shadow-[#B6FF00]/15"
              >
                <span>EXPLORE LANDING PAGES</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Services;
