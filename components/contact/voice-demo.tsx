'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, PhoneCall, Mic, MicOff, AlertCircle, Play, Square, Loader2, Languages, MessageSquare, Clipboard, Check } from 'lucide-react';

interface TranscriptItem {
  sender: 'agent' | 'user';
  text: string;
  timestamp: string;
}

export function VoiceDemo() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [language, setLanguage] = useState('English');
  const [status, setStatus] = useState<'idle' | 'connecting' | 'active' | 'error'>('idle');
  const [isMuted, setIsMuted] = useState(false);
  const [transcript, setTranscript] = useState<TranscriptItem[]>([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const sessionRef = useRef<any>(null);
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll transcript to bottom only when new items are added
  useEffect(() => {
    if (transcript.length > 0) {
      transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [transcript]);

  const handleStartSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      setErrorMsg('Please enter your name.');
      setStatus('error');
      return;
    }

    setStatus('connecting');
    setErrorMsg('');
    setTranscript([]);

    try {
      // 1. Request microphone permission first
      await navigator.mediaDevices.getUserMedia({ audio: true });

      // 2. Call backend to get short-lived WebSocket URL
      const response = await fetch('/api/voice/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          language,
          requirement: 'Live browser voice demo',
        }),
      });

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || 'Failed to create voice session.');
      }

      const { wsUrl } = await response.json();

      // Dynamic import of @omnidim-ai/client since it's client-only
      const { WebSession } = await import('@omnidim-ai/client');

      // 3. Initialize WebSession
      const session = new WebSession();
      sessionRef.current = session;

      // 4. Bind event listeners
      session.on('status', (newStatus: any) => {
        console.log('Session status changed:', newStatus);
        const state = typeof newStatus === 'string' ? newStatus : (newStatus?.state || newStatus?.status);
        if (state === 'open' || state === 'active' || state === 'connected') {
          setStatus('active');
        } else if (state === 'closed' || state === 'ended' || state === 'inactive') {
          setStatus('idle');
          sessionRef.current = null;
        }
      });

      session.on('transcript', (data: any) => {
        const text = data.text || data.transcript || '';
        const sender = data.sender || (data.is_agent ? 'agent' : 'user') || 'agent';
        setTranscript((prev) => [
          ...prev,
          {
            sender: sender,
            text: text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          },
        ]);
      });

      session.on('error', (err: any) => {
        console.error('Session error:', err);
        setErrorMsg(err.message || 'An error occurred during the voice session.');
        setStatus('error');
      });

      // 5. Connect/Start stream
      await session.start(wsUrl);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Could not access microphone or connect to voice AI.');
      setStatus('error');
    }
  };

  const handleStopSession = () => {
    if (sessionRef.current) {
      sessionRef.current.stop();
      sessionRef.current = null;
    }
    setStatus('idle');
  };

  const handleToggleMute = () => {
    if (sessionRef.current) {
      if (isMuted) {
        sessionRef.current.unmute();
      } else {
        sessionRef.current.mute();
      }
      setIsMuted(!isMuted);
    }
  };

  const copyTranscript = () => {
    const text = transcript.map((t) => `${t.sender.toUpperCase()}: ${t.text}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-16 px-4">
      <div className="relative group/voice">
        {/* Ambient glow backgrounds */}
        <div className="absolute -inset-1 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 rounded-3xl blur-2xl opacity-75 group-hover/voice:opacity-100 transition duration-1000" />
        
        <div className="relative glass-panel border border-zinc-800 bg-black/40 backdrop-blur-2xl rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-zinc-900 pb-6 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Sparkles className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                  Live AI Conversation
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                Talk to VisionX Voice AI
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Experience real-time natural language voice calls directly in your browser.
              </p>
            </div>
            
            {/* Status indicator badge */}
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/60 border border-zinc-800 text-xs font-semibold">
              <span className={`w-2 h-2 rounded-full ${
                status === 'active' ? 'bg-emerald-500 animate-pulse' :
                status === 'connecting' ? 'bg-amber-500 animate-pulse' :
                status === 'error' ? 'bg-red-500' : 'bg-zinc-600'
              }`} />
              <span className="text-neutral-400 capitalize">{status === 'active' ? 'connected' : status}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Configuration Form Column */}
            <div className="lg:col-span-5 space-y-5">
              <AnimatePresence mode="wait">
                {status === 'idle' || status === 'error' || status === 'connecting' ? (
                  <motion.form
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleStartSession}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        disabled={status === 'connecting'}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        disabled={status === 'connecting'}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="flex text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5 items-center gap-1.5">
                        <Languages className="w-3.5 h-3.5 text-zinc-500" /> Preferred Language
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['English', 'Hindi', 'Telugu'].map((lang) => (
                          <button
                            key={lang}
                            type="button"
                            onClick={() => setLanguage(lang)}
                            disabled={status === 'connecting'}
                            className={`py-2 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                              language === lang
                                ? 'bg-blue-600/10 border-blue-500/50 text-blue-400 shadow-inner'
                                : 'bg-zinc-900/40 border-zinc-850 text-neutral-400 hover:border-zinc-700 hover:text-white'
                            }`}
                          >
                            {lang}
                          </button>
                        ))}
                      </div>
                    </div>

                    {status === 'error' && errorMsg && (
                      <div className="flex items-start gap-2 p-3.5 rounded-xl bg-red-500/5 border border-red-500/20 text-red-400 text-xs">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'connecting'}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-sm tracking-wide text-white bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all duration-300 shadow-lg shadow-blue-500/15"
                    >
                      {status === 'connecting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Initializing Voice Assistant...
                        </>
                      ) : (
                        <>
                          <PhoneCall className="w-4 h-4" />
                          Start Voice Demo
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  // Active Connection View (Controls)
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col items-center justify-center p-6 bg-zinc-950/40 border border-zinc-900 rounded-2xl space-y-6"
                  >
                    {/* Animated Pulsing Voice Rings */}
                    <div className="relative flex items-center justify-center w-24 h-24">
                      <motion.div
                        className="absolute inset-0 rounded-full bg-blue-500/10 border border-blue-500/20"
                        animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      />
                      <motion.div
                        className="absolute inset-2 rounded-full bg-purple-500/10 border border-purple-500/20"
                        animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                      />
                      <div className="relative z-10 w-16 h-16 rounded-full bg-linear-to-tr from-blue-600 to-purple-600 border border-white/10 flex items-center justify-center text-white shadow-xl shadow-blue-500/10">
                        <Mic className="w-6 h-6 animate-pulse" />
                      </div>
                    </div>

                    <div className="text-center">
                      <h4 className="font-bold text-white text-sm">VisionX AI Agent</h4>
                      <p className="text-xs text-neutral-500 mt-1 capitalize">Speaking in {language}</p>
                    </div>

                    {/* Mute and End controls */}
                    <div className="flex gap-4">
                      <button
                        onClick={handleToggleMute}
                        className={`p-3 rounded-full border transition-colors cursor-pointer ${
                          isMuted
                            ? 'bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20'
                            : 'bg-zinc-900 border-zinc-800 text-neutral-400 hover:text-white hover:bg-zinc-800'
                        }`}
                        title={isMuted ? 'Unmute microphone' : 'Mute microphone'}
                      >
                        {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                      </button>

                      <button
                        onClick={handleStopSession}
                        className="p-3 rounded-full bg-red-650 hover:bg-red-600 border border-red-500/10 text-white transition-colors cursor-pointer"
                        title="End call session"
                      >
                        <Square className="w-5 h-5 fill-white" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Live Streaming Transcript Column */}
            <div className="lg:col-span-7 flex flex-col h-85 bg-zinc-950/20 border border-zinc-900 rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between border-b border-zinc-900 bg-zinc-950/60 px-4 py-3 text-xs font-bold text-neutral-400 tracking-wider">
                <div className="flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-zinc-500" />
                  <span>LIVE TRANSCRIPT</span>
                </div>
                {transcript.length > 0 && (
                  <button
                    onClick={copyTranscript}
                    className="inline-flex items-center gap-1 text-[10px] text-zinc-500 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Clipboard className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Conversation transcript feed */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {transcript.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-zinc-600">
                    <MessageSquare className="w-10 h-10 stroke-1 mb-2" />
                    <p className="text-xs">
                      {status === 'connecting'
                        ? 'Connecting and preparing agent transcript...'
                        : status === 'active'
                        ? 'Audio link connected. Start speaking!'
                        : 'Your conversation transcript will stream here in real-time.'}
                    </p>
                  </div>
                ) : (
                  transcript.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex flex-col ${item.sender === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[9px] font-bold text-neutral-600 uppercase tracking-widest">
                          {item.sender === 'user' ? 'You' : 'VisionX AI'}
                        </span>
                        <span className="text-[8px] text-neutral-600">{item.timestamp}</span>
                      </div>
                      <div
                        className={`max-w-xs md:max-w-md px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                          item.sender === 'user'
                            ? 'bg-blue-600/10 border border-blue-500/20 text-neutral-200 rounded-tr-none'
                            : 'bg-zinc-900/60 border border-zinc-800 text-neutral-300 rounded-tl-none'
                        }`}
                      >
                        {item.text}
                      </div>
                    </motion.div>
                  ))
                )}
                <div ref={transcriptEndRef} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
