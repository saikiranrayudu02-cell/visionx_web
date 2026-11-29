'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Play, Pause, Volume2, VolumeX, ArrowRight, Bot, Clock, ShieldCheck, Zap } from 'lucide-react';

const audioSources = {
  telugu: '/audio/techieguys-telugu-demo.mp3',
  hindi: '/audio/techieguys-hindi-demo.mp3',
  english: '/audio/techieguys-english-demo.mp3',
};

const languages = [
  { id: 'telugu', label: 'Telugu' },
  { id: 'hindi', label: 'Hindi' },
  { id: 'english', label: 'English' }
] as const;

export function VoiceDemo() {
  const [selectedLang, setSelectedLang] = useState<'telugu' | 'hindi' | 'english'>('telugu');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize and bind audio events
  useEffect(() => {
    // Reset state for new audio track
    setIsPlaying(false);
    setCurrentTime(2);
    setDuration(0);
    setLoadError(false);

    // Stop any existing instance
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

    // Apply current volume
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
  }, [selectedLang]);

  // Handle volume/mute updates
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Toggle play/pause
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

  // Seek progress
  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current && duration > 2) {
      const newTime = 2 + (parseFloat(e.target.value) / 100) * (duration - 2);
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  // Handle Language selection
  const selectLanguage = (lang: 'telugu' | 'hindi' | 'english') => {
    setSelectedLang(lang);
  };

  // Helper to format time MM:SS
  const formatTime = (time: number) => {
    if (isNaN(time) || !isFinite(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  // Shift visual representation by 2 seconds
  const displayCurrentTime = Math.max(0, currentTime - 2);
  const displayDuration = Math.max(0, duration - 2);
  const currentPercent = displayDuration > 0 ? (displayCurrentTime / displayDuration) * 100 : 0;

  return (
    <section id="voice-demo" className="w-full max-w-4xl mx-auto my-16 px-4 scroll-mt-20">
      {/* Wave animation injected helper styles */}
      <style>{`
        @keyframes bounce-wave {
          0%, 100% { transform: scaleY(0.25); }
          50% { transform: scaleY(1); }
        }
        .animate-wave-bar {
          animation: bounce-wave 1.2s ease-in-out infinite;
          transform-origin: bottom;
        }
      `}</style>

      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/30 border border-blue-500/20 text-[10px] font-bold text-blue-400 tracking-wider uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          AI AUDIO PREVIEW
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Experience Techie Guys AI Voice
        </h2>
        <p className="text-sm text-neutral-400 mt-2 max-w-lg mx-auto">
          Listen to how our AI Voice Agent naturally communicates with customers.
        </p>
      </div>

      <div className="relative group/voice">
        {/* Neon Glow Container */}
        <div className="absolute -inset-1.5 bg-linear-to-r from-blue-500/15 via-purple-500/10 to-blue-500/15 rounded-3xl blur-2xl opacity-75 group-hover/voice:opacity-100 transition duration-1000" />

        <div className="relative glass-panel border border-zinc-800/80 bg-black/40 backdrop-blur-3xl rounded-3xl p-6 sm:p-10 shadow-2xl">
          
          {/* Language Selector Pill Bar */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex p-1 bg-zinc-900/80 border border-zinc-850 rounded-xl">
              {languages.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => selectLanguage(lang.id)}
                  type="button"
                  aria-label={`Select ${lang.label} Voice Demo`}
                  className={`px-6 py-2 rounded-lg text-xs font-bold transition-all duration-350 cursor-pointer ${
                    selectedLang === lang.id
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Visual Equalizer and Icon */}
            <div className="md:col-span-5 flex flex-col items-center justify-center p-6 bg-zinc-950/30 border border-zinc-900 rounded-2xl relative overflow-hidden">
              {/* Outer pulsing glow */}
              <div className={`absolute w-36 h-36 rounded-full bg-blue-500/5 blur-xl transition-all duration-1000 ${
                isPlaying ? 'scale-150 opacity-100' : 'scale-100 opacity-50'
              }`} />

              <div className={`w-20 h-20 rounded-full bg-linear-to-tr from-blue-600/20 to-purple-600/20 border border-blue-500/30 flex items-center justify-center mb-6 relative z-10 ${
                isPlaying ? 'animate-pulse' : ''
              }`}>
                <Bot className="w-10 h-10 text-blue-400" />
              </div>

              <div className="text-center z-10 mb-6">
                <h3 className="text-base font-bold text-white tracking-wide">Techie Guys AI Agent</h3>
                <p className="text-xs text-blue-400 font-semibold capitalize mt-0.5">{selectedLang} Voice Demo</p>
              </div>

              {/* Dynamic Sound Equalizer Wave */}
              <div className="h-10 flex items-end gap-1.5 z-10 w-full justify-center px-4">
                {[0.1, 0.4, 0.2, 0.6, 0.3, 0.5, 0.2, 0.4].map((delay, i) => (
                  <div
                    key={i}
                    style={{
                      animationPlayState: isPlaying ? 'running' : 'paused',
                      animationDelay: `${delay}s`,
                      height: '32px'
                    }}
                    className={`w-1.5 rounded-full bg-linear-to-t from-blue-500 to-purple-500 origin-bottom ${
                      isPlaying ? 'animate-wave-bar' : 'scale-y-[0.25]'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Column: Audio Scrubber & Controls */}
            <div className="md:col-span-7 flex flex-col justify-center space-y-6">
              
              {/* Playback Progress Scrubber */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-500 font-mono">
                  <span>{formatTime(displayCurrentTime)}</span>
                  <span>{formatTime(displayDuration)}</span>
                </div>
                <div className="relative group/slider">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={currentPercent}
                    onChange={handleProgressChange}
                    aria-label="Audio scrubber"
                    className="w-full h-1.5 rounded-lg bg-zinc-800 appearance-none cursor-pointer accent-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    style={{
                      background: `linear-gradient(to right, #2563eb 0%, #2563eb ${currentPercent}%, #27272a ${currentPercent}%, #27272a 100%)`
                    }}
                  />
                </div>
              </div>

              {/* Action Control Panel */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-5 pt-2">
                
                {/* Play Button */}
                <button
                  onClick={togglePlay}
                  type="button"
                  disabled={loadError}
                  aria-label={isPlaying ? "Pause Demo" : "Play Demo"}
                  className={`w-14 h-14 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 border shadow-lg ${
                    loadError 
                      ? 'bg-zinc-900 border-zinc-850 text-neutral-600 cursor-not-allowed'
                      : isPlaying 
                        ? 'bg-purple-600 border-purple-500 text-white hover:bg-purple-500 hover:shadow-purple-600/20 hover:-translate-y-0.5'
                        : 'bg-blue-600 border-blue-500 text-white hover:bg-blue-500 hover:shadow-blue-600/20 hover:-translate-y-0.5'
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-white" />
                  ) : (
                    <Play className="w-6 h-6 fill-white translate-x-0.5" />
                  )}
                </button>

                {/* Volume slider & mute control */}
                <div className="flex items-center gap-3 w-full sm:w-auto bg-zinc-950/20 border border-zinc-900/60 rounded-xl px-4 py-2.5">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    type="button"
                    aria-label={isMuted ? "Unmute Volume" : "Mute Volume"}
                    className="text-neutral-400 hover:text-neutral-200 transition-colors cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4 text-red-400" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-blue-400" />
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
                    className="w-24 h-1 rounded-lg bg-zinc-800 appearance-none cursor-pointer accent-blue-500 focus:outline-none"
                    style={{
                      background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${isMuted ? 0 : volume * 100}%, #27272a ${isMuted ? 0 : volume * 100}%, #27272a 100%)`
                    }}
                  />
                </div>

              </div>

              {/* Missing Audio File Fallback Notice */}
              <AnimatePresence>
                {loadError && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-2 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium"
                  >
                    <span>Voice demo is currently unavailable. The audio file is loading or could not be found.</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Trust/Value bullet grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-zinc-900 pt-8 mt-8 text-center sm:text-left">
            <div className="flex flex-col items-center sm:items-start gap-1">
              <span className="p-1 rounded-lg bg-zinc-950 text-blue-500 border border-zinc-850 shrink-0">
                <Bot className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-bold text-white mt-1">Natural Conversations</span>
            </div>
            
            <div className="flex flex-col items-center sm:items-start gap-1">
              <span className="p-1 rounded-lg bg-zinc-950 text-purple-500 border border-zinc-850 shrink-0">
                <Clock className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-bold text-white mt-1">24/7 Availability</span>
            </div>

            <div className="flex flex-col items-center sm:items-start gap-1">
              <span className="p-1 rounded-lg bg-zinc-950 text-emerald-500 border border-zinc-850 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-bold text-white mt-1">Telugu • Hindi • English</span>
            </div>

            <div className="flex flex-col items-center sm:items-start gap-1">
              <span className="p-1 rounded-lg bg-zinc-950 text-amber-500 border border-zinc-850 shrink-0">
                <Zap className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-bold text-white mt-1">AI Lead Qualification</span>
            </div>
          </div>

          {/* CTA Button Block */}
          <div className="flex justify-center mt-10">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-sm tracking-wide transition-all duration-200 shadow-lg shadow-blue-600/10 hover:shadow-blue-500/20 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Talk to Techie Guys</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
