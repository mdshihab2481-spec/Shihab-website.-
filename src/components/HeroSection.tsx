import { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  Layers,
  User,
  Link2,
  Send,
  Copy,
  Check,
  Github,
  Linkedin,
  Youtube,
  Instagram,
  Twitter,
} from 'lucide-react';
import { LiquidGlassButton } from './LiquidGlassButton';

interface HeroSectionProps {
  onOpenConnect?: () => void;
  onOpenSocials?: () => void;
  onOpenAbout?: () => void;
  onOpenSkills?: () => void;
  onOpenProjects?: () => void;
}

const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    icon: <Github className="w-4 h-4" />,
    href: 'https://github.com',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: <Linkedin className="w-4 h-4" />,
    href: 'https://linkedin.com',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    icon: <Youtube className="w-4 h-4" />,
    href: 'https://youtube.com',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    icon: <Instagram className="w-4 h-4" />,
    href: 'https://www.instagram.com/md_shihab2481?igsi=bTcwbG4wcmg5MW5u',
  },
  {
    id: 'twitter',
    label: 'X (Twitter)',
    icon: <Twitter className="w-4 h-4" />,
    href: 'https://x.com',
  },
];

export function HeroSection({
  onOpenConnect,
  onOpenSocials,
  onOpenAbout,
  onOpenSkills,
  onOpenProjects,
}: HeroSectionProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText('hello@shihab.com');
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = 'hello@shihab.com';
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="hero-section"
      className="relative z-10 w-full min-h-screen min-h-[100dvh] flex flex-col justify-between px-4 sm:px-8 md:px-12 lg:px-16 pt-20 sm:pt-24 pb-6 sm:pb-8 pointer-events-none"
    >
      {/* LEFT VERTICAL SOCIAL ICON RAIL (Matching reference layout) */}
      <div
        id="hero-social-rail"
        className="fixed left-4 sm:left-6 md:left-8 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-center gap-5 pointer-events-auto"
      >
        <span className="w-[1px] h-8 bg-gradient-to-b from-transparent via-cyan-400/40 to-cyan-400" />
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.id}
            id={`hero-social-${item.id}`}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/60 hover:text-cyan-300 hover:bg-cyan-500/10 hover:shadow-[0_0_12px_rgba(6,182,212,0.4)] transition-all duration-300"
          >
            {item.icon}
          </a>
        ))}
        <span className="w-[1px] h-8 bg-gradient-to-t from-transparent via-cyan-400/40 to-cyan-400" />
      </div>

      {/* MAIN HERO CONTAINER */}
      <div
        id="hero-main-container"
        className="w-full max-w-7xl mx-auto flex-1 flex items-center"
      >
        {/* OPEN HERO CONTENT (Directly on top of the full-screen animated background) */}
        <div
          id="hero-content"
          className="w-full max-w-2xl md:ml-10 lg:ml-12 relative pointer-events-auto transition-all duration-500"
        >
          {/* 1. Monospace Eyebrow Badge */}
          <div
            id="hero-hud-eyebrow"
            className="flex items-center gap-2 mb-3 text-[11px] sm:text-xs font-mono tracking-[0.28em] text-cyan-400 font-semibold uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.9)]" />
            <span>HI THERE, I'M</span>
          </div>

          {/* 2. Bold Display Title with Blinking Cyber Underscore */}
          <h1
            id="hero-hud-title"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-wider flex items-baseline select-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]"
            style={{ fontFamily: 'var(--font-heading, inherit)' }}
          >
            <span>SHIHAB</span>
            <span
              className="inline-block w-4 sm:w-6 h-[5px] bg-cyan-400 ml-2 animate-pulse align-baseline shadow-[0_0_12px_rgba(6,182,212,0.9)]"
              aria-hidden="true"
            />
          </h1>

          {/* 3. Subtle Cyber Divider Rule */}
          <div
            id="hero-hud-divider"
            className="w-48 sm:w-64 h-[1.5px] bg-gradient-to-r from-cyan-400/80 via-cyan-500/30 to-transparent my-3.5 sm:my-4"
          />

          {/* 4. Subtitle / Designation */}
          <h2
            id="hero-hud-subtitle"
            className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-white/95 tracking-tight mb-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
          >
            Web Developer & Creative Thinker
          </h2>

          {/* 5. Introduction Description */}
          <p
            id="hero-hud-description"
            className="text-white/75 text-xs sm:text-sm md:text-base leading-relaxed mb-6 sm:mb-7 font-normal max-w-lg drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
          >
            I'm a passionate web developer who loves turning ideas into modern,
            interactive, and meaningful digital experiences.
          </p>

          {/* 6. Liquid Glass Action Buttons (All existing actions preserved & enhanced) */}
          <div
            id="hero-hud-actions"
            className="flex flex-wrap gap-2 sm:gap-2.5"
          >
            {/* Primary Action: Explore my projects */}
            <LiquidGlassButton
              id="btn-explore-projects"
              onClick={onOpenProjects}
              className="group"
            >
              <span className="flex items-center gap-1.5 text-cyan-200 group-hover:text-cyan-100">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Explore my projects</span>
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </LiquidGlassButton>

            {/* Discover my skills */}
            <LiquidGlassButton
              id="btn-discover-skills"
              onClick={onOpenSkills}
              className="group"
            >
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-cyan-400/80 group-hover:text-cyan-300" />
                <span>Discover my skills</span>
              </span>
            </LiquidGlassButton>

            {/* Get to know me */}
            <LiquidGlassButton
              id="btn-get-to-know"
              onClick={onOpenAbout}
              className="group"
            >
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-cyan-400/80 group-hover:text-cyan-300" />
                <span>Get to know me</span>
              </span>
            </LiquidGlassButton>

            {/* Let's connect */}
            <LiquidGlassButton
              id="btn-lets-connect"
              onClick={onOpenConnect}
              className="group"
            >
              <span className="flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-cyan-400/80 group-hover:text-cyan-300" />
                <span>Let's connect</span>
              </span>
            </LiquidGlassButton>

            {/* Dedicated Connect With Me */}
            <LiquidGlassButton
              id="btn-connect-with-me"
              onClick={onOpenSocials || onOpenConnect}
              className="group"
            >
              <span className="flex items-center gap-1.5 text-cyan-300 group-hover:text-cyan-100">
                <span>Connect With Me</span>
                <Send className="w-3 h-3 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </LiquidGlassButton>

            {/* Reach me: Email Copy Action Button */}
            <LiquidGlassButton
              id="btn-reach-email"
              onClick={handleCopyEmail}
              title={copied ? 'Copied to clipboard!' : 'Click to copy email address'}
              className="group"
            >
              <span className="flex items-center gap-1.5">
                <span>
                  Reach me:{' '}
                  <span className="underline underline-offset-2 decoration-cyan-400/50 group-hover:decoration-cyan-300">
                    {copied ? 'Copied!' : 'hello@shihab.com'}
                  </span>
                </span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-white/50 group-hover:text-white" />
                )}
              </span>
            </LiquidGlassButton>
          </div>
        </div>
      </div>

      {/* BOTTOM STATUS & SCROLL TELEMETRY (Matching reference layout) */}
      <div
        id="hero-bottom-telemetry"
        className="w-full max-w-7xl mx-auto flex items-center justify-between text-xs font-mono text-white/40 pointer-events-auto pt-4"
      >
        {/* Scroll Down Indicator */}
        <button
          id="hero-scroll-indicator"
          type="button"
          onClick={onOpenProjects}
          title="Explore my projects"
          className="flex items-center gap-3 select-none cursor-pointer group/scroll bg-transparent border-0 p-0 text-left"
        >
          <div className="w-3.5 h-6 rounded-full border border-white/40 group-hover/scroll:border-cyan-400 flex items-start justify-center p-1 transition-colors">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-bounce" />
          </div>
          <span className="w-5 h-[1px] bg-white/20 group-hover/scroll:bg-cyan-400/50 transition-colors" />
          <span className="text-[10px] tracking-[0.25em] uppercase text-white/50 group-hover/scroll:text-cyan-300 transition-colors">
            Scroll Down
          </span>
        </button>

        {/* Copyright & Branding Badge */}
        <div
          id="hero-copyright-badge"
          className="text-[10px] tracking-[0.2em] uppercase text-white/40 flex items-center gap-2"
        >
          <span>© 2025 SHIHAB</span>
        </div>
      </div>
    </section>
  );
}
