import React, { useEffect, useState, useRef } from 'react';
import {
  ArrowLeft,
  Globe,
  Compass,
  Cpu,
  Palette,
  Sparkles,
  Terminal,
  Shield,
  Layers,
  Code2,
} from 'lucide-react';
import { LiquidGlassButton } from './LiquidGlassButton';

interface ProjectsPageProps {
  onBack: () => void;
  onOpenConnect?: () => void;
  onOpenAbout?: () => void;
  onOpenSkills?: () => void;
}

interface ProjectItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
  badge: string;
  status: string;
  accentGlow: string;
  borderColor: string;
}

const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'personal-website',
    number: '01',
    title: 'Personal Website',
    description:
      'My interactive digital space for sharing my interests, projects, personality, and digital journey.',
    icon: Globe,
    badge: 'INTERACTIVE PLATFORM',
    status: 'ACTIVE & LIVE',
    accentGlow: 'rgba(56, 189, 248, 0.28)',
    borderColor: 'border-cyan-400/30 hover:border-cyan-400/60',
  },
  {
    id: 'islamic-prayer-app',
    number: '02',
    title: 'Islamic Prayer App',
    description:
      'A simple application concept focused on the five daily prayers and their rakats.',
    icon: Compass,
    badge: 'MOBILE APPLICATION',
    status: 'CONCEPT & PROTOTYPE',
    accentGlow: 'rgba(34, 211, 238, 0.28)',
    borderColor: 'border-sky-400/30 hover:border-sky-400/60',
  },
  {
    id: 'future-ai-projects',
    number: '03',
    title: 'Future AI Projects',
    description:
      'Future experiments and creative ideas involving artificial intelligence and technology.',
    icon: Cpu,
    badge: 'ARTIFICIAL INTELLIGENCE',
    status: 'R&D / UPCOMING',
    accentGlow: 'rgba(168, 85, 247, 0.28)',
    borderColor: 'border-purple-400/30 hover:border-purple-400/60',
  },
  {
    id: 'creative-digital-projects',
    number: '04',
    title: 'Creative Digital Projects',
    description:
      'Future websites, digital designs, interactive experiences, and creative technology experiments.',
    icon: Palette,
    badge: 'CREATIVE TECH & LABS',
    status: 'IN EXPLORATION',
    accentGlow: 'rgba(236, 72, 153, 0.24)',
    borderColor: 'border-pink-400/30 hover:border-pink-400/60',
  },
];

