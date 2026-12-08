import React, { useEffect, useState, useRef, useCallback } from 'react';
import { ArrowLeft, Sparkles, Compass, Terminal, Shield, FolderGit2 } from 'lucide-react';
import { LiquidGlassButton } from './LiquidGlassButton';

interface AboutPageProps {
  onBack: () => void;
  onOpenConnect?: () => void;
  onOpenSkills?: () => void;
  onOpenProjects?: () => void;
}

export function AboutPage({ onBack, onOpenConnect, onOpenSkills, onOpenProjects }: AboutPageProps) {
  const [stage, setStage] = useState<number>(0);
  const [isExiting, setIsExiting] = useState(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Crisp, fast staged reveal (all sections ready within ~200ms)
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setStage(1), 16),
      setTimeout(() => setStage(2), 45),
      setTimeout(() => setStage(3), 85),
      setTimeout(() => setStage(4), 120),
      setTimeout(() => setStage(5), 155),
      setTimeout(() => setStage(6), 190),
    ];

    return () => {
      timers.forEach(clearTimeout);
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  const handleBackWithAnimation = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
    }
    exitTimerRef.current = setTimeout(() => {
      onBack();
    }, 130);
  }, [isExiting, onBack]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleBackWithAnimation();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleBackWithAnimation]);

  return (
    <div
      id="about-page-root"
      className={`fixed inset-0 z-50 w-full h-full overflow-y-auto overflow-x-hidden bg-[#030712] text-white select-none transition-opacity duration-150 touch-pan-y ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* 1. Full-Page Cinematic Background Image */}
      <div
        id="about-bg-container"
        className="fixed inset-0 w-full h-full pointer-events-none -z-10 transition-[opacity,transform] duration-300 ease-out"
        style={{
          transform: stage >= 1 ? 'translate3d(0,0,0) scale(1)' : 'translate3d(0,0,0) scale(1.03)',
          opacity: stage >= 1 ? 1 : 0,
        }}
      >
        <img
          id="about-bg-image"
          src="/about_me_bg.jpg"
          alt="Atmospheric monolithic doorway with crescent moon and stairs"
          decoding="async"
          className="w-full h-full object-cover object-center md:object-[68%_center]"
          referrerPolicy="no-referrer"
        />

        <div
          id="about-bg-overlay-gradient"
          className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/55 to-[#020617]/40 md:bg-gradient-to-r md:from-[#020617]/90 md:via-[#020617]/65 md:to-transparent"
        />
        <div
          id="about-bg-vignette"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.75)_100%)]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf808_1px,transparent_1px),linear-gradient(to_bottom,#38bdf808_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-35" />
      </div>

      {/* 2. Top Bar */}
      <header
        id="about-top-bar"
        className={`fixed top-0 left-0 right-0 z-30 px-4 sm:px-8 py-3.5 sm:py-5 flex items-center justify-between transition-[opacity,transform] duration-200 ${
          stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
        }`}
      >
        <button
          id="about-back-btn"
          type="button"
          onClick={handleBackWithAnimation}
          className="liquid-glass-pill group/back flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium tracking-wide text-white cursor-pointer"
          title="Return to home page [ESC]"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400 group-hover/back:-translate-x-1 transition-transform duration-150" />
          <span className="font-mono text-xs uppercase tracking-widest text-slate-200 group-hover/back:text-white">
            Back to Nexus
          </span>
        </button>

        <div className="hidden sm:flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-black/50 border border-white/10 sm:backdrop-blur-md text-[11px] font-mono text-cyan-300/80">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <span className="tracking-widest">ARCHIVE // ENTRY_01</span>
        </div>
      </header>

      {/* 3. Main Narrative Content Container */}
      <main className="relative min-h-screen flex flex-col justify-center px-4 sm:px-10 md:px-14 lg:px-20 pt-20 sm:pt-24 pb-20 max-w-7xl mx-auto">
        <div className="w-full max-w-2xl lg:max-w-3xl">
          
          <div
            id="about-eyebrow"
            className={`flex items-center gap-2.5 mb-3 sm:mb-4 transition-[opacity,transform] duration-200 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <span className="text-[11px] sm:text-xs font-mono tracking-[0.25em] text-cyan-400 uppercase">
              BIOGRAPHY // DIGITAL SPACE
            </span>
          </div>

          <h1
            id="about-main-title"
            className={`text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white mb-5 sm:mb-8 transition-[opacity,transform] duration-200 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            ABOUT ME
          </h1>

          <div className="space-y-5 sm:space-y-6 text-slate-200 text-base sm:text-lg md:text-[19px] leading-relaxed font-light">
            
            <p
              id="about-para-1"
              className={`transition-[opacity,transform] duration-200 ease-out ${
                stage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              Hey, I'm <strong className="font-semibold text-white tracking-wide">Shihab</strong> — a student with a strong curiosity about artificial intelligence, technology, creativity, and the digital world.
            </p>

            <p
              id="about-para-2"
              className={`text-slate-300 transition-[opacity,transform] duration-200 ease-out ${
                stage >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              I enjoy exploring how things work, discovering new ideas, and experimenting with technology. Whether it's building a website, thinking about a new app, exploring AI tools, or trying out a creative idea, I enjoy learning through experimentation.
            </p>

            <p
              id="about-para-3"
              className={`text-slate-300 transition-[opacity,transform] duration-200 ease-out ${
                stage >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              I'm still at the beginning of my journey, and that's what makes it exciting. There's always something new to learn, build, improve, or imagine.
            </p>

            {/* Featured Quote */}
            <div
              id="about-featured-quote"
              className={`mt-8 sm:mt-10 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-cyan-500/25 bg-black/55 sm:bg-black/45 sm:backdrop-blur-lg shadow-[0_0_28px_rgba(56,189,248,0.1)] relative overflow-hidden transition-[opacity,transform] duration-200 ease-out group ${
                stage >= 6 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80" />
              
              <div className="flex items-start gap-3 sm:gap-4">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] font-mono tracking-widest text-cyan-300/80 uppercase mb-1">
                    PHILOSOPHY // CORE MOTTO
                  </span>
                  <blockquote className="text-lg sm:text-xl md:text-2xl font-normal text-white tracking-tight italic">
                    "Curious mind. Creative ideas. Always learning."
                  </blockquote>
                </div>
              </div>
            </div>

            {/* Bottom Action Options */}
            <div
              id="about-bottom-actions"
              className={`pt-6 sm:pt-8 flex flex-wrap items-center gap-3 transition-[opacity,transform] duration-200 ease-out ${
                stage >= 6 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <LiquidGlassButton
                id="about-return-btn"
                onClick={handleBackWithAnimation}
              >
                <ArrowLeft className="w-4 h-4 text-cyan-400" />
                <span>Return to Home</span>
              </LiquidGlassButton>

              {onOpenProjects && (
                <LiquidGlassButton
                  id="about-projects-btn"
                  onClick={onOpenProjects}
                >
                  <FolderGit2 className="w-4 h-4 text-cyan-300" />
                  <span>My Projects</span>
                </LiquidGlassButton>
              )}

              {onOpenSkills && (
                <LiquidGlassButton
                  id="about-skills-btn"
                  onClick={onOpenSkills}
                >
                  <Compass className="w-4 h-4 text-cyan-300" />
                  <span>My Skills & Interests</span>
                </LiquidGlassButton>
              )}

              {onOpenConnect && (
                <LiquidGlassButton
                  id="about-connect-btn"
                  onClick={onOpenConnect}
                >
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>Let's Connect</span>
                </LiquidGlassButton>
              )}
            </div>

          </div>

        </div>
      </main>

      {/* 4. Ambient Telemetry Status Bar at Bottom */}
      <footer
        id="about-footer-telemetry"
        className={`fixed bottom-0 left-0 right-0 z-20 px-4 sm:px-8 py-2.5 sm:py-3 bg-black/75 sm:bg-black/60 sm:backdrop-blur-md border-t border-white/5 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-neutral-400 transition-[opacity,transform] duration-200 ${
          stage >= 6 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        <div className="flex items-center gap-2 truncate">
          <Shield className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="truncate">SHIHAB // PORTFOLIO IMMERSIVE VIEW</span>
        </div>
        <div className="flex items-center gap-2 text-neutral-500 shrink-0 ml-2">
          <Terminal className="w-3 h-3 text-cyan-400" />
          <span className="hidden sm:inline">PRESS [ESC] TO GO BACK</span>
        </div>
      </footer>
    </div>
  );
}
