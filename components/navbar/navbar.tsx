'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    { name: 'Services', href: '/#services' },
    { name: 'Work', href: '/#portfolio' },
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
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.75 bg-linear-to-r from-blue-500 via-purple-500 to-blue-600 origin-left z-100"
        style={{ scaleX }}
      />

      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-black/80 backdrop-blur-md border-b border-zinc-900/80 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <span className="text-xl font-extrabold tracking-wider text-white group-hover:text-blue-500 transition-colors duration-200 flex items-center">
              TECHIE<span className="text-blue-500"> GUYS</span>
              <span className="text-neutral-400 font-semibold text-xs tracking-widest ml-2 uppercase group-hover:text-neutral-300 transition-colors duration-200">Technologies</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-200 relative py-1.5 group/nav"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover/nav:w-full" />
              </Link>
            ))}
          </nav>

          {/* Desktop Navigation CTA */}
          {!pathname?.startsWith('/admin') && (
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/admin"
                rel="nofollow"
                prefetch={false}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-zinc-900 border border-zinc-800 text-neutral-400 hover:text-white hover:border-zinc-700 hover:bg-zinc-800 transition-all duration-200 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                Admin
              </Link>
              <Link
                href="/#contact"
                onClick={(e) => handleLinkClick(e, '/#contact')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 border border-blue-500 text-white hover:bg-blue-500 hover:shadow-blue-500/25 transition-all duration-200 cursor-pointer shadow-lg shadow-blue-500/10"
              >
                Get Free Quote <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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
            transition={{ duration: 0.3 }}
            className="fixed inset-0 w-full h-full bg-black z-40 flex flex-col pt-24 px-6 md:hidden"
          >
            {/* Mobile Menu Links */}
            <nav aria-label="Mobile navigation" className="flex flex-col gap-6 text-center mt-8">
              {navLinks.map((link, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.name}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="block text-2xl font-bold text-neutral-300 hover:text-white transition-colors duration-200 py-2 border-b border-zinc-900/50"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Mobile Menu CTA */}
            {!pathname?.startsWith('/admin') && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 + 0.1 }}
                className="mt-12 text-center space-y-4"
              >
                <Link
                  href="/#contact"
                  onClick={(e) => handleLinkClick(e, '/#contact')}
                  className="inline-flex w-full items-center justify-center gap-2 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 hover:-translate-y-0.5 text-white font-bold transition-all duration-200 cursor-pointer shadow-lg shadow-blue-600/10 hover:shadow-blue-500/25"
                >
                  Get Free Quote
                </Link>
                <Link
                  href="/admin"
                  rel="nofollow"
                  prefetch={false}
                  className="inline-flex w-full items-center justify-center gap-2 py-4 rounded-xl bg-zinc-900 border border-zinc-800 text-neutral-400 hover:text-white hover:border-zinc-700 transition-all duration-200 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-blue-500" />
                  Admin Panel
                </Link>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
export default Navbar;
