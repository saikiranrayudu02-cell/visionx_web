'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection for single-page scrolling
      if (pathname === '/') {
        const sections = [
          { id: 'contact', name: 'Contact' },
          { id: 'ai-voice', name: 'AI Solutions' },
          { id: 'process', name: 'Process' },
          { id: 'services', name: 'Services' },
          { id: 'portfolio', name: 'Work' },
          { id: 'why-techie-guys', name: 'About' },
        ];

        let found = false;
        for (const sec of sections) {
          const el = document.getElementById(sec.id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 200 && rect.bottom >= 200) {
              setActiveSection(sec.name);
              found = true;
              break;
            }
          }
        }
        if (!found && window.scrollY < 300) {
          setActiveSection('Home');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Work', href: '/#portfolio' },
    { name: 'Services', href: '/#services' },
    { name: 'AI Solutions', href: '/#ai-voice' },
    { name: 'Process', href: '/#process' },
    { name: 'About', href: '/#why-techie-guys' },
    { name: 'Contact', href: '/#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false);

    if (href === '/') {
      if (pathname === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (href.startsWith('/#')) {
      const hash = href.slice(1);
      if (pathname === '/') {
        e.preventDefault();
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        e.preventDefault();
        router.push(href);
      }
    }
  };

  return (
    <>
      {/* Scroll Progress Bar — Electric Lime */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#B6FF00] shadow-[0_0_12px_#B6FF00] origin-left z-100"
        style={{ scaleX }}
      />

      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#050505]/85 backdrop-blur-md border-b border-[#242424] py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Wordmark */}
          <Link
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-3 group cursor-pointer"
            aria-label="TechieGuys Home"
          >
            <div className="relative w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-[#111111] border border-[#242424] group-hover:border-[#B6FF00]/40 transition-colors duration-300 overflow-hidden">
              <Image
                src="/icon-192.png"
                alt="TG Logo"
                width={28}
                height={28}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-extrabold tracking-wider text-[#F5F5F5] group-hover:text-white transition-colors duration-200 flex items-center">
                TECHIE<span className="text-[#B6FF00]">GUYS</span>
              </span>
              <span className="text-[9px] font-mono tracking-[0.2em] text-[#929292] uppercase -mt-0.5">
                STUDIO
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.name;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-xs font-semibold uppercase tracking-wider transition-colors duration-200 relative py-1 ${
                    isActive ? 'text-[#F5F5F5]' : 'text-[#929292] hover:text-[#F5F5F5]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveDot"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#B6FF00] shadow-[0_0_8px_#B6FF00]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Navigation CTA */}
          <div className="hidden md:flex items-center gap-3">
            {!pathname?.startsWith('/admin') && (
              <Link
                href="/admin"
                rel="nofollow"
                prefetch={false}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-medium rounded-lg bg-[#111111] border border-[#242424] text-[#929292] hover:text-[#F5F5F5] hover:border-[#353535] transition-all duration-200 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#B6FF00]" />
                Admin
              </Link>
            )}

            <Link
              href="/#contact"
              onClick={(e) => handleLinkClick(e, '/#contact')}
              className="inline-flex items-center gap-1.5 px-4.5 py-2.5 text-xs font-bold rounded-lg bg-[#B6FF00] text-[#050505] hover:bg-[#CCFF40] hover:shadow-[0_0_20px_rgba(182,255,0,0.35)] transition-all duration-200 cursor-pointer active:scale-95"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-[#929292] hover:text-[#F5F5F5] transition-colors cursor-pointer rounded-lg bg-[#111111] border border-[#242424]"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-5 h-5 text-[#B6FF00]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 w-full h-full bg-[#050505] z-40 flex flex-col pt-24 px-6 lg:hidden overflow-y-auto"
          >
            <div className="flex items-center gap-3 pb-6 border-b border-[#242424]">
              <Image
                src="/icon-192.png"
                alt="TG Logo"
                width={36}
                height={36}
                className="object-contain"
              />
              <span className="text-lg font-extrabold tracking-wider text-[#F5F5F5]">
                TECHIE<span className="text-[#B6FF00]">GUYS</span>
              </span>
            </div>

            {/* Mobile Menu Links */}
            <nav aria-label="Mobile navigation" className="flex flex-col gap-4 text-left mt-6">
              {navLinks.map((link, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  key={link.name}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="flex items-center justify-between text-xl font-bold text-[#F5F5F5] hover:text-[#B6FF00] transition-colors duration-200 py-3 border-b border-[#161616]"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#929292]" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Mobile Menu CTA */}
            <div className="mt-8 pb-10 space-y-3">
              <Link
                href="/#contact"
                onClick={(e) => handleLinkClick(e, '/#contact')}
                className="inline-flex w-full items-center justify-center gap-2 py-3.5 rounded-xl bg-[#B6FF00] text-[#050505] font-bold text-sm tracking-wide transition-all duration-200 cursor-pointer shadow-lg shadow-[#B6FF00]/15"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              {!pathname?.startsWith('/admin') && (
                <Link
                  href="/admin"
                  rel="nofollow"
                  prefetch={false}
                  onClick={() => setIsOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 py-3 rounded-xl bg-[#111111] border border-[#242424] text-[#929292] hover:text-[#F5F5F5] text-xs font-mono transition-all duration-200 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-[#B6FF00]" />
                  Admin Panel
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
