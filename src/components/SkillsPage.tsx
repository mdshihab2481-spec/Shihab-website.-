import React, { useEffect, useState, useRef } from 'react';
import {
  ArrowLeft,
  Bot,
  Sparkles,
  Layout,
  Smartphone,
  Palette,
  Compass,
  Terminal,
  Shield,
  Layers,
  Cpu,
} from 'lucide-react';
import { LiquidGlassButton } from './LiquidGlassButton';

interface SkillsPageProps {
  onBack: () => void;
  onOpenConnect?: () => void;
  onOpenAbout?: () => void;
  onOpenProjects?: () => void;
}

interface SkillItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
  tag: string;
  glowColor: string;
}

const SKILL_ITEMS: SkillItem[] = [
  {
    id: 'ai',
    number: '01',
    title: 'Artificial Intelligence',
    description: 'Exploring AI tools and new possibilities.',
    icon: Bot,
    tag: 'INTELLIGENCE',
    glowColor: 'rgba(56, 189, 248, 0.25)',
  },
  {
    id: 'creative-tech',
    number: '02',
    title: 'Creative Technology',
    description: 'Exploring creativity, ideas, and technology.',
    icon: Sparkles,
    tag: 'INNOVATION',
    glowColor: 'rgba(168, 85, 247, 0.25)',
  },
  {
    id: 'web-design',
    number: '03',
    title: 'Web Design',
    description: 'Learning how modern and interactive websites are created.',
    icon: Layout,
    tag: 'INTERFACE',
    glowColor: 'rgba(56, 189, 248, 0.25)',
  },
  {
    id: 'app-dev',
    number: '04',
    title: 'App Ideas & Development',
    description: 'Exploring application ideas and digital experiences.',
    icon: Smartphone,
    tag: 'ECOSYSTEMS',
    glowColor: 'rgba(14, 165, 233, 0.25)',
  },
  {
    id: 'digital-creativity',
    number: '05',
    title: 'Digital Creativity',
    description: 'Experimenting with creative design and digital ideas.',
    icon: Palette,
    tag: 'AESTHETICS',
    glowColor: 'rgba(236, 72, 153, 0.22)',
  },
  {
    id: 'tech-research',
    number: '06',
    title: 'Technology Research',
    description: 'Exploring new tools, platforms, and technologies.',
    icon: Compass,
    tag: 'EXPLORATION',
    glowColor: 'rgba(34, 211, 238, 0.25)',
  },
];

