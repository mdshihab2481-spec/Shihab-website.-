import { useState, useEffect, useRef, useCallback } from 'react';
import { HeroHudBackground } from './components/HeroHudBackground';
import { HeroFloatingHudText } from './components/HeroFloatingHudText';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ConnectModal } from './components/ConnectModal';
import { AboutPage } from './components/AboutPage';
import { SkillsPage } from './components/SkillsPage';
import { ProjectsPage } from './components/ProjectsPage';
import { ConnectPage } from './components/ConnectPage';
import { SocialsPage } from './components/SocialsPage';
import { IntroPage } from './components/IntroPage';
import { CreatorShowcase } from './components/CreatorShowcase';
import { IntroGate } from './components/IntroGate';
import {
  ScrollProgressControls,
  type PortfolioPageKey,
} from './components/ScrollProgressControls';
import { SoundToggleButton } from './components/SoundToggleButton';
import { playClickSound, playTransitionSound } from './utils/uiSound';
import { motion } from 'motion/react';
import { ToastViewport } from './components/ToastViewport';
import { InteractiveEffectsOverlay } from './components/InteractiveEffectsOverlay';

type EntryStage = 'intro' | 'otp' | 'gate' | 'showcase' | 'home';

export default function App() {
  const [entryStage, setEntryStage] = useState<EntryStage>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('otp') === 'verified') {
        return 'gate';
      }
    } catch {
      // ignore
    }
    return 'intro';
  });
  const [visitorName, setVisitorName] = useState(() => {
    try {
      return (
        localStorage.getItem('visitorName') ||
        localStorage.getItem('shihab_visitor_name') ||
        ''
      );
    } catch {
      return '';
    }
  });

  const [isSocialsModalOpen, setIsSocialsModalOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(() => {
    return window.location.hash === '#about';
  });
  const [isSkillsOpen, setIsSkillsOpen] = useState(() => {
    return window.location.hash === '#skills';
  });
  const [isProjectsOpen, setIsProjectsOpen] = useState(() => {
    return window.location.hash === '#projects';
  });
  const [isConnectOpen, setIsConnectOpen] = useState(() => {
    return window.location.hash === '#connect';
  });
  const [isSocialsOpen, setIsSocialsOpen] = useState(() => {
    return window.location.hash === '#socials' || window.location.hash === '#connect-with-me';
  });

  // Keep state in sync with browser URL hash
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#intro') {
        setEntryStage('intro');
      }
      setIsAboutOpen(window.location.hash === '#about');
      setIsSkillsOpen(window.location.hash === '#skills');
      setIsProjectsOpen(window.location.hash === '#projects');
      setIsConnectOpen(window.location.hash === '#connect');
      setIsSocialsOpen(
        window.location.hash === '#socials' || window.location.hash === '#connect-with-me'
      );
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  // Clean ?otp=verified query param after standalone redirect
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('otp') === 'verified') {
        params.delete('otp');
        const nextSearch = params.toString();
        window.history.replaceState(
          null,
          '',
          window.location.pathname + (nextSearch ? `?${nextSearch}` : '') + window.location.hash
        );
      }
    } catch {
      // ignore
    }
  }, []);

  // Advance to existing post-OTP flow when OtpKey posts verification success
  useEffect(() => {
    if (entryStage !== 'otp') return;
    const handleOtpMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data && event.data.type === 'otp-verified') {
        setEntryStage('gate');
      }
    };
    window.addEventListener('message', handleOtpMessage);
    return () => window.removeEventListener('message', handleOtpMessage);
  }, [entryStage]);

  const handleEnterFromIntro = useCallback((enteredName: string) => {
    setVisitorName(enteredName);
    try {
      localStorage.setItem('visitorName', enteredName);
    } catch {
      // ignore
    }
    setEntryStage('otp');
    if (window.location.hash === '#intro') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const handleEnterFromGate = useCallback(() => {
    setEntryStage('showcase');
  }, []);

  const handleContinueFromShowcase = useCallback(() => {
    setEntryStage('home');
  }, []);

  const handleOpenAbout = useCallback(() => {
    setIsSkillsOpen(false);
    setIsProjectsOpen(false);
    setIsConnectOpen(false);
    setIsSocialsOpen(false);
    setIsAboutOpen(true);
    window.location.hash = '#about';
  }, []);

  const handleOpenSkills = useCallback(() => {
    setIsAboutOpen(false);
    setIsProjectsOpen(false);
    setIsConnectOpen(false);
    setIsSocialsOpen(false);
    setIsSkillsOpen(true);
    window.location.hash = '#skills';
  }, []);

  const handleOpenProjects = useCallback(() => {
    setIsAboutOpen(false);
    setIsSkillsOpen(false);
    setIsConnectOpen(false);
    setIsSocialsOpen(false);
    setIsProjectsOpen(true);
    window.location.hash = '#projects';
  }, []);

  const handleOpenConnect = useCallback(() => {
    setIsAboutOpen(false);
    setIsSkillsOpen(false);
    setIsProjectsOpen(false);
    setIsSocialsOpen(false);
    setIsConnectOpen(true);
    window.location.hash = '#connect';
  }, []);

  const handleOpenSocials = useCallback(() => {
    setIsAboutOpen(false);
    setIsSkillsOpen(false);
    setIsProjectsOpen(false);
    setIsConnectOpen(false);
    setIsSocialsOpen(true);
    window.location.hash = '#socials';
  }, []);

  const handleBackToHome = useCallback(() => {
    setIsAboutOpen(false);
    setIsSkillsOpen(false);
    setIsProjectsOpen(false);
    setIsConnectOpen(false);
    setIsSocialsOpen(false);
    if (
      window.location.hash === '#about' ||
      window.location.hash === '#skills' ||
      window.location.hash === '#projects' ||
      window.location.hash === '#connect' ||
      window.location.hash === '#socials' ||
      window.location.hash === '#connect-with-me'
    ) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleCloseSocialsModal = useCallback(() => {
    setIsSocialsModalOpen(false);
  }, []);

  const activePortfolioPage: PortfolioPageKey = isAboutOpen
    ? 'about'
    : isSkillsOpen
    ? 'skills'
    : isProjectsOpen
    ? 'projects'
    : isConnectOpen
    ? 'connect'
    : isSocialsOpen
    ? 'socials'
    : 'home';

  const prevPortfolioPageRef = useRef<PortfolioPageKey>(activePortfolioPage);

  // Subtle smooth transition sweep when switching portfolio views/routes
  useEffect(() => {
    if (entryStage !== 'home') {
      prevPortfolioPageRef.current = activePortfolioPage;
      return;
    }
    if (prevPortfolioPageRef.current !== activePortfolioPage) {
      prevPortfolioPageRef.current = activePortfolioPage;
      playTransitionSound();
    }
  }, [activePortfolioPage, entryStage]);

  // Subtle tactile cyber-click when interactive buttons/links/cards are clicked
  useEffect(() => {
    if (entryStage !== 'home') return;

    const handleDocumentClick = (e: globalThis.MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (
        target.closest('#navbar-sound-toggle-btn') ||
        target.closest('#floating-sound-toggle-btn')
      ) {
        return;
      }

      const interactive = target.closest(
        'button, a, [role="button"], [id^="social-card-"]'
      );
      if (interactive) {
        playClickSound();
      }
    };

    document.addEventListener('click', handleDocumentClick, { capture: true, passive: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, [entryStage]);

  return (
    <main
      id="app-root"
      className="relative w-full min-h-screen min-h-[100dvh] overflow-x-hidden overflow-y-auto bg-black text-white select-none touch-pan-y"
    >
      {/* STEP 1: FIRST-ENTRY / INTRO PAGE (Always initial entry on load/refresh) */}
      {entryStage === 'intro' && (
        <IntroPage onEnter={handleEnterFromIntro} />
      )}

      {/* STEP 2: OTP KEY VERIFICATION (Intact attached OtpKey.html) */}
      {entryStage === 'otp' && (
        <div
          id="otp-key-container"
          className="fixed inset-0 z-50 w-full h-full min-h-[100dvh] bg-[#04101f]"
        >
          <iframe
            id="otp-key-frame"
            src={`/assets/aistudio/OtpKey_e789dc95.html${
              visitorName ? `?name=${encodeURIComponent(visitorName)}` : ''
            }`}
            title="OtpKey Verification"
            className="w-full h-full border-0 block bg-[#04101f]"
          />
        </div>
      )}

      {/* STEP 3: FULL-SCREEN DUAL-VIDEO INTRO GATE (12885.mp4 + 12904.mp4) */}
      {entryStage === 'gate' && (
        <IntroGate onEnter={handleEnterFromGate} />
      )}

      {/* STEP 3: CREATOR IDENTITY SHOWCASE (Between Intro Gate and Hero) */}
      {entryStage === 'showcase' && (
        <CreatorShowcase
          visitorName={visitorName}
          onNext={handleContinueFromShowcase}
        />
      )}

      {/* STEP 4: MAIN PORTFOLIO WEBSITE */}
      {entryStage === 'home' && (
        <motion.div
          id="portfolio-home-shell"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full min-h-screen min-h-[100dvh]"
        >
          {/* Full-Bleed Cyber-HUD Spider-Man Artwork with Gyroscope & Pointer 3D Parallax */}
          <HeroHudBackground isActive={activePortfolioPage === 'home' && !isSocialsModalOpen} />

          {/* Interactive Floating 3D HUD Text Particles Emerging from Background */}
          <HeroFloatingHudText isActive={activePortfolioPage === 'home' && !isSocialsModalOpen} />

          {/* Navigation Bar */}
          <Navbar
            onGoHome={handleBackToHome}
            onOpenConnect={handleOpenConnect}
            onOpenSocials={handleOpenSocials}
            onOpenAbout={handleOpenAbout}
            onOpenSkills={handleOpenSkills}
            onOpenProjects={handleOpenProjects}
          />

          {/* Main Hero Content */}
          <HeroSection
            isActive={activePortfolioPage === 'home' && !isSocialsModalOpen}
            onOpenConnect={handleOpenConnect}
            onOpenSocials={handleOpenSocials}
            onOpenAbout={handleOpenAbout}
            onOpenSkills={handleOpenSkills}
            onOpenProjects={handleOpenProjects}
          />

          {/* Dedicated Cyber-Technology Connect With Me Social Media Modal */}
          <ConnectModal
            isOpen={isSocialsModalOpen}
            onClose={handleCloseSocialsModal}
          />

          {/* Dedicated Immersive Cinematic About Me Page */}
          {isAboutOpen && (
            <AboutPage
              onBack={handleBackToHome}
              onOpenSkills={handleOpenSkills}
              onOpenProjects={handleOpenProjects}
              onOpenConnect={handleOpenConnect}
            />
          )}

          {/* Dedicated Immersive Cinematic Skills & Interests Page */}
          {isSkillsOpen && (
            <SkillsPage
              onBack={handleBackToHome}
              onOpenAbout={handleOpenAbout}
              onOpenProjects={handleOpenProjects}
              onOpenConnect={handleOpenConnect}
            />
          )}

          {/* Dedicated Immersive Cinematic Projects Page */}
          {isProjectsOpen && (
            <ProjectsPage
              onBack={handleBackToHome}
              onOpenAbout={handleOpenAbout}
              onOpenSkills={handleOpenSkills}
              onOpenConnect={handleOpenConnect}
            />
          )}

          {/* Dedicated Immersive Cinematic Connect Page */}
          {isConnectOpen && (
            <ConnectPage
              onBack={handleBackToHome}
              onOpenSocials={handleOpenSocials}
              onOpenAbout={handleOpenAbout}
              onOpenSkills={handleOpenSkills}
              onOpenProjects={handleOpenProjects}
            />
          )}

          {/* Dedicated Immersive Cinematic Connect With Me / Find Me Online Page */}
          {isSocialsOpen && (
            <SocialsPage
              onBack={handleBackToHome}
              onOpenConnectPage={handleOpenConnect}
              onOpenAbout={handleOpenAbout}
              onOpenSkills={handleOpenSkills}
              onOpenProjects={handleOpenProjects}
            />
          )}

          {/* Portfolio Top Scroll Progress Bar & Floating Back-to-Top Button */}
          {!isSocialsModalOpen && (
            <>
              <ScrollProgressControls activePage={activePortfolioPage} />
              {activePortfolioPage !== 'home' && <SoundToggleButton variant="floating" />}
            </>
          )}
        </motion.div>
      )}

      {/* Non-blocking Interactive Tap Ripple & Desktop Cursor Glow */}
      <InteractiveEffectsOverlay />

      {/* Global Glassmorphic Clipboard Toast Notification */}
      <ToastViewport />
    </main>
  );
}
