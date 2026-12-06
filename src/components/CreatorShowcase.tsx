import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface CreatorShowcaseProps {
  visitorName?: string;
  onNext: () => void;
}

export function CreatorShowcase({ visitorName, onNext }: CreatorShowcaseProps) {
  const [isExiting, setIsExiting] = useState(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  const handleProceed = () => {
    if (isExiting) return;
    setIsExiting(true);
    exitTimerRef.current = setTimeout(() => {
      onNext();
    }, 500);
  };

  useEffect(() => {
    let keyboardReady = false;
    const readyTimer = setTimeout(() => {
      keyboardReady = true;
    }, 350);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!keyboardReady) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        handleProceed();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(readyTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isExiting]);

  return (
    <motion.section
      id="creator-showcase-page"
      aria-label="Creator Identity Showcase"
      initial={{ opacity: 0 }}
      animate={
        isExiting
          ? { opacity: 0, scale: 1.02, filter: 'blur(6px)' }
          : { opacity: 1, scale: 1, filter: 'blur(0px)' }
      }
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-0 z-50 w-full h-full min-h-[100dvh] overflow-y-auto overflow-x-hidden bg-[#000000] text-white flex flex-col justify-center items-center select-none ${
        isExiting ? 'pointer-events-none' : ''
      }`}
    >
      {/* Ambient Cyber Lighting Gradients */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-cyan-500/12 blur-[130px]" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/4 translate-y-1/4 w-[580px] h-[580px] rounded-full bg-blue-600/12 blur-[150px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_65%_65%_at_50%_50%,black,transparent)] opacity-40" />
      </div>

      {/* Main Responsive Container: Vertical Stack on Mobile, Asymmetric 2-Column Grid on Desktop */}
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 my-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 sm:gap-10 lg:gap-14">
        {/* PORTRAIT COLUMN (Pixel-Faithful Original Photo inside Sleek Dark Glass Frame) */}
        <motion.div
          id="creator-showcase-portrait-wrap"
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex items-center justify-center relative"
        >
          {/* Ambient Cyan/Blue Outer Halo behind frame */}
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-3xl bg-gradient-to-tr from-cyan-500/25 via-sky-400/15 to-blue-600/25 blur-2xl pointer-events-none -z-10"
          />

          {/* Sleek Dark Glassmorphic Frame with Cyan/Blue Outer Border Glow */}
          <div className="relative p-2.5 sm:p-3.5 rounded-3xl bg-slate-950/75 backdrop-blur-xl border border-cyan-400/35 shadow-[0_0_45px_rgba(6,182,212,0.22),0_0_90px_rgba(37,99,235,0.14)] inline-flex items-center justify-center max-w-full">
            <img
              id="creator-showcase-portrait"
              src="/shihab-portrait.png"
              alt="MD Shihab portrait"
              className="block w-auto max-w-full h-auto max-h-[48vh] sm:max-h-[58vh] lg:max-h-[65vh] object-contain rounded-2xl"
              decoding="async"
              fetchPriority="high"
            />
          </div>
        </motion.div>

        {/* IDENTITY TYPOGRAPHY & CTA COLUMN */}
        <div
          id="creator-showcase-content"
          className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          {/* 1. Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-mono tracking-[0.25em] text-cyan-400 uppercase mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <span>// CREATOR IDENTITY</span>
          </motion.div>

          {/* 2. Primary Headline */}
          <motion.h1
            id="creator-showcase-headline"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.12] text-white mb-5"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <span className="block text-slate-200/95 font-medium text-xl sm:text-2xl lg:text-3xl mb-1.5 tracking-normal">
              Developed by
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400 drop-shadow-[0_0_28px_rgba(34,211,238,0.45)]">
              MD SHIHAB
            </span>
          </motion.h1>

          {/* 3. Secondary Identity Tags */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-5"
          >
            <span className="px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono tracking-[0.2em] uppercase text-cyan-200 bg-cyan-500/10 border border-cyan-400/35 shadow-[0_0_16px_rgba(6,182,212,0.16)] backdrop-blur-md">
              SHIHAB PR
            </span>
            <span className="px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono tracking-[0.2em] uppercase text-sky-200 bg-blue-500/10 border border-blue-400/35 shadow-[0_0_16px_rgba(59,130,246,0.16)] backdrop-blur-md">
              ANONYMOUS
            </span>
          </motion.div>

          {/* 4. Concise Personal Statement */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
            className="text-slate-300/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl mb-8"
          >
            Crafting futuristic, interactive digital experiences.
            {visitorName ? (
              <span className="block mt-2 text-xs sm:text-sm font-mono text-cyan-300/80 tracking-wide">
                Welcome in, {visitorName}. Ready to enter the Nexus.
              </span>
            ) : null}
          </motion.p>

          {/* 5. Liquid-Glass "Next →" CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="w-full sm:w-auto flex justify-center lg:justify-start"
          >
            <motion.button
              id="creator-showcase-next-btn"
              type="button"
              onClick={handleProceed}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              className="relative group rounded-full p-[1px] min-h-[48px] min-w-[180px] sm:min-w-[200px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              {/* Subtle Holographic Border Shimmer */}
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/70 via-sky-300/80 to-blue-500/70 opacity-70 group-hover:opacity-100 blur-[2px] transition-opacity duration-300"
              />
              <span className="liquid-glass-pill relative w-full min-h-[48px] px-8 py-3.5 rounded-full flex items-center justify-center gap-3 text-sm sm:text-base font-semibold tracking-wide text-white">
                <span
                  aria-hidden="true"
                  className="liquid-glass-idle-sheen absolute inset-0 rounded-full pointer-events-none"
                />
                <span className="relative z-10 text-cyan-50 group-hover:text-white transition-colors">
                  Next
                </span>
                <ArrowRight className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 group-hover:translate-x-1 transition-transform duration-200" />
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
