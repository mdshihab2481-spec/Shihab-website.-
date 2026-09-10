import React, { useEffect, useState, useRef } from 'react';
import {
  ArrowLeft,
  Sparkles,
  Share2,
  Compass,
  Layers,
  Terminal,
  Shield,
  Send,
  MessageSquare,
  Globe,
  Radio,
  ExternalLink,
  Check,
  Copy,
} from 'lucide-react';
import { LiquidGlassButton } from './LiquidGlassButton';

interface ConnectPageProps {
  onBack: () => void;
  onOpenSocials: () => void;
  onOpenAbout?: () => void;
  onOpenSkills?: () => void;
  onOpenProjects?: () => void;
}

interface SocialQuickLink {
  name: string;
  category: string;
  tag: string;
  glowColor: string;
  badgeBorder: string;
  iconSvg: React.ReactNode;
  urlPlaceholder: string;
  link: string;
}

const SOCIAL_QUICK_LINKS: SocialQuickLink[] = [
  {
    name: 'Facebook',
    category: 'Shihab',
    tag: 'NET // 01',
    glowColor: 'rgba(56, 189, 248, 0.3)',
    badgeBorder: 'border-cyan-500/30 hover:border-cyan-400/60',
    urlPlaceholder: 'facebook.com',
    link: 'https://www.facebook.com/share/19FKekKtWo/',
    iconSvg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    category: '@md_shihab2481',
    tag: 'CREATIVE // 02',
    glowColor: 'rgba(34, 211, 238, 0.3)',
    badgeBorder: 'border-sky-500/30 hover:border-sky-400/60',
    urlPlaceholder: 'tiktok.com',
    link: 'https://www.tiktok.com/@md_shihab2481?_r=1&_t=ZS-99LHSPYgUYn',
    iconSvg: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-1.01-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    category: '@md_shihab2481',
    tag: 'VIS // 03',
    glowColor: 'rgba(232, 121, 249, 0.3)',
    badgeBorder: 'border-pink-500/30 hover:border-pink-400/60',
    urlPlaceholder: 'instagram.com',
    link: 'https://www.instagram.com/md_shihab2481?igsi=bTcwbG4wcmg5MW5u',
    iconSvg: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
];

export function ConnectPage({
  onBack,
  onOpenSocials,
  onOpenAbout,
  onOpenSkills,
  onOpenProjects,
}: ConnectPageProps) {
  // Staged entrance animation sequence
  const [stage, setStage] = useState<number>(0);
  const [isExiting, setIsExiting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Cinematic entrance sequencing:
    // 1. Background image & Back button
    // 2. Title & Narrative text
    // 3. Prominent "CONNECT WITH ME" animated action button
    // 4. Social media direct telemetry grid
    // 5. Bottom action options & status bar
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setStage(1), 80),   // Stage 1: Background & Navigation
      setTimeout(() => setStage(2), 400),  // Stage 2: Eyebrow, Title & Text
      setTimeout(() => setStage(3), 750),  // Stage 3: Animated Action Button
      setTimeout(() => setStage(4), 1050), // Stage 4: Social Deck & Channels
      setTimeout(() => setStage(5), 1350), // Stage 5: Bottom Navigation
    ];

    return () => {
      timers.forEach(clearTimeout);
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Keyboard shortcut to return home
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

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText('mdshihab2481@gmail.com');
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = 'mdshihab2481@gmail.com';
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedEmail(true);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(true);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  return (
    <div
      id="connect-page-root"
      className={`fixed inset-0 z-50 w-full h-full overflow-y-auto overflow-x-hidden bg-[#020617] text-white select-none transition-opacity duration-500 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* 1. Full-Page Cinematic Background Image */}
      <div
        id="connect-bg-container"
        className="fixed inset-0 w-full h-full pointer-events-none transition-transform duration-1000 ease-out -z-10"
        style={{
          transform: stage >= 1 ? 'scale(1)' : 'scale(1.06)',
          opacity: stage >= 1 ? 1 : 0,
          transition:
            'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 1.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <img
          id="connect-bg-image"
          src="/connect_bg.jpg"
          alt="Glowing celestial Earth globe floating above illuminated coastal city skyline at night"
          className="w-full h-full object-cover object-center md:object-[50%_center]"
          referrerPolicy="no-referrer"
        />

        {/* Sophisticated Atmosphere Overlays for Contrast and Focus */}
        <div
          id="connect-bg-gradient"
          className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/70 to-[#020617]/50 md:bg-gradient-to-b md:from-[#020617]/80 md:via-[#020617]/55 md:to-[#020617]/85"
        />
        <div
          id="connect-bg-vignette"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(2,6,23,0.85)_100%)]"
        />

        {/* Ambient Subtle Cyber Grid Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf806_1px,transparent_1px),linear-gradient(to_bottom,#38bdf806_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] opacity-35 pointer-events-none" />
      </div>

      {/* 2. Top Navigation Bar: Back Button & Telemetry */}
      <header
        id="connect-top-bar"
        className={`fixed top-0 left-0 right-0 z-30 px-4 sm:px-8 py-3.5 sm:py-5 flex items-center justify-between transition-all duration-700 ${
          stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <button
          id="connect-back-btn"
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

        {/* Uplink Indicator Pill */}
        <div className="hidden sm:flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-black/45 border border-cyan-500/20 backdrop-blur-md text-[11px] font-mono text-cyan-300/85 shadow-[0_0_15px_rgba(56,189,248,0.12)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <span className="tracking-widest">COMMUNICATIONS // UPLINK_04</span>
        </div>
      </header>

      {/* 3. Main Content Container */}
      <main className="relative min-h-screen flex flex-col justify-start px-4 sm:px-10 md:px-14 lg:px-20 pt-20 sm:pt-28 pb-20 max-w-7xl mx-auto">
        {/* Title & Introduction Section */}
        <div className="w-full max-w-3xl mb-8 sm:mb-10">
          {/* Section Eyebrow */}
          <div
            id="connect-eyebrow"
            className={`flex items-center gap-2.5 mb-3 sm:mb-4 transition-all duration-700 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <span className="text-[11px] sm:text-xs font-mono tracking-[0.25em] text-cyan-400 uppercase">
              INTERACTIVE // REACH OUT
            </span>
          </div>

          {/* Title: LET'S CONNECT */}
          <h1
            id="connect-main-title"
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-4 sm:mb-6 transition-all duration-700 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            LET'S CONNECT
          </h1>

          {/* Narrative Text */}
          <div
            id="connect-intro-text"
            className={`space-y-4 transition-all duration-700 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <p className="text-slate-200 text-base sm:text-lg md:text-xl font-light leading-relaxed">
              "Have an interesting idea, want to share something creative, or simply want to connect?"
            </p>
            <p className="text-slate-300 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-2xl">
              "I'm always interested in discovering new ideas, learning from others, and exploring the world of technology and creativity."
            </p>
          </div>
        </div>

        {/* 4. Prominent Visually Attractive Animated Action Button: CONNECT WITH ME */}
        <div
          id="connect-cta-container"
          className={`mb-12 transition-all duration-700 ease-out ${
            stage >= 3 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
          }`}
        >
          <div className="inline-block relative group">
            {/* Ambient Multi-Layer Glowing Radial Aura */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500/50 via-sky-400/40 to-blue-600/50 rounded-full blur-xl opacity-70 group-hover:opacity-100 group-hover:blur-2xl transition-all duration-500 animate-pulse pointer-events-none" />

            {/* Glowing Action Button */}
            <button
              id="connect-with-me-action-btn"
              type="button"
              onClick={onOpenSocials}
              className="relative flex items-center gap-2.5 sm:gap-3.5 px-5 sm:px-9 py-3.5 sm:py-4.5 rounded-full bg-black/60 hover:bg-black/75 border border-cyan-400/60 hover:border-cyan-300 text-white font-medium tracking-wide shadow-[0_0_30px_rgba(56,189,248,0.35)] hover:shadow-[0_0_50px_rgba(56,189,248,0.55)] backdrop-blur-2xl transition-all duration-300 transform group-hover:-translate-y-1 group-active:translate-y-0 cursor-pointer overflow-hidden"
            >
              {/* Internal Specular Highlight Bar */}
              <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent" />
              
              {/* Animated Light Sweep Effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

              {/* Pulsing Beacon Icon */}
              <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 shadow-[0_0_15px_rgba(56,189,248,0.4)] group-hover:scale-110 transition-transform">
                <Radio className="w-4 h-4 animate-pulse text-cyan-200" />
              </div>

              {/* Text Label */}
              <span className="text-sm sm:text-base font-semibold tracking-widest uppercase text-cyan-100 group-hover:text-white transition-colors">
                CONNECT WITH ME
              </span>

              {/* Arrow Indicator */}
              <div className="w-6 h-6 rounded-full bg-cyan-400/10 flex items-center justify-center text-cyan-400 group-hover:translate-x-1 transition-transform">
                &rarr;
              </div>
            </button>
          </div>
          <p className="mt-3 text-xs font-mono text-cyan-400/70 tracking-wider">
            // CLICK TO LAUNCH INTERACTIVE SOCIAL MEDIA HUB
          </p>
        </div>

        {/* 5. Quick Interactive Social Cards Grid */}
        <div
          id="connect-social-grid"
          className={`grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 w-full mb-12 transition-all duration-700 ease-out ${
            stage >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {SOCIAL_QUICK_LINKS.map((item, index) => (
            <a
              key={item.name}
              id={`connect-card-${item.name.toLowerCase()}`}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative rounded-2xl p-5 border ${item.badgeBorder} bg-black/45 hover:bg-black/65 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer shadow-[0_8px_30px_rgba(0,0,0,0.6)] hover:shadow-[0_12px_40px_rgba(56,189,248,0.18)] flex flex-col justify-between overflow-hidden no-underline`}
              style={{
                transitionDelay: `${index * 50}ms`,
              }}
            >
              {/* Top Glass Specular Line */}
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />

              {/* Ambient Glow */}
              <div
                className="absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-15 group-hover:opacity-35 transition-opacity"
                style={{ background: item.glowColor }}
              />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 group-hover:scale-105 transition-transform shadow-[0_0_12px_rgba(56,189,248,0.15)]">
                    {item.iconSvg}
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-cyan-400/70">
                    {item.tag}
                  </span>
                </div>

                <div className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                  {item.category}
                </div>
                <h3 className="text-base font-medium text-white group-hover:text-cyan-200 transition-colors">
                  {item.name}
                </h3>
              </div>

              <div className="mt-4 pt-2.5 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                <span className="text-cyan-400/70">Tap to View</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:text-cyan-300 transition-all" />
              </div>
            </a>
          ))}
        </div>

        {/* Email Direct Uplink Quick Box */}
        <div
          id="connect-email-pill"
          className={`w-full max-w-xl p-4 sm:p-5 rounded-2xl border border-cyan-500/25 bg-black/40 backdrop-blur-xl mb-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-all duration-700 ease-out ${
            stage >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
              <Send className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono tracking-wider text-cyan-400 uppercase">
                DIRECT TRANSMISSION
              </div>
              <div className="text-sm font-mono text-slate-200 select-text break-all sm:break-normal">
                mdshihab2481@gmail.com
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 text-xs font-mono text-cyan-300 hover:text-cyan-100 transition-all cursor-pointer shrink-0"
          >
            {copiedEmail ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* 6. Bottom Navigation Actions */}
        <div
          id="connect-bottom-actions"
          className={`flex flex-wrap items-center gap-3 transition-all duration-700 ease-out ${
            stage >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <LiquidGlassButton
            id="connect-return-home-btn"
            onClick={handleBackWithAnimation}
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <span>Return to Home</span>
          </LiquidGlassButton>

          {onOpenProjects && (
            <LiquidGlassButton
              id="connect-to-projects-btn"
              onClick={onOpenProjects}
            >
              <Layers className="w-4 h-4 text-cyan-300" />
              <span>Explore My Projects</span>
            </LiquidGlassButton>
          )}

          {onOpenSkills && (
            <LiquidGlassButton
              id="connect-to-skills-btn"
              onClick={onOpenSkills}
            >
              <Compass className="w-4 h-4 text-cyan-300" />
              <span>Discover My Skills</span>
            </LiquidGlassButton>
          )}

          {onOpenAbout && (
            <LiquidGlassButton
              id="connect-to-about-btn"
              onClick={onOpenAbout}
            >
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span>Get to Know Me</span>
            </LiquidGlassButton>
          )}
        </div>
      </main>

      {/* 7. Ambient Telemetry Status Bar at Bottom */}
      <footer
        id="connect-footer-telemetry"
        className={`fixed bottom-0 left-0 right-0 z-20 px-4 sm:px-8 py-2.5 sm:py-3 bg-black/60 backdrop-blur-md border-t border-white/5 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-neutral-400 transition-all duration-700 ${
          stage >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex items-center gap-2 truncate">
          <Shield className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="truncate">SHIHAB // COMMUNICATIONS & SOCIAL MATRIX</span>
        </div>
        <div className="flex items-center gap-2 text-neutral-500 shrink-0 ml-2">
          <Terminal className="w-3 h-3 text-cyan-400" />
          <span className="hidden sm:inline">PRESS [ESC] TO GO BACK</span>
        </div>
      </footer>
    </div>
  );
}
