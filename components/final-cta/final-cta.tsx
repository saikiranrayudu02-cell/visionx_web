'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Mail, Instagram } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { SITE_CONFIG, getWhatsAppLink, getEmailLink, getPhoneLink } from '@/lib/constants';
import { QuoteForm } from '@/components/contact/quote-form';
import Image from 'next/image';

export function FinalCTA() {
  const contactChannels = [
    {
      name: "WhatsApp Us",
      desc: "Fastest response time",
      href: getWhatsAppLink("lead"),
      icon: MessageCircle,
      color: "hover:border-emerald-500/40 hover:bg-emerald-950/10",
      iconColor: "text-emerald-500",
      primary: true
    },
    {
      name: "Call Us Direct",
      desc: "Talk to our tech lead",
      href: getPhoneLink(),
      icon: Phone,
      color: "hover:border-blue-500/40 hover:bg-blue-950/10",
      iconColor: "text-blue-500",
      primary: false
    },
    {
      name: "Email Inquiry",
      desc: "Send project briefs",
      href: getEmailLink(),
      icon: Mail,
      color: "hover:border-purple-500/40 hover:bg-purple-950/10",
      iconColor: "text-purple-500",
      primary: false
    },
    {
      name: "Instagram Direct",
      desc: "Follow our updates",
      href: SITE_CONFIG.instagramUrl,
      icon: Instagram,
      color: "hover:border-rose-500/40 hover:bg-rose-950/10",
      iconColor: "text-rose-500",
      primary: false
    }
  ];

  return (
    <section id="contact" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-20">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-100 bg-linear-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-[140px] pointer-events-none animate-ambient" />

      <Card className="w-full glass-panel premium-glowing-card border border-zinc-800/80 bg-zinc-950/30 p-8 sm:p-12 md:p-16 rounded-3xl relative overflow-hidden flex flex-col items-center text-center">
        {/* Border glow decoration */}
        <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-blue-500/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-transparent via-purple-500/20 to-transparent" />

        {/* Small badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800/60 text-xs font-semibold text-blue-400 mb-6 tracking-wide hover:border-blue-500/30 transition-colors duration-300"
        >
          LET&apos;S WORK TOGETHER
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-white to-neutral-400 leading-[1.1] max-w-3xl"
        >
          Your Idea Deserves A Great Website.
        </motion.h2>

        {/* Supporting text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-neutral-400 max-w-xl leading-relaxed"
        >
          Tell us what you&apos;re building. We&apos;ll help you turn it into a digital experience your customers remember.
        </motion.p>

        {/* 2-Column Content Layout */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12 text-left relative z-20">
          {/* Column 1: Quote Form */}
          <div className="lg:col-span-7 w-full">
            <QuoteForm />
          </div>

          {/* Column 2: Direct Contact Pathways */}
          <div className="lg:col-span-5 flex flex-col justify-start pt-8">
            <h3 className="text-lg font-bold text-white mb-2">Or reach out directly</h3>
            <p className="text-xs text-neutral-400 mb-6 leading-relaxed">
              Prefer instant communication? Message or call us through any of these channels to discuss your project immediately.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {contactChannels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <motion.a
                    key={channel.name}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03, y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className={`flex flex-col items-center justify-center p-5 rounded-2xl border cursor-pointer text-center ${
                      channel.primary
                        ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/15'
                        : `bg-zinc-950/40 border-zinc-900 text-zinc-300 hover:text-white transition-colors duration-300 ${channel.color}`
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl mb-3 transition-all duration-300 ${channel.primary ? 'bg-white/10 text-white' : `bg-zinc-900 border border-zinc-800 ${channel.iconColor}`}`}>
                      {channel.name === "WhatsApp Us" ? (
                        <Image 
                          src="/whatsapp.png" 
                          alt="Chat with Techie Guys on WhatsApp" 
                          width={18} 
                          height={18}
                          className="w-4.5 h-4.5 object-contain"
                        />
                      ) : (
                        <Icon className="w-4.5 h-4.5" />
                      )}
                    </div>
                    <span className="text-xs font-bold tracking-wide">{channel.name}</span>
                    <span className={`text-[9px] mt-1 ${channel.primary ? 'text-blue-100' : 'text-neutral-500'}`}>{channel.desc}</span>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
export default FinalCTA;
