import { useState, useEffect, MouseEvent, memo } from 'react';
import { Send } from 'lucide-react';
import { LiquidGlassButton } from './LiquidGlassButton';
import { SoundToggleButton } from './SoundToggleButton';

interface NavItem {
  id: string;
  label: string;
  isHome?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', isHome: true },
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills & Interests' },
  { id: 'projects', label: 'My Projects' },
  { id: 'connect', label: "Let's Connect" },
];

interface NavbarProps {
  onGoHome?: () => void;
  onOpenConnect?: () => void;
  onOpenSocials?: () => void;
  onOpenAbout?: () => void;
  onOpenSkills?: () => void;
  onOpenProjects?: () => void;
}

export const Navbar = memo(function Navbar({
  onGoHome,
  onOpenConnect,
  onOpenSocials,
  onOpenAbout,
  onOpenSkills,
  onOpenProjects,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Close mobile menu on ESC key or desktop resize
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        closeMenu();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const handleNavClick = (item: NavItem, e: MouseEvent) => {
    e.preventDefault();
    closeMenu();

    if (item.isHome) {
      if (onGoHome) {
        onGoHome();
      } else if (window.location.hash) {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      }
      if (window.scrollY > 0) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (item.id === 'about' && onOpenAbout) {
      onOpenAbout();
    } else if (item.id === 'skills' && onOpenSkills) {
      onOpenSkills();
    } else if (item.id === 'projects' && onOpenProjects) {
      onOpenProjects();
    } else if (item.id === 'connect' && onOpenConnect) {
      onOpenConnect();
    }
  };

  return (
    <>
      <nav
        id="navbar"
        className="fixed top-0 left-0 right-0 z-30 w-full px-4 sm:px-8 md:px-12 py-3 sm:py-5 flex justify-between items-center pointer-events-auto"
      >
        {/* HUD Cyber Line Accent (Top-Left) */}
        <div
          className="absolute top-2 left-5 sm:left-8 w-16 h-4 pointer-events-none hidden md:block"
          aria-hidden="true"
        >
          <div className="w-8 h-[1px] bg-cyan-400/50" />
          <div className="w-[1px] h-3 bg-cyan-400/50" />
        </div>

        {/* Logo */}
        <a
          id="logo-link"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (onGoHome) {
              onGoHome();
            } else if (window.location.hash) {
              window.history.pushState(null, '', window.location.pathname + window.location.search);
              window.dispatchEvent(new HashChangeEvent('hashchange'));
            }
            if (window.scrollY > 0) {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="flex flex-row items-center gap-2 select-none group"
        >
          <span
            className="text-xl sm:text-2xl font-black tracking-wider text-white group-hover:text-cyan-300 transition-colors duration-150"
            style={{ fontFamily: 'var(--font-heading, inherit)' }}
          >
            SHIHAB
          </span>
          <span
            className="text-xl sm:text-2xl text-cyan-400 select-none leading-none group-hover:rotate-90 transition-transform duration-300"
            style={{ letterSpacing: '-0.02em' }}
          >
            ✳
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div
          id="desktop-nav-links"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-xs lg:text-sm font-medium tracking-wide text-white/70"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(item, e)}
              className={`relative py-1 transition-colors duration-150 hover:text-cyan-300 ${
                item.isHome ? 'text-cyan-300 font-semibold' : 'text-white/80'
              }`}
            >
              {item.label}
              {item.isHome && (
                <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
              )}
            </a>
          ))}
        </div>

        {/* Right Controls: Sound Toggle + Desktop CTA / Mobile Hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <SoundToggleButton variant="navbar" />

          {/* Desktop Top-Right CTA */}
          <div id="desktop-cta" className="hidden md:block">
            <LiquidGlassButton
              id="nav-connect-with-me"
              onClick={() => (onOpenSocials || onOpenConnect)?.()}
            >
              <span className="flex items-center gap-2 text-cyan-200 text-xs lg:text-sm font-medium">
                <span>Connect With Me</span>
                <Send className="w-3.5 h-3.5 text-cyan-400" />
              </span>
            </LiquidGlassButton>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            id="mobile-menu-btn"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="md:hidden flex flex-col justify-center items-center w-11 h-11 gap-[5px] cursor-pointer focus:outline-none z-40 bg-white/5 hover:bg-white/10 active:scale-95 rounded-lg border border-white/10 transition-[transform,background-color] duration-150"
          >
            <span
              className={`w-5 h-[2px] bg-white transition-transform duration-200 transform origin-center ${
                menuOpen ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            />
            <span
              className={`w-5 h-[2px] bg-white transition-opacity duration-150 ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`w-5 h-[2px] bg-white transition-transform duration-200 transform origin-center ${
                menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </button>
        </div>

        {/* HUD Cyber Line Accent (Top-Right) */}
        <div
          className="absolute top-2 right-5 sm:right-8 w-16 h-4 pointer-events-none hidden md:flex flex-col items-end"
          aria-hidden="true"
        >
          <div className="w-8 h-[1px] bg-cyan-400/50" />
          <div className="w-[1px] h-3 bg-cyan-400/50" />
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-nav-overlay"
        className={`fixed inset-0 z-30 bg-black/95 sm:backdrop-blur-lg flex flex-col justify-start sm:justify-center overflow-y-auto pt-24 pb-12 px-6 sm:px-8 gap-6 md:hidden transition-opacity duration-150 touch-pan-y ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => handleNavClick(item, e)}
            className={`text-2xl font-semibold tracking-wide transition-colors duration-150 ${
              item.isHome ? 'text-cyan-400' : 'text-white hover:text-cyan-300'
            }`}
          >
            {item.label}
          </a>
        ))}

        <div className="pt-4 border-t border-white/10">
          <LiquidGlassButton
            id="mobile-connect-btn"
            onClick={() => {
              closeMenu();
              (onOpenSocials || onOpenConnect)?.();
            }}
          >
            <span className="flex items-center gap-2 text-cyan-200">
              <span>Connect With Me</span>
              <Send className="w-4 h-4 text-cyan-400" />
            </span>
          </LiquidGlassButton>
        </div>
      </div>
    </>
  );
});
