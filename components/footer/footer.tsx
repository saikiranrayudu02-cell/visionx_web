'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { SITE_CONFIG, getWhatsAppLink, getEmailLink, getPhoneLink } from '@/lib/constants';
import { services } from '@/data/services';
import { Phone, Mail, Instagram, ArrowUp } from 'lucide-react';
import Image from 'next/image';

export function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const handleScrollTop = (e: React.MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
    <footer className="w-full bg-black border-t border-zinc-900/60 pt-16 pb-8 relative z-10 overflow-hidden">
      {/* Background glow decoration */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-zinc-900">
          {/* Brand Col */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <Link
              href="/"
              onClick={handleScrollTop}
              className="text-xl font-extrabold tracking-wider text-white group flex items-center gap-0.5 w-fit"
            >
              <span>TECHIE<span className="text-blue-500"> GUYS</span></span>
              <span className="text-neutral-400 font-semibold text-xs tracking-widest ml-2 uppercase group-hover:text-neutral-300 transition-colors duration-200">Technologies</span>
            </Link>
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              Premium websites, e-commerce platforms, custom web applications, and AI voice solutions engineered to make modern businesses stand out and grow online.
            </p>
          </div>

          {/* Navigation Links Col */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Navigation
            </h3>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
              {[
                { name: 'Home', href: '/' },
                { name: 'All Services', href: '/services' },
                { name: 'Featured Work', href: '/#portfolio' },
                { name: 'Our Process', href: '/#process' },
                { name: 'FAQ', href: '/#faq' },
                { name: 'Contact Us', href: '/#contact' },
              ].map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    if (link.href === '/') handleScrollTop(e);
                    else if (link.href.startsWith('/#')) handleHashLinkClick(e, link.href);
                  }}
                  className="text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Core Services Col */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Solutions
            </h3>
            <nav aria-label="Services navigation" className="flex flex-col gap-2.5">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  className="text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  {service.title}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Details Col */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Direct Contact
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={getWhatsAppLink("lead")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-400 hover:text-white flex items-center gap-2 transition-colors"
              >
                <Image 
                  src="/whatsapp.png" 
                  alt="Chat with Techie Guys on WhatsApp" 
                  width={16} 
                  height={16}
                  className="w-4 h-4 object-contain" 
                />
                <span>WhatsApp chat</span>
              </a>
              <a
                href={getPhoneLink()}
                className="text-sm text-neutral-400 hover:text-white flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-500" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
              <a
                href={getEmailLink()}
                className="text-sm text-neutral-400 hover:text-white flex items-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4 text-purple-500" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-400 hover:text-white flex items-center gap-2 transition-colors"
              >
                <Instagram className="w-4 h-4 text-rose-500" />
                <span>Instagram Profile</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom info */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-neutral-500 font-medium">
            &copy; 2026 {SITE_CONFIG.name}. All rights reserved.
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-neutral-400 hover:text-white transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            aria-label="Scroll to top"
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
