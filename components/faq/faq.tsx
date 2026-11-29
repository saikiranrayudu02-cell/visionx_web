'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqs, FAQItem } from '@/data/faq';
import { Card } from '@/components/ui/card';

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 scroll-mt-20 border-t border-[#161616]">
      {/* Background Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-[#172600]/20 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#242424] text-[11px] font-mono tracking-widest text-[#B6FF00] uppercase mb-4">
          <span>08 / CLARITY</span>
        </div>
        <h2
          id="faq-heading"
          className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F5] leading-tight"
        >
          Frequently Asked{' '}
          <span className="text-[#B6FF00]">Questions.</span>
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#929292] leading-relaxed">
          Clear answers regarding project timelines, technology stacks, custom features, and our engineering collaboration model.
        </p>
      </div>

      {/* Accordion List */}
      <div className="flex flex-col gap-4 relative z-10">
        {faqs.map((faq: FAQItem, idx: number) => {
          const isOpen = openIdx === idx;

          return (
            <Card
              key={idx}
              className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                isOpen
                  ? 'border-[#353535] bg-[#161616] shadow-[0_0_25px_rgba(182,255,0,0.05)]'
                  : 'border-[#242424] bg-[#111111] hover:border-[#353535]'
              }`}
            >
              <h3>
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between p-6 sm:p-7 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] transition-colors group"
                  aria-expanded={isOpen}
                  aria-controls={`faq-content-${idx}`}
                  id={`faq-trigger-${idx}`}
                >
                  <span className={`text-base sm:text-lg font-bold tracking-wide pr-6 transition-colors duration-200 ${
                    isOpen ? 'text-[#B6FF00]' : 'text-[#F5F5F5] group-hover:text-white'
                  }`}>
                    {faq.question}
                  </span>
                  <span className={`p-2 rounded-xl border shrink-0 transition-colors duration-300 ${
                    isOpen
                      ? 'bg-[#B6FF00] border-[#B6FF00] text-[#050505]'
                      : 'bg-[#161616] border-[#242424] text-[#929292] group-hover:text-[#F5F5F5]'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4 stroke-[2.5]" /> : <Plus className="w-4 h-4 stroke-[2.5]" />}
                  </span>
                </button>
              </h3>

              {/* Keep in SSR DOM for search engine indexing & AEO */}
              <motion.div
                id={`faq-content-${idx}`}
                role="region"
                aria-labelledby={`faq-trigger-${idx}`}
                initial={false}
                animate={{
                  height: isOpen ? 'auto' : 0,
                  opacity: isOpen ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 sm:px-7 sm:pb-7 text-xs sm:text-sm text-[#929292] leading-relaxed border-t border-[#242424] pt-4">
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
