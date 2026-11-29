'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, ArrowUpRight, Bot, Clock, ShieldCheck, Zap } from 'lucide-react';
import { Card } from '@/components/ui/card';

const audioSources = {
  telugu: '/audio/techieguys-telugu-demo.mp3',
  hindi: '/audio/techieguys-hindi-demo.mp3',
  english: '/audio/techieguys-english-demo.mp3',
};

const languages = [
  { id: 'telugu', label: 'Telugu' },
  { id: 'hindi', label: 'Hindi' },
  { id: 'english', label: 'English' },
] as const;

export function VoiceDemo() {
  const [selectedLang, setSelectedLang] = useState<'telugu' | 'hindi' | 'english'>('telugu');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleSelectLanguage = (lang: 'telugu' | 'hindi' | 'english') => {
    if (lang === selectedLang) return;
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setCurrentTime(2);
    setDuration(0);
    setLoadError(false);
    setSelectedLang(lang);
  };

  // Initialize and bind audio events
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(audioSources[selectedLang]);
    audioRef.current = audio;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => {
      setDuration(audio.duration || 0);
      setLoadError(false);
      audio.currentTime = 2;
      setCurrentTime(2);
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => {
      setIsPlaying(false);
      audio.currentTime = 2;
      setCurrentTime(2);
    };
    const onError = () => {
      console.warn(`Failed to load audio for ${selectedLang}`);
      setLoadError(true);
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    audio.volume = isMuted ? 0 : volume;
    audio.load();

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, [selectedLang, isMuted, volume]);

  // Handle volume/mute updates
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (loadError) return;
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          setLoadError(true);
        });
      }
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current && duration > 2) {
      const newTime = 2 + (parseFloat(e.target.value) / 100) * (duration - 2);
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time) || !isFinite(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const displayCurrentTime = Math.max(0, currentTime - 2);
  const displayDuration = Math.max(0, duration - 2);
  const currentPercent = displayDuration > 0 ? (displayCurrentTime / displayDuration) * 100 : 0;

  return (
    <section id="ai-voice" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 scroll-mt-20">
      <style>{`
        @keyframes bounce-wave {
          0%, 100% { transform: scaleY(0.25); }
          50% { transform: scaleY(1); }
        }
        .animate-wave-bar {
          animation: bounce-wave 1.1s ease-in-out infinite;
          transform-origin: bottom;
        }
      `}</style>

      {/* Subtle Ambient Background Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#172600]/30 rounded-full blur-[200px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 relative z-10 border-b border-[#242424] pb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#B6FF00] uppercase mb-4">
            <span>03 / ARTIFICIAL INTELLIGENCE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#F5F5F5] leading-tight">
            Meet your{' '}
            <span className="text-[#B6FF00]">AI workforce.</span>
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#929292] max-w-md leading-relaxed">
          Natural voices. Real conversations. Intelligent automation. Listen to live voice simulations in Telugu, Hindi, and English.
        </p>
      </div>

      {/* Console Card */}
      <Card className="max-w-4xl mx-auto p-6 sm:p-12 rounded-3xl bg-[#111111] border border-[#242424] shadow-2xl relative z-10 overflow-hidden">
        {/* Language Selection Pills */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 bg-[#0a0a0a] border border-[#242424] rounded-2xl">
            {languages.map((lang) => {
              const active = selectedLang === lang.id;
              return (
                <button
                  key={lang.id}
                  onClick={() => handleSelectLanguage(lang.id)}
                  type="button"
                  aria-label={`Select ${lang.label} Voice Demo`}
                  className={`px-6 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    active
                      ? 'bg-[#B6FF00] text-[#050505] shadow-[0_0_15px_rgba(182,255,0,0.3)]'
                      : 'text-[#929292] hover:text-[#F5F5F5]'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Console Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Visual Waveform & Agent Display */}
          <div className="md:col-span-5 p-6 rounded-2xl bg-[#0a0a0a] border border-[#242424] flex flex-col items-center justify-center relative overflow-hidden">
            <div className={`w-16 h-16 rounded-2xl bg-[#161616] border border-[#242424] flex items-center justify-center mb-4 transition-all duration-500 ${
              isPlaying ? 'border-[#B6FF00]/50 shadow-[0_0_20px_rgba(182,255,0,0.2)]' : ''
            }`}>
              <Bot className={`w-8 h-8 ${isPlaying ? 'text-[#B6FF00]' : 'text-[#929292]'}`} />
            </div>

            <div className="text-center mb-5">
              <span className="text-xs font-mono font-bold tracking-wider text-[#F5F5F5] uppercase">
                TG TELEPHONY AGENT
              </span>
              <p className="text-[11px] font-mono text-[#B6FF00] mt-0.5 capitalize">
                {selectedLang} Live Simulation
              </p>
            </div>

            {/* Audio Waveform Bars */}
            <div className="h-10 flex items-end gap-1.5 w-full justify-center px-4">
              {[0.15, 0.45, 0.2, 0.65, 0.3, 0.55, 0.25, 0.5, 0.1, 0.6, 0.35, 0.7].map((delay, i) => (
                <div
                  key={i}
                  style={{
                    animationPlayState: isPlaying ? 'running' : 'paused',
                    animationDelay: `${delay}s`,
                    height: '32px',
                  }}
                  className={`w-1.5 rounded-full bg-[#B6FF00] origin-bottom transition-transform ${
                    isPlaying ? 'animate-wave-bar' : 'scale-y-[0.25]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Controls & Scrubber */}
          <div className="md:col-span-7 flex flex-col justify-center space-y-6">
            {/* Scrubber */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-[#929292]">
                <span>{formatTime(displayCurrentTime)}</span>
                <span className="text-[#B6FF00]">
                  {isPlaying ? 'STREAMING ACTIVE' : 'STANDBY'}
                </span>
                <span>{formatTime(displayDuration)}</span>
              </div>
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={currentPercent}
                  onChange={handleProgressChange}
                  aria-label="Audio scrubber"
                  className="w-full h-2 rounded-lg bg-[#242424] appearance-none cursor-pointer accent-[#B6FF00] focus:outline-none"
                  style={{
                    background: `linear-gradient(to right, #B6FF00 0%, #B6FF00 ${currentPercent}%, #242424 ${currentPercent}%, #242424 100%)`,
                  }}
                />
              </div>
            </div>

            {/* Play Button & Volume Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                onClick={togglePlay}
                type="button"
                disabled={loadError}
                aria-label={isPlaying ? 'Pause Demo' : 'Play Demo'}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center cursor-pointer transition-all duration-200 active:scale-95 shadow-lg ${
                  loadError
                    ? 'bg-[#161616] border border-[#242424] text-[#737373] cursor-not-allowed'
                    : isPlaying
                      ? 'bg-[#B6FF00] text-[#050505] shadow-[0_0_20px_rgba(182,255,0,0.35)] hover:bg-[#CCFF40]'
                      : 'bg-[#B6FF00] text-[#050505] shadow-[0_0_20px_rgba(182,255,0,0.25)] hover:bg-[#CCFF40]'
                }`}
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 fill-[#050505]" />
                ) : (
                  <Play className="w-6 h-6 fill-[#050505] translate-x-0.5" />
                )}
              </button>

              <div className="flex items-center gap-3 bg-[#0a0a0a] border border-[#242424] rounded-xl px-4 py-3">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  type="button"
                  aria-label={isMuted ? 'Unmute Volume' : 'Mute Volume'}
                  className="text-[#929292] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-red-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#B6FF00]" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => {
                    setVolume(parseFloat(e.target.value));
                    setIsMuted(false);
                  }}
                  aria-label="Volume slider"
                  className="w-24 h-1.5 rounded-lg bg-[#242424] appearance-none cursor-pointer accent-[#B6FF00] focus:outline-none"
                  style={{
                    background: `linear-gradient(to right, #B6FF00 0%, #B6FF00 ${isMuted ? 0 : volume * 100}%, #242424 ${isMuted ? 0 : volume * 100}%, #242424 100%)`,
                  }}
                />
              </div>
            </div>

            <AnimatePresence>
              {loadError && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono"
                >
                  Voice demonstration audio is currently buffering or unavailable.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Feature Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-[#1e1e1e] pt-8 mt-10">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] shrink-0">
              <Bot className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-mono text-[#F5F5F5]">Natural Inflection</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] shrink-0">
              <Clock className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-mono text-[#F5F5F5]">24/7 Availability</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-mono text-[#F5F5F5]">Telugu • Hindi • English</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#161616] border border-[#242424] flex items-center justify-center text-[#B6FF00] shrink-0">
              <Zap className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-mono text-[#F5F5F5]">Live Lead Qualify</span>
          </div>
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-10">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#B6FF00] hover:bg-[#CCFF40] text-[#050505] font-extrabold text-xs font-mono tracking-wider uppercase transition-all duration-200 shadow-lg shadow-[#B6FF00]/15 hover:scale-[1.02] cursor-pointer"
          >
            <span>Integrate Voice AI for Your Business</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </Card>
    </section>
  );
}

export default VoiceDemo;
