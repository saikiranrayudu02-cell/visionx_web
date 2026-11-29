'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { SITE_CONFIG, getWhatsAppLink, getEmailLink, getPhoneLink } from '@/lib/constants';
import { services } from '@/data/services';
import { Phone, Mail, Instagram, ArrowUp, MessageCircle } from 'lucide-react';

export function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const handleScrollTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHashLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#')) {
      e.preventDefault();
      const hash = href.slice(1);
      if (pathname === '/') {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        router.push(href);
      }
    }
  };

  return (
    <footer className="w-full bg-[#050505] border-t border-[#242424] pt-20 pb-12 relative z-10 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#172600]/20 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation & Contact Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-[#242424]">
          {/* Brand Col */}
          <div className="md:col-span-4 flex flex-col gap-5">
            <Link
              href="/"
              onClick={handleScrollTop}
              className="flex items-center gap-3 group w-fit cursor-pointer"
            >
              <div className="w-9 h-9 rounded-lg bg-[#111111] border border-[#242424] flex items-center justify-center group-hover:border-[#B6FF00]/40 transition-colors">
                <Image
                  src="/icon-192.png"
                  alt="TG Logo"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-extrabold tracking-wider text-[#F5F5F5] group-hover:text-white transition-colors">
                TECHIE<span className="text-[#B6FF00]">GUYS</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-[#929292] max-w-sm leading-relaxed">
              Bespoke websites, high-converting storefronts, full-stack web applications, and autonomous voice AI solutions built for ambitious businesses.
            </p>
            <div className="text-[11px] font-mono text-[#737373] tracking-widest uppercase">
              STUDIO • DESIGN • INTELLIGENCE
            </div>
          </div>

          {/* Navigation Links Col */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#F5F5F5]">
              Navigation
            </h3>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
              {[
                { name: 'Home', href: '/' },
                { name: 'All Services', href: '/services' },
                { name: 'Selected Work', href: '/#portfolio' },
                { name: 'AI Workforce', href: '/#ai-voice' },
                { name: 'Process', href: '/#process' },
                { name: 'About Studio', href: '/#why-techie-guys' },
                { name: 'Contact Us', href: '/#contact' },
              ].map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    if (link.href === '/') handleScrollTop(e);
                    else if (link.href.startsWith('/#')) handleHashLinkClick(e, link.href);
                  }}
                  className="text-xs text-[#929292] hover:text-[#B6FF00] transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Core Services Col */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#F5F5F5]">
              Capabilities
            </h3>
            <nav aria-label="Services navigation" className="flex flex-col gap-2.5">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  className="text-xs text-[#929292] hover:text-[#B6FF00] transition-colors duration-200"
                >
                  {service.title}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Details Col */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#F5F5F5]">
              Connect
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={getWhatsAppLink('lead')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#929292] hover:text-[#B6FF00] flex items-center gap-2.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B6FF00]" />
                <span>WhatsApp Instant Chat</span>
              </a>
              <a
                href={getPhoneLink()}
                className="text-xs text-[#929292] hover:text-[#B6FF00] flex items-center gap-2.5 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#929292]" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
              <a
                href={getEmailLink()}
                className="text-xs text-[#929292] hover:text-[#B6FF00] flex items-center gap-2.5 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#929292]" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#929292] hover:text-[#B6FF00] flex items-center gap-2.5 transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#929292]" />
                <span>Instagram Profile</span>
              </a>
            </div>
          </div>
        </div>

        {/* Oversized Signature Wordmark */}
        <div className="pt-12 pb-8 overflow-hidden select-none pointer-events-none text-center">
          <div className="text-[clamp(3rem,13vw,11rem)] font-black tracking-tighter leading-none">
            <span className="bg-gradient-to-b from-[#353535] via-[#222222] to-[#0D0D0D] bg-clip-text text-transparent">
              TECHIE
            </span>
            <span className="bg-gradient-to-b from-[#B6FF00]/35 via-[#B6FF00]/15 to-[#172600]/20 bg-clip-text text-transparent">
              GUYS
            </span>
          </div>
        </div>

        {/* Footer Bottom info */}
        <div className="pt-6 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs font-mono text-[#737373]">
            &copy; 2026 {SITE_CONFIG.name}. All rights reserved. Built for what&apos;s next.
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-3.5 py-2 rounded-xl bg-[#111111] hover:bg-[#161616] border border-[#242424] hover:border-[#353535] text-[#929292] hover:text-[#B6FF00] transition-all cursor-pointer flex items-center gap-2 text-xs font-mono uppercase tracking-wider"
            aria-label="Scroll to top of page"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
