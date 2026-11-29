'use client';

import React from 'react';

/**
 * BeforeWebsite — An intentionally outdated restaurant website mockup.
 * Built with HTML/CSS to be responsive, accessible, and editable.
 * Deliberately uses dated design patterns to contrast with AfterWebsite.
 */
export function BeforeWebsite() {
  return (
    <div aria-hidden="true" className="w-full h-full bg-[#f5f5f0] text-[#333] overflow-hidden select-none pointer-events-none" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
      {/* Dated Navbar */}
      <div className="bg-[#8B4513] px-3 py-2 flex items-center justify-between border-b-2 border-[#6B3410]">
        <span className="text-white text-[10px] sm:text-xs font-bold tracking-wide uppercase">
          Classic Restaurant
        </span>
        <div className="flex gap-2 sm:gap-3">
          {['Home', 'About', 'Menu', 'Contact'].map((item) => (
            <span key={item} className="text-[#f5deb3] text-[8px] sm:text-[10px] hover:text-white cursor-default">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Dated Hero */}
      <div className="text-center py-6 sm:py-8 px-4 bg-[#f5f5f0] border-b border-[#ddd]">
        <div className="text-[8px] sm:text-[10px] text-[#8B4513] uppercase tracking-widest mb-2">
          ★ EST. 1998 ★
        </div>
        <p className="text-sm sm:text-lg font-bold text-[#333] mb-2" style={{ fontFamily: 'Georgia, serif' }}>
          Welcome to our Restaurant
        </p>
        <p className="text-[9px] sm:text-xs text-[#777] max-w-70 mx-auto leading-relaxed mb-4">
          We provide quality food for our customers. Visit us today for a wonderful dining experience.
        </p>
        <span className="inline-block bg-[#8B4513] text-white text-[8px] sm:text-[10px] px-4 py-1.5 rounded-sm border-none uppercase tracking-wider cursor-default">
          Contact Us
        </span>
      </div>

      {/* Dated Content */}
      <div className="px-4 py-4 sm:py-6 text-center">
        <p className="text-[10px] sm:text-xs font-bold text-[#555] uppercase tracking-wider mb-3 border-b border-[#ccc] pb-2">
          Opening Hours
        </p>
        <div className="space-y-1">
          <p className="text-[8px] sm:text-[10px] text-[#666]">Monday – Sunday</p>
          <p className="text-[9px] sm:text-[11px] text-[#444] font-bold">11:00 AM – 10:00 PM</p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#ddd]">
          <p className="text-[8px] sm:text-[10px] text-[#888] italic">
            &quot;Good food, good mood&quot;
          </p>
        </div>

        <div className="mt-4 flex justify-center gap-3">
          {['🍝 Pasta', '🍕 Pizza', '🥗 Salads'].map((item) => (
            <div key={item} className="text-[7px] sm:text-[9px] bg-white border border-[#ddd] px-2 py-1 rounded-sm text-[#666]">
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Dated Footer */}
      <div className="bg-[#333] text-center py-2 px-4 mt-2">
        <p className="text-[7px] sm:text-[8px] text-[#999]">
          © 1998 Classic Restaurant. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default BeforeWebsite;
