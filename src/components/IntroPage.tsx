import React, { useState, useEffect, useRef } from 'react';
import { User, ArrowRight, Shield } from 'lucide-react';

export interface VisitorRecord {
  id: string;
  name: string;
  initial: string;
  timestamp?: number;
}

interface IntroPageProps {
  onEnter: (visitorName: string) => void;
}

export function IntroPage({ onEnter }: IntroPageProps) {
  const [name, setName] = useState(() => {
    try {
      const saved = localStorage.getItem('shihab_visitor_name');
      if (saved && typeof saved === 'string') {
        return saved.replace(/[^a-zA-Z\s]/g, '');
      }
    } catch {
      // ignore
    }
    return '';
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [loadedImage, setLoadedImage] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  // Focus input promptly on mount (with cursor at end if pre-filled)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
        const len = inputRef.current.value.length;
        if (len > 0) {
          inputRef.current.setSelectionRange(len, len);
        }
      }
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  // Filter name input to English letters and spaces only
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const filtered = val.replace(/[^a-zA-Z\s]/g, '');

    if (val !== filtered) {
      setErrorMsg('English letters & spaces only');
      setTimeout(() => setErrorMsg(''), 2200);
    } else {
      setErrorMsg('');
    }

    setName(filtered);
  };

  // Subtle futuristic sound chime via Web Audio API
  const playCyberChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch {
      // Audio context might be restricted before user gesture
    }
  };

  // Handle submission & immediate transition to CreatorShowcase
  const handleEnter = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isSubmitting || isExiting) return;

    const trimmed = name.trim();
    if (!trimmed) {
      setErrorMsg('Please enter your name to continue');
      inputRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    playCyberChime();

    const formattedName = trimmed.toUpperCase();

    try {
      localStorage.setItem('visitorName', formattedName);
      localStorage.setItem('shihab_visitor_name', formattedName);
      localStorage.setItem('shihab_intro_seen', 'true');
    } catch {
      // ignore
    }

    // Post to shared backend API asynchronously without blocking UI transition
    fetch('/api/visitors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: formattedName }),
    }).catch((err) => console.warn('Visitor sync note:', err));

    // Snappy GPU-composited exit transition
    setIsExiting(true);
    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
    }
    exitTimerRef.current = setTimeout(() => {
      onEnter(formattedName);
    }, 150);
  };

  return (
    <div
      id="intro-page-container"
      className={`fixed inset-0 z-50 w-full h-full min-h-[100dvh] overflow-y-auto overflow-x-hidden bg-[#000000] text-white flex flex-col justify-center items-center transition-[opacity,transform] duration-150 select-none touch-pan-y ${
        isExiting ? 'opacity-0 scale-[1.015] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Pre-faded Radial Ambient Lighting (zero CSS blur cost on mobile GPUs) */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 65%)',
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 translate-x-1/4 translate-y-1/4 w-[620px] h-[620px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 65%)',
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)] opacity-40" />
      </div>

      {/* Main Responsive Split Grid */}
      <div className="w-full max-w-6xl mx-auto px-6 py-10 md:py-16 my-auto flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14">
        
        {/* LEFT COLUMN: Uploaded Cyber Portrait with Ambient Holographic Glow */}
        <div
          id="intro-portrait-column"
          className="w-full lg:w-1/2 flex items-center justify-center relative group"
        >
          {/* Subtle Pre-Faded Ambient Halo behind portrait */}
          <div
            className="absolute w-80 sm:w-[440px] h-80 sm:h-[440px] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(6,182,212,0.18) 0%, transparent 68%)',
            }}
          />

          {/* Portrait Image Container with Edge Blending Masks */}
          <div className="relative w-full max-w-[340px] sm:max-w-[420px] aspect-[9/14] sm:aspect-[9/13] rounded-3xl overflow-hidden border border-cyan-500/20 shadow-[0_0_40px_rgba(6,182,212,0.15)] bg-black/70">
            
            <img
              src="/intro_portrait.jpg"
              alt="Cyber hooded silhouette with glowing binary padlock"
              decoding="async"
              fetchPriority="high"
              className={`w-full h-full object-cover object-center transition-opacity duration-300 ${
                loadedImage ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setLoadedImage(true)}
              referrerPolicy="no-referrer"
            />

            {/* Seamless Vignette & Radial Edge Fade */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.85)_95%)] pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50 pointer-events-none" />

            {/* Futuristic Telemetry Details on Image Corners */}
            <div className="absolute top-4 left-4 flex items-center gap-2 text-[10px] font-mono tracking-wider text-cyan-400/80 bg-black/70 px-2.5 py-1 rounded-full border border-cyan-500/30 sm:backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>CORE // ONLINE</span>
            </div>

            <div className="absolute bottom-4 right-4 text-[10px] font-mono tracking-widest text-slate-400/80 bg-black/70 px-2.5 py-1 rounded-full border border-slate-700/50 sm:backdrop-blur-md">
              SHIHAB.NEXUS
            </div>

            <div className="absolute bottom-4 left-4 text-[9px] font-mono text-cyan-400/40 select-none">
              01000001 01001001
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Welcome Form & Message */}
        <div
          id="intro-content-column"
          className="w-full lg:w-1/2 flex flex-col justify-center max-w-lg"
        >
          {/* 1. Header Eyebrow */}
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-cyan-400 uppercase mb-3">
            <span className="text-cyan-500 font-bold">//</span>
            <span>WELCOME TO MY WORLD</span>
          </div>

          {/* 2. Main Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
            What should I{' '}
            <span
              className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400"
              style={{ textShadow: '0 0 20px rgba(6,182,212,0.35)' }}
            >
              call you?
            </span>
          </h1>

          {/* 3. Subtitle */}
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
            Your name helps me make this space feel more personal. Just type your name and continue.
          </p>

          {/* 4. Single Name Input Form */}
          <form onSubmit={handleEnter} className="space-y-4">
            <div className="relative group">
              <div className="flex items-center w-full bg-slate-900/75 hover:bg-slate-900/85 border border-slate-800 focus-within:border-cyan-400/80 focus-within:shadow-[0_0_20px_rgba(6,182,212,0.25)] rounded-2xl px-4 py-3.5 transition-colors duration-150 sm:backdrop-blur-md">
                <User className="w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors duration-150 mr-3 shrink-0" />
                <input
                  ref={inputRef}
                  id="visitor-name-input"
                  type="text"
                  value={name}
                  onChange={handleNameChange}
                  maxLength={32}
                  placeholder="Enter your name..."
                  autoComplete="off"
                  spellCheck="false"
                  className="w-full bg-transparent text-white placeholder-slate-500 text-base sm:text-lg focus:outline-none tracking-wide"
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-mono text-cyan-400 mt-2 px-1 flex items-center gap-1.5">
                  <span className="inline-block w-1 h-1 rounded-full bg-cyan-400 animate-ping" />
                  {errorMsg}
                </p>
              )}
            </div>

            {/* Stylish "ENTER" Button */}
            <button
              id="intro-enter-button"
              type="submit"
              disabled={isSubmitting}
              className="w-full relative group overflow-hidden rounded-2xl p-[1px] focus:outline-none transition-transform duration-100 active:scale-[0.98]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-600 rounded-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-150" />
              
              <div className="relative w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#031525] via-[#02182b] to-[#011425] border border-cyan-400/60 text-white font-medium flex items-center justify-center gap-2 group-hover:bg-cyan-950/40 transition-colors duration-150 shadow-[0_0_22px_rgba(6,182,212,0.28)]">
                <span className="tracking-wide text-base font-semibold text-cyan-100 group-hover:text-white flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform duration-150" />
                  Enter
                </span>
                {isSubmitting && (
                  <span className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin ml-2" />
                )}
              </div>
            </button>
          </form>

          {/* 5. WELCOME MESSAGE SECTION */}
          <div id="intro-welcome-section" className="mt-10 pt-6 border-t border-slate-800/80">
            <div className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-slate-900/65 sm:backdrop-blur-md px-5 py-4 text-center shadow-[0_0_20px_rgba(6,182,212,0.12)]">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-sky-400/10 to-blue-500/5" />
              <p
                className="relative text-sm sm:text-base font-medium tracking-wide text-cyan-100"
                style={{ textShadow: '0 0 12px rgba(34,211,238,0.28)' }}
              >
                Welcome to our website 🤗
              </p>
            </div>
          </div>

          {/* Privacy & Security Micro-Note */}
          <div className="mt-6 flex items-center gap-2 text-[11px] font-mono text-slate-500">
            <Shield className="w-3.5 h-3.5 text-cyan-500/60" />
            <span>No passwords or sensitive personal data collected.</span>
          </div>

        </div>

      </div>
    </div>
  );
}
