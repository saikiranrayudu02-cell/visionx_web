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
      // Show widget only after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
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
          {/* Desktop Floating WhatsApp Button (visible only on md screens and up) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-6 right-6 z-40 hidden md:block"
          >
            <a
              href={getWhatsAppLink("lead")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-14 w-14 rounded-full shadow-xl shadow-emerald-600/20 hover:shadow-emerald-500/35 transition-all duration-300 hover:scale-105 cursor-pointer relative group bg-transparent overflow-hidden"
              aria-label="Contact on WhatsApp"
            >
              <Image 
                src="/whatsapp.png" 
                alt="Chat with Techie Guys on WhatsApp" 
                fill
                sizes="56px"
                className="object-contain"
              />
              {/* Tooltip */}
              <span className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-neutral-300 text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                Start Your Project
              </span>
            </a>
          </motion.div>

          {/* Mobile Sticky Bottom CTA Bar (visible only on mobile) */}
          <motion.div
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            exit={{ y: 80 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 w-full z-40 md:hidden bg-black/85 backdrop-blur-lg border-t border-zinc-900/80 px-4 py-3 flex items-center justify-between gap-3 safe-bottom"
          >
            {/* WhatsApp link */}
            <a
              href={getWhatsAppLink("lead")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <Image 
                src="/whatsapp.png" 
                alt="" 
                width={16} 
                height={16}
                className="w-4 h-4 object-contain brightness-0 invert" 
              />
              <span>WhatsApp</span>
            </a>

            {/* Direct Phone Call */}
            <a
              href={getPhoneLink()}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold text-xs transition-colors cursor-pointer"
            >
              <Phone className="w-4 h-4 text-blue-500" />
              <span>Call Us</span>
            </a>

            {/* Scroll to Contact Form */}
            <Link
              href="/#contact"
              onClick={handleStartProjectClick}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-blue-600 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              <span>Start Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
export default FloatingWidget;
