import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export type PortfolioPageKey =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'connect'
  | 'socials';

interface ScrollProgressControlsProps {
  activePage: PortfolioPageKey;
}

const SUBPAGE_CONTAINER_IDS: Record<Exclude<PortfolioPageKey, 'home'>, string> = {
  about: 'about-page-root',
  skills: 'skills-page-root',
  projects: 'projects-page-root',
  connect: 'connect-page-root',
  socials: 'connect-with-me-page-root',
};

const SCROLL_THRESHOLD_PX = 300;

export function ScrollProgressControls({ activePage }: ScrollProgressControlsProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const getScrollContainer = useCallback((): HTMLElement | null => {
    if (activePage === 'home') return null;
    return document.getElementById(SUBPAGE_CONTAINER_IDS[activePage]);
  }, [activePage]);

  useEffect(() => {
    let rafId: number | null = null;
    let boundElement: HTMLElement | null = null;

    const updateScrollMetrics = () => {
      if (activePage === 'home') {
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

        rawProgress.set(progress);
        setShowBackToTop(scrollTop > SCROLL_THRESHOLD_PX);
        return;
      }

      const el = boundElement ?? getScrollContainer();
      if (!el) {
        rawProgress.set(0);
        setShowBackToTop(false);
        return;
      }

      const scrollTop = el.scrollTop;
      const maxScroll = el.scrollHeight - el.clientHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

      rawProgress.set(progress);
      setShowBackToTop(scrollTop > SCROLL_THRESHOLD_PX);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => updateScrollMetrics())
        : null;

    const bindListeners = () => {
      if (activePage === 'home') {
        updateScrollMetrics();
        window.addEventListener('scroll', updateScrollMetrics, { passive: true });
        window.addEventListener('resize', updateScrollMetrics, { passive: true });
        resizeObserver?.observe(document.documentElement);
        return;
      }

      const target = getScrollContainer();
      if (target) {
        boundElement = target;
        updateScrollMetrics();
        target.addEventListener('scroll', updateScrollMetrics, { passive: true });
        window.addEventListener('resize', updateScrollMetrics, { passive: true });
        resizeObserver?.observe(target);
        if (target.firstElementChild) {
          resizeObserver?.observe(target.firstElementChild);
        }
      } else {
        // Retry on next animation frame in case sub-page DOM node is mounting
        rafId = requestAnimationFrame(bindListeners);
      }
    };

    // Reset immediately on page switch, then bind
    rawProgress.set(0);
    setShowBackToTop(false);
    bindListeners();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', updateScrollMetrics);
      window.removeEventListener('resize', updateScrollMetrics);
      if (boundElement) {
        boundElement.removeEventListener('scroll', updateScrollMetrics);
      }
    };
  }, [activePage, getScrollContainer, rawProgress]);

  const handleBackToTop = () => {
    if (activePage === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const container = getScrollContainer();
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isSubpage = activePage !== 'home';

  return (
    <>
      {/* 1. Top Glowing Cyan Scroll Progress Bar */}
      <div
        id="portfolio-scroll-progress-track"
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] sm:h-[3px] z-[60] pointer-events-none bg-transparent"
      >
        <motion.div
          id="portfolio-scroll-progress-bar"
          className="h-full w-full origin-left bg-gradient-to-r from-cyan-500 via-[#22d3ee] to-sky-300 shadow-[0_0_12px_rgba(34,211,238,0.9),0_0_24px_rgba(6,182,212,0.55)]"
          style={{ scaleX: smoothProgress }}
        />
      </div>

      {/* 2. Floating Glassmorphic "Back to Top" Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            key="back-to-top-btn"
            id="floating-back-to-top-btn"
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            title="Back to top"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={`group fixed right-4 sm:right-6 z-[60] min-w-[46px] min-h-[46px] px-3.5 sm:px-4 py-2.5 rounded-full bg-slate-950/75 hover:bg-slate-900/90 backdrop-blur-md border border-cyan-400/35 hover:border-cyan-300/75 text-cyan-200 hover:text-white shadow-[0_8px_28px_rgba(0,0,0,0.65),0_0_18px_rgba(34,211,238,0.2)] hover:shadow-[0_10px_32px_rgba(0,0,0,0.75),0_0_28px_rgba(34,211,238,0.38)] flex items-center justify-center gap-1.5 cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-colors ${
              isSubpage ? 'bottom-14 sm:bottom-14' : 'bottom-5 sm:bottom-6'
            }`}
          >
            <ArrowUp className="w-4 h-4 text-cyan-300 group-hover:-translate-y-0.5 transition-transform duration-200" />
            <span className="hidden sm:inline text-[11px] font-mono tracking-widest uppercase">
              Top
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
