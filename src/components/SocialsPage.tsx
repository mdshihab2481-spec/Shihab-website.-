import React, { useEffect, useState, useRef } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Shield,
  Terminal,
  Compass,
  Layers,
  Sparkles,
  Radio,
  Check,
  Copy,
} from 'lucide-react';
import { LiquidGlassButton } from './LiquidGlassButton';

interface SocialsPageProps {
  onBack: () => void;
  onOpenConnectPage?: () => void;
  onOpenProjects?: () => void;
  onOpenSkills?: () => void;
  onOpenAbout?: () => void;
}

interface SocialProfileCard {
  id: string;
  number: string;
  platform: string;
  handleLabel: string;
  handleValue: string;
  link: string;
  tag: string;
  accentGlow: string;
  badgeBorder: string;
  hoverBorder: string;
  iconBg: string;
  iconColor: string;
  iconSvg: React.ReactNode;
}

const SOCIAL_PROFILES: SocialProfileCard[] = [
  {
    id: 'facebook',
    number: '01',
    platform: 'Facebook',
    handleLabel: 'Display name',
    handleValue: 'Shihab',
    link: 'https://www.facebook.com/share/19FKekKtWo/',
    tag: 'GLOBAL NETWORK // FB',
    accentGlow: 'rgba(56, 189, 248, 0.32)',
    badgeBorder: 'border-cyan-500/30',
    hoverBorder: 'hover:border-cyan-400 group-hover:shadow-[0_0_35px_rgba(56,189,248,0.28)]',
    iconBg: 'bg-cyan-500/10 border-cyan-400/30 text-cyan-300',
    iconColor: 'text-cyan-400',
    iconSvg: (
      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    number: '02',
    platform: 'TikTok',
    handleLabel: 'Username',
    handleValue: '@md_shihab2481',
    link: 'https://www.tiktok.com/@md_shihab2481?_r=1&_t=ZS-99LHSPYgUYn',
    tag: 'CREATIVE SHORT-FORM // TT',
    accentGlow: 'rgba(34, 211, 238, 0.32)',
    badgeBorder: 'border-sky-500/30',
    hoverBorder: 'hover:border-sky-400 group-hover:shadow-[0_0_35px_rgba(34,211,238,0.28)]',
    iconBg: 'bg-sky-500/10 border-sky-400/30 text-sky-300',
    iconColor: 'text-sky-400',
    iconSvg: (
      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-1.01-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    number: '03',
    platform: 'Instagram',
    handleLabel: 'Username',
    handleValue: '@md_shihab2481',
    link: 'https://www.instagram.com/md_shihab2481?igsi=bTcwbG4wcmg5MW5u',
    tag: 'VISUAL STORIES // IG',
    accentGlow: 'rgba(232, 121, 249, 0.35)',
    badgeBorder: 'border-pink-500/30',
    hoverBorder: 'hover:border-pink-400 group-hover:shadow-[0_0_35px_rgba(232,121,249,0.28)]',
    iconBg: 'bg-pink-500/10 border-pink-400/30 text-pink-300',
    iconColor: 'text-pink-400',
    iconSvg: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
];

export function SocialsPage({
  onBack,
  onOpenConnectPage,
  onOpenProjects,
  onOpenSkills,
  onOpenAbout,
}: SocialsPageProps) {
  // Staged entrance animation steps
  const [stage, setStage] = useState<number>(0);
  const [isExiting, setIsExiting] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Cinematic entrance sequencing:
    // 1. Full-page background image & top navigation
    // 2. Section eyebrow, title (FIND ME ONLINE), and introduction text
    // 3. Social profile cards revealed sequentially (01 Facebook, 02 TikTok, 03 Instagram)
    // 4. Bottom actions & status telemetry
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setStage(1), 80),   // Background & Top bar
      setTimeout(() => setStage(2), 420),  // Eyebrow, Title & Intro text
      setTimeout(() => setStage(3), 780),  // Card 01: Facebook
      setTimeout(() => setStage(4), 1020), // Card 02: TikTok
      setTimeout(() => setStage(5), 1260), // Card 03: Instagram
      setTimeout(() => setStage(6), 1550), // Bottom navigation & Telemetry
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

  // Keyboard shortcut [ESC] to return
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

  const handleCopyLink = async (e: React.MouseEvent, item: SocialProfileCard) => {
    e.preventDefault();
    e.stopPropagation();
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(item.link);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = item.link;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedId(item.id);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(item.id);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div
      id="connect-with-me-page-root"
      className={`fixed inset-0 z-50 w-full h-full overflow-y-auto overflow-x-hidden bg-[#020617] text-white select-none transition-opacity duration-500 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* 1. Full-Page Cinematic Background Image */}
      <div
        id="socials-bg-container"
        className="fixed inset-0 w-full h-full pointer-events-none transition-transform duration-1000 ease-out -z-10"
        style={{
          transform: stage >= 1 ? 'scale(1)' : 'scale(1.06)',
          opacity: stage >= 1 ? 1 : 0,
          transition:
            'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 1.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <img
          id="socials-bg-image"
          src="/socials_bg.jpg"
          alt="Explorer on a mountain summit observing a colossal Earth globe in an orbital celestial ring with light beams shooting through the night sky"
          className="w-full h-full object-cover object-center md:object-[50%_center]"
          referrerPolicy="no-referrer"
        />

        {/* Sophisticated Atmosphere Overlays for High Legibility */}
        <div
          id="socials-bg-gradient"
          className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/75 to-[#020617]/55 md:bg-gradient-to-b md:from-[#020617]/85 md:via-[#020617]/65 md:to-[#020617]/90"
        />
        <div
          id="socials-bg-vignette"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(2,6,23,0.88)_100%)]"
        />

        {/* Subtle Cyber Spatial Grid Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf806_1px,transparent_1px),linear-gradient(to_bottom,#38bdf806_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] opacity-35 pointer-events-none" />
      </div>

      {/* 2. Top Navigation Bar: Back Button & Matrix Telemetry */}
      <header
        id="socials-top-bar"
        className={`fixed top-0 left-0 right-0 z-30 px-4 sm:px-8 py-3.5 sm:py-5 flex items-center justify-between transition-all duration-700 ${
          stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <button
          id="socials-back-btn"
          type="button"
          onClick={handleBackWithAnimation}
          className="liquid-glass-pill group/back flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium tracking-wide text-white transition-all cursor-pointer"
          title="Return [ESC]"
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
          <span className="tracking-widest">CONNECT WITH ME // SOCIAL_UPLINK</span>
        </div>
      </header>

      {/* 3. Main Content Container */}
      <main className="relative min-h-screen flex flex-col justify-start px-4 sm:px-10 md:px-14 lg:px-20 pt-20 sm:pt-28 pb-20 max-w-7xl mx-auto">
        {/* Title & Introduction Section */}
        <div className="w-full max-w-3xl mb-8 sm:mb-12">
          {/* Section Eyebrow Tag */}
          <div
            id="socials-eyebrow"
            className={`flex items-center gap-2.5 mb-3 sm:mb-4 transition-all duration-700 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <span className="text-[11px] sm:text-xs font-mono tracking-[0.25em] text-cyan-400 uppercase">
              ONLINE PRESENCE // PUBLIC CHANNELS
            </span>
          </div>

          {/* Title: FIND ME ONLINE */}
          <h1
            id="socials-main-title"
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-4 sm:mb-6 transition-all duration-700 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            FIND ME ONLINE
          </h1>

          {/* Introduction Text */}
          <p
            id="socials-intro-text"
            className={`text-slate-200 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl transition-all duration-700 ease-out ${
              stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            "You can find me on these platforms. Feel free to visit my profile and connect with me."
          </p>
        </div>

        {/* 4. Three Interactive Social Media Cards */}
        <div
          id="socials-cards-grid"
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 w-full mb-12"
        >
          {SOCIAL_PROFILES.map((card, index) => {
            const cardStage = 3 + index;
            const isRevealed = stage >= cardStage;

            return (
              <a
                key={card.id}
                id={`social-card-${card.id}`}
                href={card.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative rounded-2xl sm:rounded-3xl p-6 sm:p-7 border ${
                  card.badgeBorder
                } ${card.hoverBorder} bg-black/50 hover:bg-black/70 backdrop-blur-xl transition-all duration-500 ease-out flex flex-col justify-between overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.65)] hover:-translate-y-2 active:scale-[0.98] cursor-pointer ${
                  isRevealed
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-8 scale-[0.97]'
                }`}
                style={{
                  transitionDelay: `${index * 50}ms`,
                }}
              >
                {/* Top Liquid Glass Specular Edge Highlight */}
                <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Internal Glow Accent */}
                <div
                  className="absolute -top-16 -right-16 w-36 h-36 rounded-full pointer-events-none blur-3xl opacity-20 group-hover:opacity-50 transition-opacity duration-500"
                  style={{ background: card.accentGlow }}
                />

                <div>
                  {/* Top Bar: Icon, Index & Live Status */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl ${card.iconBg} border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-[0_0_20px_rgba(56,189,248,0.2)]`}
                    >
                      {card.iconSvg}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs tracking-widest text-cyan-400/70 group-hover:text-cyan-300 transition-colors">
                        // {card.number}
                      </span>
                      <div className="w-6 h-6 rounded-full bg-white/5 group-hover:bg-cyan-400/20 flex items-center justify-center text-slate-400 group-hover:text-cyan-300 transition-all">
                        <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>

                  {/* Platform Tag */}
                  <div className="text-[10px] font-mono tracking-[0.22em] text-cyan-400/90 uppercase mb-1">
                    {card.tag}
                  </div>

                  {/* Platform Title */}
                  <h3 className="text-2xl font-semibold tracking-tight text-white mb-4 group-hover:text-cyan-100 transition-colors">
                    {card.platform}
                  </h3>

                  {/* Handle Details Box */}
                  <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 group-hover:border-cyan-500/20 transition-colors">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-0.5">
                      {card.handleLabel}
                    </div>
                    <div className="text-base sm:text-lg font-mono font-medium text-cyan-200 group-hover:text-white transition-colors break-words">
                      {card.handleValue}
                    </div>
                  </div>
                </div>

                {/* Bottom CTA Row with Copy Link Utility */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                  <span className="flex items-center gap-1.5 text-cyan-300/90 group-hover:text-cyan-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:bg-cyan-300 animate-pulse" />
                    Visit Profile &rarr;
                  </span>

                  <button
                    type="button"
                    onClick={(e) => handleCopyLink(e, card)}
                    title="Copy Profile Link"
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-slate-400 hover:text-cyan-200 transition-all cursor-pointer"
                  >
                    {copiedId === card.id ? (
                      <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono">
                        <Check className="w-3 h-3" /> Copied
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-cyan-300 font-mono">
                        <Copy className="w-3 h-3" /> Copy
                      </span>
                    )}
                  </button>
                </div>
              </a>
            );
          })}
        </div>

        {/* 5. Bottom Navigation Actions */}
        <div
          id="socials-bottom-actions"
          className={`flex flex-wrap items-center gap-3 transition-all duration-700 ease-out ${
            stage >= 6 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <LiquidGlassButton
            id="socials-return-home-btn"
            onClick={handleBackWithAnimation}
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <span>Return to Home</span>
          </LiquidGlassButton>

          {onOpenConnectPage && (
            <LiquidGlassButton
              id="socials-to-connect-btn"
              onClick={onOpenConnectPage}
            >
              <Radio className="w-4 h-4 text-cyan-300" />
              <span>Let's Connect Overview</span>
            </LiquidGlassButton>
          )}

          {onOpenProjects && (
            <LiquidGlassButton
              id="socials-to-projects-btn"
              onClick={onOpenProjects}
            >
              <Layers className="w-4 h-4 text-cyan-300" />
              <span>Explore My Projects</span>
            </LiquidGlassButton>
          )}

          {onOpenSkills && (
            <LiquidGlassButton
              id="socials-to-skills-btn"
              onClick={onOpenSkills}
            >
              <Compass className="w-4 h-4 text-cyan-300" />
              <span>Discover My Skills</span>
            </LiquidGlassButton>
          )}

          {onOpenAbout && (
            <LiquidGlassButton
              id="socials-to-about-btn"
              onClick={onOpenAbout}
            >
              <Sparkles className="w-4 h-4 text-purple-300" />
              <span>Get to Know Me</span>
            </LiquidGlassButton>
          )}
        </div>
      </main>

      {/* 6. Ambient Telemetry Status Bar at Bottom */}
      <footer
        id="socials-footer-telemetry"
        className={`fixed bottom-0 left-0 right-0 z-20 px-4 sm:px-8 py-2.5 sm:py-3 bg-black/60 backdrop-blur-md border-t border-white/5 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-neutral-400 transition-all duration-700 ${
          stage >= 6 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex items-center gap-2 truncate">
          <Shield className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="truncate">SHIHAB // SOCIAL MEDIA CHANNELS // VERIFIED</span>
        </div>
        <div className="flex items-center gap-2 text-neutral-500 shrink-0 ml-2">
          <Terminal className="w-3 h-3 text-cyan-400" />
          <span className="hidden sm:inline">PRESS [ESC] TO GO BACK</span>
        </div>
      </footer>
    </div>
  );
}