export function ProjectsPage({
  onBack,
  onOpenConnect,
  onOpenAbout,
  onOpenSkills,
}: ProjectsPageProps) {
  // Staged entrance animation tracker
  const [stage, setStage] = useState<number>(0);
  const [isExiting, setIsExiting] = useState(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Cinematic entrance sequencing:
    // Background first, then Header & Intro, followed sequentially by project cards, then footer
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setStage(1), 80),   // Stage 1: Background & Back button
      setTimeout(() => setStage(2), 400),  // Stage 2: Eyebrow, Title & Intro
      setTimeout(() => setStage(3), 750),  // Stage 3: Project 01
      setTimeout(() => setStage(4), 980),  // Stage 4: Project 02
      setTimeout(() => setStage(5), 1210), // Stage 5: Project 03
      setTimeout(() => setStage(6), 1440), // Stage 6: Project 04
      setTimeout(() => setStage(7), 1700), // Stage 7: Bottom Actions & Status bar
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
      id="projects-page-root"
      className={`fixed inset-0 z-50 w-full h-full overflow-y-auto overflow-x-hidden bg-[#020617] text-white select-none transition-opacity duration-500 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* 1. Full-Page Cinematic Background Image */}
      <div
        id="projects-bg-container"
        className="fixed inset-0 w-full h-full pointer-events-none transition-transform duration-1000 ease-out -z-10"
        style={{
          transform: stage >= 1 ? 'scale(1)' : 'scale(1.06)',
          opacity: stage >= 1 ? 1 : 0,
          transition:
            'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 1.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <img
          id="projects-bg-image"
          src="/projects_bg.jpg"
          alt="Glowing cyber mainframe server hall with electric blue circuit architecture"
          className="w-full h-full object-cover object-center md:object-[50%_center]"
          referrerPolicy="no-referrer"
        />

        {/* Sophisticated Multi-Layer Overlays for Contrast & Readability */}
        <div
          id="projects-bg-gradient"
          className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/75 to-[#020617]/60 md:bg-gradient-to-b md:from-[#020617]/85 md:via-[#020617]/65 md:to-[#020617]/90"
        />
        <div
          id="projects-bg-vignette"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(2,6,23,0.85)_100%)]"
        />

        {/* Ambient Subtle Cyber Grid Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf806_1px,transparent_1px),linear-gradient(to_bottom,#38bdf806_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] opacity-40 pointer-events-none" />
      </div>

      {/* 2. Top Navigation Bar: Back Button & System Telemetry */}
      <header
        id="projects-top-bar"
        className={`fixed top-0 left-0 right-0 z-30 px-4 sm:px-8 py-3.5 sm:py-5 flex items-center justify-between transition-all duration-700 ${
          stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <button
          id="projects-back-btn"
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
          <span className="tracking-widest">PORTFOLIO // LABS_03</span>
        </div>
      </header>

      {/* 3. Main Content Container */}
      <main className="relative min-h-screen flex flex-col justify-start px-4 sm:px-10 md:px-14 lg:px-20 pt-20 sm:pt-28 pb-20 max-w-7xl mx-auto">
        {/* Title & Introduction Section */}
        <div className="w-full max-w-3xl mb-8 sm:mb-12">
          {/* Section Eyebrow Tag */}
          <div
            id="projects-eyebrow"
            className={`flex items-center gap-2.5 mb-3 sm:mb-4 transition-all duration-700 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <span className="text-[11px] sm:text-xs font-mono tracking-[0.25em] text-cyan-400 uppercase">
              CREATIONS // DIGITAL PORTFOLIO
            </span>
          </div>

          {/* Title: MY PROJECTS */}
          <h1
            id="projects-main-title"
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-4 sm:mb-6 transition-all duration-700 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            MY PROJECTS
          </h1>

          {/* Introduction Paragraph */}
          <p
            id="projects-intro"
            className={`text-slate-200 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl transition-all duration-700 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            "I'm constantly exploring new ideas and turning them into digital projects. Every project is part of my journey to learn, improve, and create something new."
          </p>
        </div>

        {/* 4. Projects Interactive Grid - Each Revealed With Dedicated Staged Animations */}
        <div
          id="projects-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-7 w-full mb-12"
        >
          {PROJECTS_LIST.map((item, index) => {
            const Icon = item.icon;
            const itemStage = 3 + index;
            const isRevealed = stage >= itemStage;

            return (
              <div
                key={item.id}
                id={`project-card-${item.id}`}
                className={`group relative rounded-2xl sm:rounded-3xl p-6 sm:p-7 transition-all duration-700 ease-out flex flex-col justify-between overflow-hidden border ${
                  item.borderColor
                } bg-black/50 hover:bg-black/65 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.65)] hover:shadow-[0_14px_45px_rgba(56,189,248,0.2)] hover:-translate-y-1.5 cursor-default ${
                  isRevealed
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-8 scale-[0.97]'
                }`}
                style={{
                  transitionDelay: `${index * 40}ms`,
                }}
              >
                {/* Top Specular Liquid Glass Edge Highlight */}
                <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Internal Glow Effect */}
                <div
                  className="absolute -top-16 -right-16 w-36 h-36 rounded-full pointer-events-none blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                  style={{ background: item.accentGlow }}
                />

                <div>
                  {/* Card Header: Icon, Badge, and Index Number */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 group-hover:bg-cyan-500/20 group-hover:border-cyan-400/50 group-hover:text-cyan-200 transition-all duration-300 shadow-[0_0_18px_rgba(56,189,248,0.18)]">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono tracking-[0.22em] text-cyan-400/90 uppercase">
                          {item.badge}
                        </div>
                        <div className="text-[11px] font-mono text-slate-400">
                          {item.status}
                        </div>
                      </div>
                    </div>

                    <span className="font-mono text-xs tracking-widest text-cyan-400/70 group-hover:text-cyan-300 transition-colors">
                      // {item.number}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-white mb-2.5 group-hover:text-cyan-100 transition-colors">
                    {item.number} — {item.title}
                  </h3>

                  {/* Project Description */}
                  <p className="text-sm sm:text-[15.5px] font-light text-slate-300 leading-relaxed">
                    "{item.description}"
                  </p>
                </div>

                {/* Card Bottom Ambient Details */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80 group-hover:bg-cyan-300 animate-pulse" />
                    Archive Entry {item.number}
                  </span>
                  <span className="opacity-70 group-hover:opacity-100 group-hover:text-cyan-300 transition-all">
                    EXPLORE &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 5. Bottom Navigation Actions */}
        <div
          id="projects-bottom-actions"
          className={`flex flex-wrap items-center gap-3 transition-all duration-700 ease-out ${
            stage >= 7 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <LiquidGlassButton
            id="projects-return-home-btn"
            onClick={handleBackWithAnimation}
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <span>Return to Home</span>
          </LiquidGlassButton>

          {onOpenSkills && (
            <LiquidGlassButton
              id="projects-to-skills-btn"
              onClick={onOpenSkills}
            >
              <Compass className="w-4 h-4 text-cyan-300" />
              <span>Discover My Skills</span>
            </LiquidGlassButton>
          )}

          {onOpenAbout && (
            <LiquidGlassButton
              id="projects-to-about-btn"
              onClick={onOpenAbout}
            >
              <Layers className="w-4 h-4 text-cyan-300" />
              <span>Get to Know Me</span>
            </LiquidGlassButton>
          )}

          {onOpenConnect && (
            <LiquidGlassButton
              id="projects-connect-btn"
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
        id="projects-footer-telemetry"
        className={`fixed bottom-0 left-0 right-0 z-20 px-4 sm:px-8 py-2.5 sm:py-3 bg-black/60 backdrop-blur-md border-t border-white/5 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-neutral-400 transition-all duration-700 ${
          stage >= 7 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex items-center gap-2 truncate">
          <Shield className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="truncate">SHIHAB // PROJECTS & CREATIONS VIEW</span>
        </div>
        <div className="flex items-center gap-2 text-neutral-500 shrink-0 ml-2">
          <Terminal className="w-3 h-3 text-cyan-400" />
          <span className="hidden sm:inline">PRESS [ESC] TO GO BACK</span>
        </div>
      </footer>
    </div>
  );
}
