import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useAnimationControls } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const INTRO_ANIMATION_SRC = '/assets/aistudio/lv_0_20261223223505_773fa61e.mp4';
const LOOPING_LOGIN_SRC = '/assets/aistudio/lv_0_20261223225403_2b81249e.mp4';

interface IntroGateProps {
  onEnter: () => void;
}

export function IntroGate({ onEnter }: IntroGateProps) {
  const [isReadyToEnter, setIsReadyToEnter] = useState(false);
  const [isHoldingPose, setIsHoldingPose] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [introLoaded, setIntroLoaded] = useState(false);
  const [isGlowPulsing, setIsGlowPulsing] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const joltControls = useAnimationControls();
  const joltDirRef = useRef<1 | -1>(1);
  const introVideoRef = useRef<HTMLVideoElement | null>(null);
  const loopVideoRef = useRef<HTMLVideoElement | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const glowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const readyMarkedRef = useRef(false);

  // Sync prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Safely kick off autoplay on both videos & pause/clean up timers on unmount
  useEffect(() => {
    const introEl = introVideoRef.current;
    const loopEl = loopVideoRef.current;

    if (introEl) {
      introEl.play().catch(() => {
        // If autoplay is restricted, ensure user can still proceed cleanly
        if (!readyMarkedRef.current) {
          readyMarkedRef.current = true;
          setIsReadyToEnter(true);
        }
      });
    }
    if (loopEl) {
      loopEl.play().catch(() => {
        // Silent fallback if browser restricts playback
      });
    }

    // Safety fallback so slow networks never lock visitors out of the site
    fallbackTimerRef.current = setTimeout(() => {
      if (!readyMarkedRef.current) {
        readyMarkedRef.current = true;
        setIsReadyToEnter(true);
      }
    }, 15000);

    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      if (glowTimerRef.current) clearTimeout(glowTimerRef.current);
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
      if (introEl) introEl.pause();
      if (loopEl) loopEl.pause();
    };
  }, []);

  const handleIntroTimeUpdate = useCallback(() => {
    if (readyMarkedRef.current) return;
    const video = introVideoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;

    // Reveal full glowing ENTER CTA right as the twin-revolver end pose opens (~13.4s of 17.5s)
    if (video.currentTime >= Math.max(0, video.duration - 4.0)) {
      readyMarkedRef.current = true;
      setIsReadyToEnter(true);
    }
  }, []);

  const handleIntroEnded = useCallback(() => {
    const video = introVideoRef.current;
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      // Hold cleanly on the final gun pose without flashing or jumping back to frame 0
      video.pause();
    }
    if (!readyMarkedRef.current) {
      readyMarkedRef.current = true;
      setIsReadyToEnter(true);
    }
    setIsHoldingPose(true);
  }, []);

  const handleIntroError = useCallback(() => {
    if (!readyMarkedRef.current) {
      readyMarkedRef.current = true;
      setIsReadyToEnter(true);
    }
  }, []);

  // Light, damped GPU tap/click jolt with brief glow pulse (zero remount or playback interruption)
  const handleTapJolt = useCallback(() => {
    if (isExiting || prefersReducedMotion) return;
    joltDirRef.current = joltDirRef.current === 1 ? -1 : 1;
    const dir = joltDirRef.current;

    joltControls.stop();
    joltControls.start({
      x: [0, -7 * dir, 5.5 * dir, -3.5 * dir, 2 * dir, -0.8 * dir, 0],
      rotate: [0, -1.5 * dir, 1.2 * dir, -0.75 * dir, 0.35 * dir, 0],
      scale: [1, 1.028, 0.992, 1.009, 1],
      transition: {
        duration: 0.48,
        ease: [0.22, 1, 0.36, 1],
      },
    });

    setIsGlowPulsing(true);
    if (glowTimerRef.current) clearTimeout(glowTimerRef.current);
    glowTimerRef.current = setTimeout(() => {
      setIsGlowPulsing(false);
    }, 420);
  }, [isExiting, prefersReducedMotion, joltControls]);

  const handleDismiss = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    exitTimerRef.current = setTimeout(() => {
      introVideoRef.current?.pause();
      loopVideoRef.current?.pause();
      onEnter();
    }, 340);
  }, [isExiting, onEnter]);

  // Allow Enter key once CTA is prominent
  useEffect(() => {
    if (!isReadyToEnter || isExiting) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleDismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isReadyToEnter, isExiting, handleDismiss]);

  return (
    <motion.section
      id="intro-gate-screen"
      aria-label="Cinematic Intro Gate"
      initial={{ opacity: 0 }}
      animate={isExiting ? { opacity: 0, scale: 1.025 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-0 z-50 w-full h-full min-h-[100dvh] bg-[#000000] overflow-hidden flex flex-col items-center justify-between px-4 sm:px-8 pt-6 pb-8 sm:pt-8 sm:pb-10 select-none ${
        isExiting ? 'pointer-events-none' : ''
      }`}
    >
      {/* Top breathing spacer */}
      <div className="h-2 shrink-0" aria-hidden="true" />

      {/* PRIMARY INTERACTIVE INTRO ANIMATION (12885.mp4) */}
      <div className="relative flex-1 w-full max-w-5xl flex items-center justify-center min-h-0">
        {/* Soft Pre-Faded Ambient Halo (pure opacity pulse during hold/tap, no heavy CSS blur) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute w-[min(88vw,680px)] aspect-[16/9] rounded-full transition-opacity duration-300 ${
            isHoldingPose && !prefersReducedMotion ? 'intro-aura-pulse' : ''
          }`}
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(34,211,238,0.16) 0%, rgba(56,189,248,0.06) 44%, transparent 74%)',
            opacity: isGlowPulsing ? 0.95 : isHoldingPose ? undefined : 0.28,
          }}
        />

        {/* Interactive Tap/Click Container */}
        <div
          id="intro-gate-video-trigger"
          role="button"
          tabIndex={0}
          aria-label="Tap intro animation"
          onClick={handleTapJolt}
          onKeyDown={(e) => {
            if (e.key === ' ') {
              e.preventDefault();
              handleTapJolt();
            }
          }}
          className="relative w-full max-w-4xl aspect-video cursor-pointer pointer-events-auto touch-manipulation rounded-2xl overflow-hidden bg-black focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400/50"
        >
          {/* Outer Tap-Jolt Layer (imperative GPU micro-oscillation, zero video remount) */}
          <motion.div
            animate={joltControls}
            className="w-full h-full will-change-transform"
          >
            {/* Inner Held-Pose Breathing Loop Layer (GPU translate3d/scale/rotate) */}
            <div
              className={`w-full h-full ${
                isHoldingPose && !prefersReducedMotion ? 'intro-gun-breathe' : ''
              }`}
            >
              <video
                ref={introVideoRef}
                id="intro-gate-primary-video"
                src={INTRO_ANIMATION_SRC}
                muted
                playsInline
                autoPlay
                preload="auto"
                onCanPlay={() => setIntroLoaded(true)}
                onLoadedData={() => setIntroLoaded(true)}
                onTimeUpdate={handleIntroTimeUpdate}
                onEnded={handleIntroEnded}
                onError={handleIntroError}
                className={`w-full h-full object-contain pointer-events-none select-none transition-opacity duration-500 ${
                  introLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          </motion.div>

          {/* Subtle Tap Glow Pulse Ring (opacity-only, zero blur thrash) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl border transition-opacity duration-300"
            style={{
              borderColor: 'rgba(103, 232, 249, 0.55)',
              boxShadow: 'inset 0 0 28px rgba(34, 211, 238, 0.32), 0 0 24px rgba(34, 211, 238, 0.25)',
              opacity: isGlowPulsing ? 1 : 0,
            }}
          />

          {/* Soft Edge Vignette Blending Video Seamlessly into Pure Black */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 88% 82% at 50% 50%, transparent 62%, rgba(0,0,0,0.62) 88%, #000000 100%)',
            }}
          />
        </div>
      </div>

      {/* LOWER COMPANION LOOPING LOGIN ANIMATION (12904.mp4) + GLOWING ENTER EXIT */}
      <div className="relative z-10 w-full flex flex-col items-center justify-end gap-3 sm:gap-4 shrink-0 pt-2">
        {/* Seamless Non-Stop Infinity Loop Video */}
        <div
          id="intro-gate-loop-container"
          aria-hidden="true"
          className="relative w-32 sm:w-40 md:w-44 aspect-[4/3] pointer-events-none select-none overflow-hidden"
        >
          <video
            ref={loopVideoRef}
            id="intro-gate-loop-video"
            src={LOOPING_LOGIN_SRC}
            muted
            playsInline
            autoPlay
            loop
            preload="auto"
            className="w-full h-full object-contain mix-blend-screen"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,0.7) 84%, #000000 100%)',
            }}
          />
        </div>

        {/* Glowing NEXT / ENTER Button */}
        <motion.button
          id="intro-gate-enter-btn"
          type="button"
          onClick={handleDismiss}
          aria-label="Continue to Creator Showcase"
          initial={false}
          animate={
            isReadyToEnter
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0.42, scale: 0.96, y: 4 }
          }
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative group rounded-full p-[1px] min-h-[46px] min-w-[176px] sm:min-w-[196px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black touch-manipulation"
        >
          <span
            aria-hidden="true"
            className={`absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 transition-opacity duration-500 ${
              isReadyToEnter ? 'opacity-90 group-hover:opacity-100' : 'opacity-40'
            }`}
          />
          {isReadyToEnter && (
            <span
              aria-hidden="true"
              className="absolute -inset-2 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(34,211,238,0.34) 0%, transparent 72%)',
              }}
            />
          )}
          <span className="liquid-glass-pill relative w-full min-h-[46px] px-7 py-2.5 rounded-full flex items-center justify-center gap-2.5 text-sm sm:text-[15px] font-semibold tracking-[0.18em] uppercase text-white">
            <span
              aria-hidden="true"
              className="liquid-glass-idle-sheen absolute inset-0 rounded-full pointer-events-none"
            />
            <span className="relative z-10 text-cyan-50 group-hover:text-white transition-colors duration-150">
              Next
            </span>
            <ArrowRight className="relative z-10 w-4 h-4 text-cyan-300 group-hover:translate-x-1 transition-transform duration-150" />
          </span>
        </motion.button>
      </div>
    </motion.section>
  );
}
