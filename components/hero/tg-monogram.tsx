'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export function TgMonogram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tilt physics using Framer Motion springs
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const lightX = useTransform(smoothX, [-0.5, 0.5], ['20%', '80%']);
  const lightY = useTransform(smoothY, [-0.5, 0.5], ['20%', '80%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[480px] aspect-square mx-auto flex items-center justify-center select-none"
      style={{ perspective: 1200 }}
    >
      {/* Deep Green & Electric Lime Ambient Underglow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#172600]/40 via-[#B6FF00]/10 to-transparent blur-[80px] pointer-events-none" />

      {/* 3D Tilting Monogram Platform */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          y: isHovered ? 0 : [0, -10, 0],
        }}
        transition={{
          y: {
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Subtle Backplate Surface with Border */}
        <div className="absolute w-[86%] h-[86%] rounded-3xl bg-[#111111]/70 backdrop-blur-md border border-[#242424] shadow-2xl flex flex-col justify-between p-6 pointer-events-none overflow-hidden">
          {/* Subtle Top Accent */}
          <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-[#929292]">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B6FF00] animate-pulse" />
              SYSTEM.ACTIVE
            </span>
            <span className="text-[#929292]/70">v2.0</span>
          </div>

          {/* Dynamic Light Sheen overlay based on mouse angle */}
          <motion.div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              background: `radial-gradient(circle at ${lightX} ${lightY}, rgba(182, 255, 0, 0.4) 0%, transparent 60%)`,
            }}
          />

          {/* Bottom Telemetry */}
          <div className="flex items-center justify-between text-[9px] font-mono tracking-widest text-[#929292]">
            <span>TITANIUM / BESPOKE</span>
            <span className="text-[#B6FF00]">AI READY</span>
          </div>
        </div>

        {/* Sculptural Metallic TG Emblem */}
        <div className="relative z-10 w-[72%] h-[72%] flex items-center justify-center filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)] drop-shadow-[0_0_25px_rgba(182,255,0,0.22)]">
          <Image
            src="/icon-512.png"
            alt="TechieGuys Sculptural TG Monogram"
            width={400}
            height={400}
            priority
            className="object-contain w-full h-full transition-transform duration-300 transform hover:scale-105"
          />
        </div>
      </motion.div>
    </div>
  );
}
