'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Mail, Instagram, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppLink, getEmailLink, getPhoneLink } from '@/lib/constants';
import { QuoteForm } from '@/components/contact/quote-form';

export function FinalCTA() {
  const contactChannels = [
    {
      name: 'WhatsApp Direct',
      desc: 'Instant consultation & replies',
      href: getWhatsAppLink('lead'),
      icon: MessageCircle,
      badge: 'FASTEST',
    },
    {
      name: 'Direct Call',
      desc: 'Speak directly with our technical lead',
      href: getPhoneLink(),
      icon: Phone,
      badge: 'DIRECT',
    },
    {
      name: 'Email Brief',
      desc: 'Send RFPs and architecture specs',
      href: getEmailLink(),
      icon: Mail,
      badge: 'DETAILED',
    },
    {
      name: 'Instagram',
      desc: 'Follow product launches & case studies',
      href: SITE_CONFIG.instagramUrl,
      icon: Instagram,
      badge: 'SOCIAL',
    },
  ];

  return (
    <section id="contact" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 scroll-mt-20 border-t border-[#161616]">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#172600]/30 rounded-full blur-[200px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#242424] text-[11px] font-mono tracking-widest text-[#B6FF00] uppercase mb-4"
        >
          <span>INITIATE ENGAGEMENT</span>
        </motion.div>

        {/* Exact Headline: LET'S BUILD WHAT'S NEXT. */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.0] text-[#F5F5F5] select-none"
        >
          LET&apos;S BUILD
          <br />
          <span className="text-[#B6FF00] drop-shadow-[0_0_35px_rgba(182,255,0,0.25)]">
            WHAT&apos;S NEXT.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-[#929292] max-w-xl mx-auto leading-relaxed"
        >
          Have an idea? Let&apos;s turn it into something exceptional.
        </motion.p>
      </div>

      {/* 2-Column Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Column 1: Quote Form */}
        <div className="lg:col-span-7 w-full">
          <QuoteForm />
        </div>

        {/* Column 2: Direct Contact Pathways */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="p-8 rounded-3xl bg-[#111111] border border-[#242424] shadow-2xl">
            <span className="text-[10px] font-mono tracking-widest text-[#B6FF00] uppercase block mb-1">
              DIRECT PATHWAYS
            </span>
            <h3 className="text-xl font-bold text-[#F5F5F5] mb-2">
              Connect in Real Time
            </h3>
            <p className="text-xs sm:text-sm text-[#929292] leading-relaxed mb-6">
              Prefer an immediate conversation? Reach us directly across verified corporate channels.
            </p>

            <div className="space-y-3">
              {contactChannels.map((channel) => {
                const Icon = channel.icon;

                return (
                  <a
                    key={channel.name}
                    href={channel.href}
                    target={channel.name.includes('Direct') || channel.name.includes('Call') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-[#0a0a0a] border border-[#242424] hover:border-[#353535] hover:bg-[#161616] transition-all flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#161616] border border-[#242424] flex items-center justify-center text-[#929292] group-hover:text-[#B6FF00] group-hover:border-[#B6FF00]/40 transition-all">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#F5F5F5] group-hover:text-white transition-colors">
                          {channel.name}
                        </h4>
                        <p className="text-[11px] text-[#929292]">
                          {channel.desc}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-mono tracking-wider text-[#929292] px-2 py-0.5 rounded bg-[#161616] border border-[#242424] uppercase">
                        {channel.badge}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#929292] group-hover:text-[#B6FF00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-[#1e1e1e] flex items-center justify-between text-xs font-mono text-[#929292]">
              <span>RESPONSE TIME</span>
              <span className="text-[#B6FF00] font-bold">&lt; 2 HOURS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;