export function SkillsPage({ onBack, onOpenConnect, onOpenAbout, onOpenProjects }: SkillsPageProps) {
  // Staged entrance animation tracker
  const [stage, setStage] = useState<number>(0);
  const [isExiting, setIsExiting] = useState(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Cinematic entrance sequencing:
    // Background first, then Header & Intro, then each skill card one-by-one, then footer actions
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setStage(1), 80),   // Stage 1: Background & Back button
      setTimeout(() => setStage(2), 400),  // Stage 2: Title & Introduction
      setTimeout(() => setStage(3), 750),  // Stage 3: Skill 1
      setTimeout(() => setStage(4), 950),  // Stage 4: Skill 2
      setTimeout(() => setStage(5), 1150), // Stage 5: Skill 3
      setTimeout(() => setStage(6), 1350), // Stage 6: Skill 4
      setTimeout(() => setStage(7), 1550), // Stage 7: Skill 5
      setTimeout(() => setStage(8), 1750), // Stage 8: Skill 6
      setTimeout(() => setStage(9), 2000), // Stage 9: Bottom Actions & Status bar
    ];

    return () => {
      timers.forEach(clearTimeout);
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  // Keyboard shortcut to smoothly return home
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleBackWithAnimation();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleBackWithAnimation = () => {
    setIsExiting(true);
    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
    }
    exitTimerRef.current = setTimeout(() => {
      onBack();
    }, 400);
  };

  return (
    <div
      id="skills-page-root"
      className={`fixed inset-0 z-50 w-full h-full overflow-y-auto overflow-x-hidden bg-[#030712] text-white select-none transition-opacity duration-500 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* 1. Full-Page Cinematic Background Image */}
      <div
        id="skills-bg-container"
        className="fixed inset-0 w-full h-full pointer-events-none transition-transform duration-1000 ease-out -z-10"
        style={{
          transform: stage >= 1 ? 'scale(1)' : 'scale(1.06)',
          opacity: stage >= 1 ? 1 : 0,
          transition: 'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 1.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <img
          id="skills-bg-image"
          src="/skills_bg.jpg"
          alt="Glowing cybernetic portal staircase in the clouds"
          className="w-full h-full object-cover object-center md:object-[50%_center]"
          referrerPolicy="no-referrer"
        />

        {/* Sophisticated Dark Atmosphere Overlays for Contrast and Depth */}
        <div
          id="skills-bg-gradient"
          className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/75 to-[#020617]/55 md:bg-gradient-to-b md:from-[#020617]/85 md:via-[#020617]/60 md:to-[#020617]/90"
        />
        <div
          id="skills-bg-vignette"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(2,6,23,0.85)_100%)]"
        />

        {/* Ambient Subtle Cyber Grid Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf807_1px,transparent_1px),linear-gradient(to_bottom,#38bdf807_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] opacity-40 pointer-events-none" />
      </div>

      {/* 2. Top Navigation Bar: Back Button & System Telemetry */}
      <header
        id="skills-top-bar"
        className={`fixed top-0 left-0 right-0 z-30 px-4 sm:px-8 py-3.5 sm:py-5 flex items-center justify-between transition-all duration-700 ${
          stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <button
          id="skills-back-btn"
          type="button"
          onClick={handleBackWithAnimation}
          className="liquid-glass-pill group/back flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium tracking-wide text-white transition-all cursor-pointer"
          title="Return to home page [ESC]"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400 group-hover/back:-translate-x-1 transition-transform duration-200" />
          <span className="font-mono text-xs uppercase tracking-widest text-slate-200 group-hover/back:text-white">
            Back to Nexus
          </span>
        </button>

        {/* Identity Indicator Pill */}
        <div className="hidden sm:flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-black/45 border border-cyan-500/20 backdrop-blur-md text-[11px] font-mono text-cyan-300/85 shadow-[0_0_15px_rgba(56,189,248,0.12)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <span className="tracking-widest">CAPABILITIES // MATRIX_02</span>
        </div>
      </header>

      {/* 3. Main Content Container */}
      <main className="relative min-h-screen flex flex-col justify-start px-4 sm:px-10 md:px-14 lg:px-20 pt-20 sm:pt-28 pb-20 max-w-7xl mx-auto">
        {/* Title & Introduction Section */}
        <div className="w-full max-w-3xl mb-8 sm:mb-12">
          {/* Section Eyebrow Tag */}
          <div
            id="skills-eyebrow"
            className={`flex items-center gap-2.5 mb-3 sm:mb-4 transition-all duration-700 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <span className="text-[11px] sm:text-xs font-mono tracking-[0.25em] text-cyan-400 uppercase">
              DOMAINS // EXPLORATION & INTERESTS
            </span>
          </div>

          {/* Title: MY SKILLS & INTERESTS */}
          <h1
            id="skills-main-title"
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-4 sm:mb-6 transition-all duration-700 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            MY SKILLS & INTERESTS
          </h1>

          {/* Introduction Paragraph */}
          <p
            id="skills-intro"
            className={`text-slate-200 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl transition-all duration-700 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            "I'm a student who is constantly learning and exploring the world of technology. My interests focus on artificial intelligence, creative digital design, websites, applications, and discovering how new technologies work."
          </p>
        </div>

        {/* 4. Skills Interactive Grid - Each Revealed With Dedicated Staged Animations */}
        <div
          id="skills-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 w-full mb-10"
        >
          {SKILL_ITEMS.map((item, index) => {
            const Icon = item.icon;
            const itemStage = 3 + index;
            const isRevealed = stage >= itemStage;

            return (
              <div
                key={item.id}
                id={`skill-card-${item.id}`}
                className={`group relative rounded-2xl sm:rounded-3xl p-5 sm:p-6 transition-all duration-700 ease-out flex flex-col justify-between overflow-hidden border border-white/10 hover:border-cyan-400/40 bg-black/45 hover:bg-black/60 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.6)] hover:shadow-[0_12px_40px_rgba(56,189,248,0.18)] hover:-translate-y-1.5 cursor-default ${
                  isRevealed
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-8 scale-[0.97]'
                }`}
                style={{
                  transitionDelay: `${index * 30}ms`,
                }}
              >
                {/* Top Specular Liquid Glass Edge Highlight */}
                <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Internal Glow Effect */}
                <div
                  className="absolute -top-12 -right-12 w-32 h-32 rounded-full pointer-events-none blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                  style={{ background: item.glowColor }}
                />

                <div>
                  {/* Card Header: Icon & Monospace Number */}
                  <div className="flex items-center justify-between mb-4 sm:mb-5">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 group-hover:bg-cyan-500/20 group-hover:border-cyan-400/50 group-hover:text-cyan-200 transition-all duration-300 shadow-[0_0_15px_rgba(56,189,248,0.15)]">
                      <Icon className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
                    </div>

                    <span className="font-mono text-xs tracking-widest text-cyan-400/70 group-hover:text-cyan-300 transition-colors">
                      // {item.number}
                    </span>
                  </div>

                  {/* Skill Tag */}
                  <div className="text-[10.5px] font-mono tracking-[0.2em] text-slate-400 uppercase mb-1.5">
                    {item.tag}
                  </div>

                  {/* Skill Title */}
                  <h3 className="text-lg sm:text-xl font-medium tracking-tight text-white mb-2 group-hover:text-cyan-100 transition-colors">
                    {item.title}
                  </h3>

                  {/* Skill Description */}
                  <p className="text-sm sm:text-[15px] font-light text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Subtle Card Footer Line Accent */}
                <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80 group-hover:bg-cyan-300" />
                    Active Pursuit
                  </span>
                  <span className="opacity-60 group-hover:opacity-100 group-hover:text-cyan-300 transition-all">
                    READY &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 5. Bottom Navigation Actions */}
        <div
          id="skills-bottom-actions"
          className={`flex flex-wrap items-center gap-3 transition-all duration-700 ease-out ${
            stage >= 9 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <LiquidGlassButton
            id="skills-return-home-btn"
            onClick={handleBackWithAnimation}
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <span>Return to Home</span>
          </LiquidGlassButton>

          {onOpenProjects && (
            <LiquidGlassButton
              id="skills-to-projects-btn"
              onClick={onOpenProjects}
            >
              <Layers className="w-4 h-4 text-cyan-300" />
              <span>Explore My Projects</span>
            </LiquidGlassButton>
          )}

          {onOpenAbout && (
            <LiquidGlassButton
              id="skills-to-about-btn"
              onClick={onOpenAbout}
            >
              <Cpu className="w-4 h-4 text-cyan-300" />
              <span>Get to Know Me</span>
            </LiquidGlassButton>
          )}

          {onOpenConnect && (
            <LiquidGlassButton
              id="skills-connect-btn"
              onClick={onOpenConnect}
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Let's Connect</span>
            </LiquidGlassButton>
          )}
        </div>
      </main>

      {/* 6. Ambient Telemetry Status Bar at Bottom */}
      <footer
        id="skills-footer-telemetry"
        className={`fixed bottom-0 left-0 right-0 z-20 px-4 sm:px-8 py-2.5 sm:py-3 bg-black/60 backdrop-blur-md border-t border-white/5 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-neutral-400 transition-all duration-700 ${
          stage >= 9 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex items-center gap-2 truncate">
          <Shield className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="truncate">SHIHAB // SKILLS & EXPLORATION VIEW</span>
        </div>
        <div className="flex items-center gap-2 text-neutral-500 shrink-0 ml-2">
          <Terminal className="w-3 h-3 text-cyan-400" />
          <span className="hidden sm:inline">PRESS [ESC] TO GO BACK</span>
        </div>
      </footer>
    </div>
  );
}
