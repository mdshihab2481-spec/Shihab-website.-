import { useEffect, useRef, useState, useCallback, memo } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

// Video source URL explicitly specified
const VIDEO_PRIMARY_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4';
const VIDEO_FALLBACK_URL = '/hero_video_h264.mp4';

const SENSITIVITY = 0.8;
const PARALLAX_SPRING = {
  stiffness: 420,
  damping: 36,
  mass: 0.35,
  restDelta: 0.01,
};

interface BackgroundVideoProps {
  onVideoReady?: () => void;
  isActive?: boolean;
}

const MICRO_TYPO_WORDS = ['ANONYMOUS', 'SHIHAB PR'];

const MICRO_TYPO_POSITIONS = [
  { top: '22%', left: '16%', baseRotate: -2 },
  { top: '34%', right: '8%', baseRotate: 0 },
  { top: '26%', right: '22%', baseRotate: 2 },
  { top: '68%', left: '24%', baseRotate: -1 },
  { top: '16%', left: '38%', baseRotate: 0 },
];

export const BackgroundVideo = memo(function BackgroundVideo({
  onVideoReady,
  isActive = true,
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoSrc, setVideoSrc] = useState(VIDEO_PRIMARY_URL);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Instant GPU-composited pointer/touch spatial tracking (zero React re-renders)
  const rawParallaxX = useMotionValue(0);
  const rawParallaxY = useMotionValue(0);
  const parallaxX = useSpring(rawParallaxX, PARALLAX_SPRING);
  const parallaxY = useSpring(rawParallaxY, PARALLAX_SPRING);

  // Scrub state refs
  const prevXRef = useRef<number | null>(null);
  const touchOriginRef = useRef<{ x: number; y: number } | null>(null);
  const touchAxisRef = useRef<'undecided' | 'horizontal' | 'vertical'>('undecided');
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
  const seekWatchdogRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seekRafRef = useRef<number | null>(null);
  const durationRef = useRef<number>(0);

  // Micro-Typography cycling state
  const [wordIndex, setWordIndex] = useState(0);
  const [posIndex, setPosIndex] = useState(0);
  const [typoAnimPhase, setTypoAnimPhase] = useState<'enter' | 'visible' | 'exit'>('visible');

  // Fallback to local high-compatibility video if CDN fails
  const handleVideoError = useCallback(() => {
    if (videoSrc !== VIDEO_FALLBACK_URL) {
      setVideoSrc(VIDEO_FALLBACK_URL);
    }
  }, [videoSrc]);

  // Execute seek safely without flooding mobile hardware video decoders
  const performSeek = useCallback(() => {
    const video = videoRef.current;
    const dur =
      Number.isFinite(durationRef.current) && durationRef.current > 0
        ? durationRef.current
        : video && Number.isFinite(video.duration) && video.duration > 0
        ? video.duration
        : 0;
    if (!video || !dur || dur <= 0) return;

    if (isSeekingRef.current && video.seeking) {
      return;
    }
    isSeekingRef.current = false;

    const target = targetTimeRef.current;
    if (Math.abs(video.currentTime - target) > 0.014) {
      isSeekingRef.current = true;
      if (seekWatchdogRef.current) {
        clearTimeout(seekWatchdogRef.current);
      }
      // Safety reset so rapid direction changes never get blocked waiting on a stalled seek
      seekWatchdogRef.current = setTimeout(() => {
        isSeekingRef.current = false;
      }, 130);

      try {
        video.currentTime = target;
      } catch {
        isSeekingRef.current = false;
      }
    }
  }, []);

  const scheduleSeek = useCallback(() => {
    if (seekRafRef.current !== null) return;
    seekRafRef.current = requestAnimationFrame(() => {
      seekRafRef.current = null;
      performSeek();
    });
  }, [performSeek]);

  // onSeeked handler: chains next queued scrub frame immediately
  const handleSeeked = useCallback(() => {
    isSeekingRef.current = false;
    if (seekWatchdogRef.current) {
      clearTimeout(seekWatchdogRef.current);
      seekWatchdogRef.current = null;
    }
    const video = videoRef.current;
    const dur =
      Number.isFinite(durationRef.current) && durationRef.current > 0
        ? durationRef.current
        : video && Number.isFinite(video.duration) && video.duration > 0
        ? video.duration
        : 0;
    if (!video || !dur || dur <= 0) return;

    if (Math.abs(video.currentTime - targetTimeRef.current) > 0.014) {
      performSeek();
    }
  }, [performSeek]);

  // Video metadata loading & initial frame setup
  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
    if (dur > 0) {
      durationRef.current = dur;
    }
    video.pause();
    setIsVideoLoaded(true);
    onVideoReady?.();
  }, [onVideoReady]);

  // Interactive pointer & touch responsiveness (paused when sub-pages cover Hero)
  useEffect(() => {
    if (!isActive) {
      prevXRef.current = null;
      touchOriginRef.current = null;
      touchAxisRef.current = 'undecided';
      rawParallaxX.set(0);
      rawParallaxY.set(0);
      return;
    }

    const getDuration = () => {
      const video = videoRef.current;
      const duration =
        Number.isFinite(durationRef.current) && durationRef.current > 0
          ? durationRef.current
          : video && Number.isFinite(video.duration) && video.duration > 0
          ? video.duration
          : 0;
      if (duration > 0 && (!durationRef.current || durationRef.current <= 0)) {
        durationRef.current = duration;
      }
      return { video, duration };
    };

    const handlePointerMove = (e: PointerEvent) => {
      // Touch is handled by dedicated axis-locked touch handlers below
      if (e.pointerType === 'touch') return;

      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const normX = (e.clientX / vw) * 2 - 1;
      const normY = (e.clientY / vh) * 2 - 1;

      rawParallaxX.set(-normX * 14);
      rawParallaxY.set(-normY * 9);

      const { video, duration } = getDuration();
      if (!video || !duration || duration <= 0) return;

      const currentX = e.clientX;
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }

      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;
      if (delta === 0) return;

      const timeOffset = (delta / vw) * SENSITIVITY * duration;
      targetTimeRef.current = Math.max(0, Math.min(duration, targetTimeRef.current + timeOffset));
      scheduleSeek();
    };

    const handlePointerLeave = () => {
      prevXRef.current = null;
      rawParallaxX.set(0);
      rawParallaxY.set(0);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      prevXRef.current = touch.clientX;
      touchOriginRef.current = { x: touch.clientX, y: touch.clientY };
      touchAxisRef.current = 'undecided';

      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const normX = (touch.clientX / vw) * 2 - 1;
      const normY = (touch.clientY / vh) * 2 - 1;
      rawParallaxX.set(-normX * 10);
      rawParallaxY.set(-normY * 6);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];

      // Determine swipe axis early so vertical scrolling on mobile is 100% uncontested
      if (touchAxisRef.current === 'undecided' && touchOriginRef.current) {
        const dx = Math.abs(touch.clientX - touchOriginRef.current.x);
        const dy = Math.abs(touch.clientY - touchOriginRef.current.y);
        if (dx > 6 || dy > 6) {
          touchAxisRef.current = dy > dx * 1.15 ? 'vertical' : 'horizontal';
        }
      }

      if (touchAxisRef.current === 'vertical') {
        return;
      }

      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const normX = (touch.clientX / vw) * 2 - 1;
      const normY = (touch.clientY / vh) * 2 - 1;

      rawParallaxX.set(-normX * 12);
      rawParallaxY.set(-normY * 7);

      const { video, duration } = getDuration();
      if (!video || !duration || duration <= 0) return;

      const currentX = touch.clientX;
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }

      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;
      if (delta === 0) return;

      const timeOffset = (delta / vw) * SENSITIVITY * duration;
      targetTimeRef.current = Math.max(0, Math.min(duration, targetTimeRef.current + timeOffset));
      scheduleSeek();
    };

    const handleTouchEnd = () => {
      prevXRef.current = null;
      touchOriginRef.current = null;
      touchAxisRef.current = 'undecided';
      rawParallaxX.set(0);
      rawParallaxY.set(0);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      if (seekRafRef.current !== null) {
        cancelAnimationFrame(seekRafRef.current);
        seekRafRef.current = null;
      }
      if (seekWatchdogRef.current) {
        clearTimeout(seekWatchdogRef.current);
        seekWatchdogRef.current = null;
      }
    };
  }, [isActive, rawParallaxX, rawParallaxY, scheduleSeek]);

  // Initial video setup: Ensure not autoplaying, preloaded
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }
  }, [handleLoadedMetadata]);

  // Micro-Typography cycle (paused when sub-pages cover Hero)
  useEffect(() => {
    if (!isActive) return;

    let enterTimeout: ReturnType<typeof setTimeout>;
    let visibleTimeout: ReturnType<typeof setTimeout>;

    const cycleInterval = setInterval(() => {
      setTypoAnimPhase('exit');

      enterTimeout = setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % MICRO_TYPO_WORDS.length);
        setPosIndex((prev) => (prev + 1) % MICRO_TYPO_POSITIONS.length);
        setTypoAnimPhase('enter');

        visibleTimeout = setTimeout(() => {
          setTypoAnimPhase('visible');
        }, 80);
      }, 650);
    }, 6000);

    return () => {
      clearInterval(cycleInterval);
      clearTimeout(enterTimeout);
      clearTimeout(visibleTimeout);
    };
  }, [isActive]);

  const currentPos = MICRO_TYPO_POSITIONS[posIndex];
  const currentWord = MICRO_TYPO_WORDS[wordIndex];
  const currentScale =
    typoAnimPhase === 'visible' ? 1.04 : typoAnimPhase === 'enter' ? 0.96 : 1.09;

  return (
    <>
      {/* GPU-composited wrapper enabling immediate spatial response on pointer/touch */}
      <motion.div
        className="fixed inset-0 z-0 pointer-events-none will-change-transform"
        style={{
          x: parallaxX,
          y: parallaxY,
          scale: 1.035,
        }}
      >
        <video
          id="hero-scrub-video"
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          src={videoSrc}
          onError={handleVideoError}
          onLoadedMetadata={handleLoadedMetadata}
          onLoadedData={handleLoadedMetadata}
          onCanPlay={handleLoadedMetadata}
          onSeeked={handleSeeked}
          className={`w-full h-full object-cover transition-opacity duration-500 select-none pointer-events-none ${
            isVideoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            objectFit: 'cover',
            objectPosition: '70% center',
          }}
        />
      </motion.div>

      {/* ATMOSPHERIC HUD & CINEMATIC LAYERS (z-index above video, non-blocking) */}
      <div
        id="hero-background-effects"
        className="fixed inset-0 w-full h-full overflow-hidden select-none pointer-events-none z-[1] bg-transparent"
        style={{ isolation: 'isolate' }}
      >
        {/* Cinematic Gradient Mask: Protects left-side text legibility while keeping character crisp on the right */}
        <div
          id="bg-left-cinematic-vignette"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, rgba(2, 6, 23, 0.88) 0%, rgba(2, 6, 23, 0.65) 32%, rgba(2, 6, 23, 0.18) 55%, transparent 75%)',
          }}
          aria-hidden="true"
        />

        {/* Top & Bottom Ambient Vignette to frame the cinematic view */}
        <div
          id="bg-vertical-vignette"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, rgba(2, 6, 23, 0.75) 0%, transparent 15%, transparent 82%, rgba(2, 6, 23, 0.85) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Subtle Cybernetic Grid Atmosphere */}
        <div
          id="bg-cyber-grid"
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(6, 182, 212, 0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
          aria-hidden="true"
        />

        {/* Pre-faded Radial Ambient Neon Glow Accent in Top-Right (zero CSS filter blur cost) */}
        <div
          id="bg-neon-glow-accent"
          className="absolute -top-28 -right-28 w-[620px] h-[620px] rounded-full opacity-25 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(6, 182, 212, 0.36) 0%, rgba(59, 130, 246, 0.14) 38%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        {/* Dynamic Background Micro-Typography Engine (pure GPU opacity + transform) */}
        <div
          id="bg-micro-typography"
          className="absolute pointer-events-none z-[2] select-none font-mono font-black tracking-[0.45em] sm:tracking-[0.6em] uppercase text-cyan-200/40 text-xl sm:text-2xl md:text-3xl lg:text-4xl transition-[opacity,transform] duration-700 ease-out will-change-transform"
          style={{
            top: currentPos.top,
            left: currentPos.left,
            right: currentPos.right,
            opacity:
              typoAnimPhase === 'visible' ? 0.22 : typoAnimPhase === 'enter' ? 0.05 : 0,
            transform: `translate3d(0, 0, 0) rotate(${currentPos.baseRotate}deg) scale(${currentScale})`,
            textShadow: '0 0 18px rgba(6, 182, 212, 0.35)',
          }}
          aria-hidden="true"
        >
          {currentWord}
        </div>

        {/* Right-Side Vertical Micro-Typography ("DREAM // BUILD // CREATE // REPEAT") */}
        <div
          id="bg-right-vertical-motto"
          className="absolute top-1/2 -translate-y-1/2 right-6 md:right-10 pointer-events-none z-[2] select-none hidden sm:flex flex-col items-center gap-6 opacity-35"
        >
          <span className="w-[1px] h-12 bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent" />
          <div className="flex flex-col gap-5 text-[9px] md:text-[10px] font-mono tracking-[0.35em] text-cyan-300 uppercase font-medium">
            <span className="hover:text-cyan-200 transition-colors">DREAM</span>
            <span className="hover:text-cyan-200 transition-colors">BUILD</span>
            <span className="hover:text-cyan-200 transition-colors">CREATE</span>
            <span className="hover:text-cyan-200 transition-colors">REPEAT</span>
          </div>
          <span className="w-[1px] h-12 bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent" />
        </div>

        {/* Subtle Interactive Scrub Guidance Badge */}
        <div
          id="hero-scrub-hint"
          className="absolute bottom-6 right-8 pointer-events-none z-[2] hidden lg:flex items-center gap-2.5 text-[10px] font-mono tracking-[0.25em] text-cyan-400/50 uppercase select-none"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60 animate-ping" />
          <span>Move mouse ↔ to scrub video</span>
        </div>
      </div>
    </>
  );
});
