import { useState, useEffect, useRef, ReactNode, MouseEvent } from 'react';
import { ExternalLink, Copy, Check, X, Shield, Terminal, Globe, Share2 } from 'lucide-react';

export interface SocialAccount {
  id: string;
  name: string;
  username: string;
  profileUrl: string;
  category: string;
  tag: string;
  accentColor: string;
  badgeBg: string;
  badgeBorder: string;
  icon: (props: { className?: string }) => ReactNode;
}

const SOCIAL_ACCOUNTS: SocialAccount[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    username: 'Shihab',
    profileUrl: 'https://www.facebook.com/share/19FKekKtWo/',
    category: 'Social Network',
    tag: 'NET // 01',
    accentColor: '#38bdf8',
    badgeBg: 'rgba(56, 189, 248, 0.12)',
    badgeBorder: 'rgba(56, 189, 248, 0.35)',
    icon: ({ className = 'w-5 h-5' }) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    name: 'Instagram',
    username: '@md_shihab2481',
    profileUrl: 'https://www.instagram.com/md_shihab2481?igsi=bTcwbG4wcmg5MW5u',
    category: 'Visual & Media',
    tag: 'VIS // 02',
    accentColor: '#e879f9',
    badgeBg: 'rgba(232, 121, 249, 0.12)',
    badgeBorder: 'rgba(232, 121, 249, 0.35)',
    icon: ({ className = 'w-5 h-5' }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    username: '@md_shihab2481',
    profileUrl: 'https://www.tiktok.com/@md_shihab2481?_r=1&_t=ZS-99LHSPYgUYn',
    category: 'Shortform Video',
    tag: 'STRM // 03',
    accentColor: '#22d3ee',
    badgeBg: 'rgba(34, 211, 238, 0.12)',
    badgeBorder: 'rgba(34, 211, 238, 0.35)',
    icon: ({ className = 'w-5 h-5' }) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-1.01-.02 2.9-.01 5.81-.02 8.71-.04 1.44-.41 2.89-1.15 4.12-.9 1.49-2.3 2.64-3.92 3.19-1.64.55-3.48.51-5.11-.12-1.64-.63-3.03-1.84-3.86-3.41-.83-1.58-.98-3.47-.46-5.21.52-1.74 1.76-3.19 3.39-4.01 1.63-.82 3.56-.91 5.27-.27.02 1.48.01 2.97.01 4.46-.94-.36-2.02-.33-2.93.11-.92.44-1.58 1.3-1.8 2.29-.22.99-.01 2.05.57 2.87.58.82 1.57 1.31 2.58 1.29 1.01-.02 1.95-.56 2.47-1.41.34-.56.49-1.22.48-1.88.03-3.79.02-7.58.02-11.37.01-.02.01-.04.01-.06z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    name: 'YouTube',
    username: 'Shihab',
    profileUrl: 'https://youtube.com',
    category: 'Content & Tech',
    tag: 'CAST // 04',
    accentColor: '#f43f5e',
    badgeBg: 'rgba(244, 63, 94, 0.12)',
    badgeBorder: 'rgba(244, 63, 94, 0.35)',
    icon: ({ className = 'w-5 h-5' }) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    id: 'discord',
    name: 'Discord',
    username: 'Shihab',
    profileUrl: 'https://discord.com',
    category: 'Community & Chat',
    tag: 'COMMS // 05',
    accentColor: '#818cf8',
    badgeBg: 'rgba(129, 140, 248, 0.12)',
    badgeBorder: 'rgba(129, 140, 248, 0.35)',
    icon: ({ className = 'w-5 h-5' }) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    username: 'Shihab',
    profileUrl: 'https://github.com',
    category: 'Source & Code',
    tag: 'REPO // 06',
    accentColor: '#38bdf8',
    badgeBg: 'rgba(56, 189, 248, 0.12)',
    badgeBorder: 'rgba(56, 189, 248, 0.35)',
    icon: ({ className = 'w-5 h-5' }) => (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
];

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConnectModal({ isOpen, onClose }: ConnectModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Smooth Mount / Unmount animation transitions
  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      const timer = setTimeout(() => setVisible(true), 20);
      return () => clearTimeout(timer);
    } else {
      setVisible(false);
      const timer = setTimeout(() => setMounted(false), 280);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleCopy = async (e: MouseEvent, id: string, textToCopy: string) => {
    e.stopPropagation();
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(id);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = textToCopy;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(id);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleOpenLink = (url: string) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      const safeSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(url)}`;
      window.open(safeSearchUrl, '_blank', 'noopener,noreferrer');
    }
  };

  if (!mounted) return null;

  return (
    <div
      id="connect-modal-root"
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-title"
    >
      {/* 1. Backdrop with high-tech blur */}
      <div
        id="connect-modal-backdrop"
        onClick={onClose}
        className={`fixed inset-0 bg-black/80 backdrop-blur-xl transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(6, 18, 36, 0.78) 0%, rgba(3, 7, 18, 0.94) 100%)',
        }}
      />

      {/* 2. Main Cyber Modal Dialog Panel */}
      <div
        id="connect-modal-panel"
        className={`relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl sm:rounded-3xl border border-sky-500/25 bg-[#070e1b]/92 text-white shadow-[0_0_60px_rgba(56,189,248,0.18)] overflow-hidden z-10 backdrop-blur-2xl transition-all duration-300 transform ${
          visible ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-4 opacity-0'
        }`}
      >
        {/* Top Glowing Edge Line */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80" />

        {/* Corner Cyber Brackets */}
        <div className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-cyan-400/60" />
        <div className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-cyan-400/60" />
        <div className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-cyan-400/60" />
        <div className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-cyan-400/60" />

        {/* Header */}
        <div
          id="connect-modal-header"
          className="px-4 sm:px-8 pt-5 sm:pt-7 pb-3.5 sm:pb-5 border-b border-white/10 flex items-start justify-between gap-3 sm:gap-4 shrink-0 bg-white/[0.02]"
        >
          <div>
            <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400" />
              </span>
              <span className="text-[10px] sm:text-[12px] font-mono tracking-widest text-cyan-400 uppercase">
                SYS.CHANNELS // PUBLIC GATEWAY
              </span>
            </div>

            <h2
              id="connect-modal-title"
              className="text-xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white flex items-center gap-3"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <span>Connect With Me</span>
              <Share2 className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400/80 hidden sm:inline-block" />
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xl">
              Select any profile card or link below to connect across digital networks and community channels.
            </p>
          </div>

          {/* Close Button */}
          <button
            id="connect-modal-close-btn"
            type="button"
            onClick={onClose}
            aria-label="Close connect modal"
            className="rounded-full p-2 sm:p-2.5 text-neutral-400 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 transition-colors cursor-pointer shrink-0 group focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <X className="w-5 h-5 transition-transform group-hover:rotate-90 duration-200" />
          </button>
        </div>

        {/* Scrollable Accounts Grid Area */}
        <div
          id="connect-modal-body"
          className="p-3.5 sm:p-6 md:p-8 overflow-y-auto custom-scrollbar flex-1 space-y-4 sm:space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4.5">
            {SOCIAL_ACCOUNTS.map((account) => {
              const Icon = account.icon;
              const isCopied = copiedId === account.id;

              return (
                <div
                  key={account.id}
                  id={`social-card-${account.id}`}
                  onClick={() => handleOpenLink(account.profileUrl)}
                  className="group relative rounded-xl sm:rounded-2xl border border-white/10 hover:border-cyan-400/50 bg-gradient-to-br from-white/[0.04] to-white/[0.01] hover:from-cyan-950/20 hover:to-transparent p-3.5 sm:p-5 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-[0_0_24px_rgba(56,189,248,0.18)] flex flex-col justify-between overflow-hidden"
                >
                  {/* Ambient corner glow on hover */}
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 w-28 h-28 rounded-full blur-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-40"
                    style={{ backgroundColor: account.accentColor }}
                  />

                  {/* Header row: Icon, Name & Tag */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105 shrink-0"
                        style={{
                          backgroundColor: account.badgeBg,
                          borderColor: account.badgeBorder,
                          color: account.accentColor,
                        }}
                      >
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>

                      <div>
                        <span className="text-[10px] sm:text-[11px] font-mono tracking-wider text-neutral-400 uppercase block">
                          {account.category}
                        </span>
                        <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-cyan-300 transition-colors">
                          {account.name}
                        </h3>
                      </div>
                    </div>

                    <span className="font-mono text-[10px] sm:text-[11px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-neutral-400 shrink-0">
                      {account.tag}
                    </span>
                  </div>

                  {/* Username display box */}
                  <div className="mt-1 mb-3.5 p-2 sm:p-2.5 rounded-lg bg-black/40 border border-white/5 font-mono text-xs sm:text-sm text-neutral-300 flex items-center justify-between gap-2">
                    <span className="truncate text-cyan-200/90 font-medium">
                      {account.username}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleCopy(e, account.id, account.username)}
                      title="Copy username"
                      className="p-1 rounded text-neutral-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenLink(account.profileUrl);
                      }}
                      className="liquid-glass-pill flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer group/btn"
                    >
                      <span className="relative z-10 text-white group-hover/btn:text-cyan-200 transition-colors whitespace-nowrap">Open Profile</span>
                      <ExternalLink className="w-3.5 h-3.5 relative z-10 text-cyan-300 opacity-85 group-hover/btn:opacity-100 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleCopy(e, account.id, account.profileUrl)}
                      title="Copy profile link"
                      className="liquid-glass-pill inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-mono transition-colors cursor-pointer group/btn shrink-0"
                    >
                      {isCopied ? (
                        <span className="relative z-10 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 text-xs">Copied</span>
                        </span>
                      ) : (
                        <span className="relative z-10 flex items-center gap-1">
                          <Copy className="w-3.5 h-3.5 text-slate-300 group-hover/btn:text-white" />
                          <span className="text-xs text-slate-300 group-hover/btn:text-white">Link</span>
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Telemetry info bar */}
          <div
            id="connect-telemetry-bar"
            className="mt-4 p-3.5 rounded-xl border border-white/10 bg-white/[0.02] flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-2 font-mono"
          >
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>SECURE CHANNELS // VERIFIED IDENTITY</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-500">
              <Terminal className="w-3.5 h-3.5 text-purple-400" />
              <span>STATUS: READY // CLICK TO LAUNCH</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          id="connect-modal-footer"
          className="px-5 sm:px-8 py-3.5 sm:py-4 border-t border-white/10 bg-black/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400 shrink-0 font-mono"
        >
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-cyan-400" />
            <span>SHIHAB // OFFICIAL SOCIAL DIRECTORY</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="liquid-glass-pill px-4 py-1.5 text-white text-xs transition-colors cursor-pointer font-mono"
          >
            <span className="relative z-10 text-slate-200 hover:text-white">Close Gateway [ESC]</span>
          </button>
        </div>
      </div>
    </div>
  );
}
