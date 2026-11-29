'use client';

import React from 'react';

/**
 * AfterWebsite — A premium, Techie Guys-designed version of the same restaurant.
 * Built with HTML/CSS for responsiveness and accessibility.
 * Uses modern design patterns to create an immediately obvious transformation.
 */
export function AfterWebsite() {
  return (
    <div aria-hidden="true" className="w-full h-full bg-[#0a0a0f] text-white overflow-hidden select-none pointer-events-none" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Modern Navbar */}
      <div className="px-4 py-2.5 flex items-center justify-between border-b border-white/5 bg-[#0a0a0f]/90 backdrop-blur-sm">
        <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase bg-linear-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
          Classic
        </span>
        <div className="flex gap-3 sm:gap-4 items-center">
          {['Menu', 'About', 'Gallery'].map((item) => (
            <span key={item} className="text-[8px] sm:text-[10px] text-zinc-400 tracking-wider uppercase cursor-default">
              {item}
            </span>
          ))}
          <span className="text-[7px] sm:text-[9px] bg-amber-500 text-black font-bold px-2 py-0.5 rounded-full uppercase tracking-wider cursor-default">
            Reserve
          </span>
        </div>
      </div>

      {/* Premium Hero */}
      <div className="relative px-5 py-6 sm:py-8">
        {/* Subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-amber-500/10 rounded-full blur-[60px] pointer-events-none" />

        <div className="relative text-center">
          <div className="text-[7px] sm:text-[8px] text-amber-400/80 uppercase tracking-[0.3em] mb-2 font-medium">
            A Taste Worth Remembering
          </div>
          <p className="text-base sm:text-xl font-bold leading-tight mb-2 bg-linear-to-b from-white to-zinc-400 bg-clip-text text-transparent">
            Authentic Food.
            <br />
            <span className="bg-linear-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
              Modern Experience.
            </span>
          </p>
          <p className="text-[8px] sm:text-[10px] text-zinc-500 max-w-60 mx-auto leading-relaxed mb-4">
            Where tradition meets contemporary elegance. Every dish tells a story.
          </p>
          <span className="inline-block bg-linear-to-r from-amber-500 to-orange-500 text-black text-[8px] sm:text-[10px] font-bold px-5 py-1.5 rounded-full cursor-default uppercase tracking-wider shadow-lg shadow-amber-500/20">
            Reserve a Table
          </span>
        </div>
      </div>

      {/* Social Proof */}
      <div className="flex items-center justify-center gap-1.5 py-2 bg-white/2 border-y border-white/5">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-[8px] sm:text-[10px] text-amber-400">★</span>
          ))}
        </div>
        <span className="text-[7px] sm:text-[9px] text-zinc-500 ml-1">Loved by 2,400+ guests</span>
      </div>

      {/* Feature Cards */}
      <div className="px-4 py-4 grid grid-cols-3 gap-2">
        {[
          { emoji: '🍽️', label: 'Fine Dining', sub: 'Curated menu' },
          { emoji: '🥂', label: 'Events', sub: 'Private dining' },
          { emoji: '📱', label: 'Order Online', sub: 'Delivery & pickup' },
        ].map((item) => (
          <div
            key={item.label}
            className="text-center py-2.5 px-1.5 rounded-xl bg-white/3 border border-white/5"
          >
            <div className="text-sm mb-1">{item.emoji}</div>
            <div className="text-[8px] sm:text-[9px] font-semibold text-white">{item.label}</div>
            <div className="text-[6px] sm:text-[7px] text-zinc-600 mt-0.5">{item.sub}</div>
          </div>
        ))}
      </div>

      {/* Modern Footer */}
      <div className="px-4 py-2 border-t border-white/5 flex items-center justify-between">
        <span className="text-[6px] sm:text-[7px] text-zinc-600">© 2025 Classic — Designed by Techie Guys</span>
        <div className="flex gap-2">
          {['IG', 'FB', 'G'].map((s) => (
            <span key={s} className="text-[6px] sm:text-[7px] text-zinc-600 border border-white/5 rounded-full w-4 h-4 flex items-center justify-center cursor-default">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AfterWebsite;
