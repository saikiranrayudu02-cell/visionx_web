'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowUpRight } from 'lucide-react';
import { getWhatsAppLink, getPhoneLink } from '@/lib/constants';
import Image from 'next/image';

export function FloatingWidget() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStartProjectClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/#contact');
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Desktop Floating WhatsApp Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-6 right-6 z-40 hidden md:block"
          >
            <a
              href={getWhatsAppLink('lead')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-14 w-14 rounded-full shadow-xl shadow-black/40 hover:scale-105 transition-all duration-300 cursor-pointer relative group bg-[#111111] border border-[#242424] hover:border-[#B6FF00]/50 p-2.5 overflow-hidden"
              aria-label="Contact TechieGuys on WhatsApp"
            >
              <Image 
                src="/whatsapp.png" 
                alt="Chat with TechieGuys on WhatsApp" 
                width={32}
                height={32}
                className="object-contain"
              />
              {/* Tooltip */}
              <span className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-[#111111] border border-[#242424] text-[#F5F5F5] text-xs font-mono font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                Start Your Project
              </span>
            </a>
          </motion.div>

          {/* Mobile Sticky Bottom CTA Bar */}
          <motion.div
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            exit={{ y: 80 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 w-full z-40 md:hidden bg-[#050505]/90 backdrop-blur-lg border-t border-[#242424] px-4 py-3 flex items-center justify-between gap-2.5 safe-bottom"
          >
            {/* WhatsApp link */}
            <a
              href={getWhatsAppLink('lead')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#111111] border border-[#242424] text-[#F5F5F5] font-bold text-xs font-mono transition-colors cursor-pointer"
            >
              <Image 
                src="/whatsapp.png" 
                alt="" 
                width={14} 
                height={14}
                className="object-contain" 
              />
              <span>WhatsApp</span>
            </a>

            {/* Direct Phone Call */}
            <a
              href={getPhoneLink()}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#111111] border border-[#242424] text-[#F5F5F5] font-bold text-xs font-mono transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-[#B6FF00]" />
              <span>Call Us</span>
            </a>

            {/* Scroll to Contact Form */}
            <Link
              href="/#contact"
              onClick={handleStartProjectClick}
              className="flex-1 inline-flex items-center justify-center gap-1 py-3 rounded-xl bg-[#B6FF00] text-[#050505] font-extrabold text-xs font-mono tracking-wider transition-colors cursor-pointer"
            >
              <span>Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default FloatingWidget;
