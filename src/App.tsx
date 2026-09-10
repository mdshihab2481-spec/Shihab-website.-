import { useState, useEffect } from 'react';
import { BackgroundVideo } from './components/BackgroundVideo';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ConnectModal } from './components/ConnectModal';
import { AboutPage } from './components/AboutPage';
import { SkillsPage } from './components/SkillsPage';
import { ProjectsPage } from './components/ProjectsPage';
import { ConnectPage } from './components/ConnectPage';
import { SocialsPage } from './components/SocialsPage';
import { IntroPage } from './components/IntroPage';

export default function App() {
  const [isIntroActive, setIsIntroActive] = useState(true);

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
        setIsIntroActive(true);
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

  const handleEnterFromIntro = (_visitorName: string) => {
    setIsIntroActive(false);
    if (window.location.hash === '#intro') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  };

  const handleOpenAbout = () => {
    setIsSkillsOpen(false);
    setIsProjectsOpen(false);
    setIsConnectOpen(false);
    setIsSocialsOpen(false);
    setIsAboutOpen(true);
    window.location.hash = '#about';
  };

  const handleOpenSkills = () => {
    setIsAboutOpen(false);
    setIsProjectsOpen(false);
    setIsConnectOpen(false);
    setIsSocialsOpen(false);
    setIsSkillsOpen(true);
    window.location.hash = '#skills';
  };

  const handleOpenProjects = () => {
    setIsAboutOpen(false);
    setIsSkillsOpen(false);
    setIsConnectOpen(false);
    setIsSocialsOpen(false);
    setIsProjectsOpen(true);
    window.location.hash = '#projects';
  };

  const handleOpenConnect = () => {
    setIsAboutOpen(false);
    setIsSkillsOpen(false);
    setIsProjectsOpen(false);
    setIsSocialsOpen(false);
    setIsConnectOpen(true);
    window.location.hash = '#connect';
  };

  const handleOpenSocials = () => {
    setIsAboutOpen(false);
    setIsSkillsOpen(false);
    setIsProjectsOpen(false);
    setIsConnectOpen(false);
    setIsSocialsOpen(true);
    window.location.hash = '#socials';
  };

  const handleBackToHome = () => {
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main
      id="app-root"
      className="relative w-full min-h-screen min-h-[100dvh] overflow-x-hidden overflow-y-auto bg-black text-white select-none"
    >
      {/* Full-Screen Interactive Scrubbable Hero Video Background */}
      <BackgroundVideo />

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
        onOpenConnect={handleOpenConnect}
        onOpenSocials={handleOpenSocials}
        onOpenAbout={handleOpenAbout}
        onOpenSkills={handleOpenSkills}
        onOpenProjects={handleOpenProjects}
      />

      {/* Dedicated Cyber-Technology Connect With Me Social Media Modal */}
      <ConnectModal
        isOpen={isSocialsModalOpen}
        onClose={() => setIsSocialsModalOpen(false)}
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

      {/* NEW FIRST-ENTRY / INTRO PAGE (Appears before Home Page for visitors) */}
      {isIntroActive && (
        <IntroPage onEnter={handleEnterFromIntro} />
      )}
    </main>
  );
}

