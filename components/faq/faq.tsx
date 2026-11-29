'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqs, FAQItem } from '@/data/faq';
import { Card } from '@/components/ui/card';

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    if (openIdx === idx) {
      setOpenIdx(null);
    } else {
      setOpenIdx(idx);
    }
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-20">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-wider text-blue-500 uppercase mb-3"
        >
          COMMON INQUIRIES
        </motion.div>
        <motion.h2
          id="faq-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
        >
          Frequently Asked Questions
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed"
        >
          Get quick answers regarding timelines, platform compatibility, custom features, and our collaborative design approach.
        </motion.p>
      </div>

      {/* Accordion container */}
      <div className="flex flex-col gap-4 relative z-10">
        {faqs.map((faq: FAQItem, idx: number) => {
          const isOpen = openIdx === idx;
          return (
            <Card
              key={idx}
              className={`glass-panel border rounded-xl overflow-hidden transition-all duration-300 ${
                isOpen
                  ? 'border-blue-500/50 bg-zinc-950/40 shadow-[0_0_20px_rgba(59,130,246,0.06)]'
                  : 'border-zinc-800/60 bg-zinc-950/20 hover:border-zinc-700'
              }`}
            >
              {/* WAI-ARIA Accordion Heading + Trigger */}
              <h3>
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-colors duration-200 group"
                  aria-expanded={isOpen}
                  aria-controls={`faq-content-${idx}`}
                  id={`faq-trigger-${idx}`}
                >
                  <span className={`text-base sm:text-lg font-bold tracking-wide pr-6 transition-colors duration-200 ${
                    isOpen ? 'text-blue-400' : 'text-white group-hover:text-blue-400'
                  }`}>
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`p-1.5 rounded-lg border shrink-0 transition-colors duration-300 ${
                      isOpen ? 'bg-blue-600/10 border-blue-500/30 text-blue-500' : 'bg-zinc-900 border-zinc-800 text-neutral-400'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </motion.span>
                </button>
              </h3>

              {/* Accordion content — kept in SSR DOM for crawlability & AEO/GEO */}
              <motion.div
                id={`faq-content-${idx}`}
                role="region"
                aria-labelledby={`faq-trigger-${idx}`}
                aria-hidden={!isOpen}
                initial={false}
                animate={{
                  height: isOpen ? 'auto' : 0,
                  opacity: isOpen ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 pt-0 border-t border-zinc-900/60 text-sm text-neutral-400 leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
export default FAQ;
