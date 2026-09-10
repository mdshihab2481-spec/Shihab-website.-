import { useEffect, useRef, useState, useCallback } from 'react';

// Video source URL explicitly specified
const VIDEO_PRIMARY_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4';
const VIDEO_FALLBACK_URL = '/hero_video_h264.mp4';

const SENSITIVITY = 0.8;

interface BackgroundVideoProps {
  onVideoReady?: () => void;
}

const MICRO_TYPO_WORDS = ['ANONYMOUS', 'SHIHAB PR'];

const MICRO_TYPO_POSITIONS = [
  { top: '22%', left: '16%', transform: 'rotate(-2deg)' },
  { top: '34%', right: '8%', transform: 'rotate(0deg)' },
  { top: '26%', right: '22%', transform: 'rotate(2deg)' },
  { top: '68%', left: '24%', transform: 'rotate(-1deg)' },
  { top: '16%', left: '38%', transform: 'rotate(0deg)' },
];

export function BackgroundVideo({ onVideoReady }: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoSrc, setVideoSrc] = useState(VIDEO_PRIMARY_URL);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Mouse scrub state refs
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);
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

  // Perform seek if not already seeking, preventing seek flooding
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
      // Seek is currently in progress, targetTimeRef is queued and will execute on 'seeked'
      return;
    }
    isSeekingRef.current = false;

    const target = targetTimeRef.current;
    if (Math.abs(video.currentTime - target) > 0.005) {
      isSeekingRef.current = true;
      try {
        video.currentTime = target;
      } catch {
        isSeekingRef.current = false;
      }
    }
  }, []);

  // onSeeked handler: queues the next seek if targetTime has moved during previous seek
  const handleSeeked = useCallback(() => {
    isSeekingRef.current = false;
    const video = videoRef.current;
    const dur =
      Number.isFinite(durationRef.current) && durationRef.current > 0
        ? durationRef.current
        : video && Number.isFinite(video.duration) && video.duration > 0
        ? video.duration
        : 0;
    if (!video || !dur || dur <= 0) return;

    if (Math.abs(video.currentTime - targetTimeRef.current) > 0.005) {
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

  // Handle window mouse movement for scrubbing
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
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
      if (!video || !duration || duration <= 0) return;

      const currentX = e.clientX;

      // Track prevX
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }

      // Compute delta = currentX - prevX
      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;

      if (delta === 0) return;

      // Convert movement into a video time offset using:
      // (delta / window.innerWidth) * SENSITIVITY * video.duration
      const timeOffset = (delta / window.innerWidth) * SENSITIVITY * duration;

      // Clamp targetTime between 0 and video.duration
      const newTarget = Math.max(0, Math.min(duration, targetTimeRef.current + timeOffset));
      targetTimeRef.current = newTarget;

      // Seek through the video
      performSeek();
    };

    const handleMouseLeave = () => {
      prevXRef.current = null;
    };

    // Touch support for mobile devices
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        prevXRef.current = e.touches[0].clientX;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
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
      if (!video || !duration || duration <= 0 || e.touches.length === 0) return;

      const currentX = e.touches[0].clientX;
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }

      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;

      const timeOffset = (delta / window.innerWidth) * SENSITIVITY * duration;
      const newTarget = Math.max(0, Math.min(duration, targetTimeRef.current + timeOffset));
      targetTimeRef.current = newTarget;

      performSeek();
    };

    const handleTouchEnd = () => {
      prevXRef.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [performSeek]);

  // Initial video setup: Ensure not autoplaying, preloaded
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }
  }, [handleLoadedMetadata]);

  // Micro-Typography cycle: appear -> slow move forward -> softly fade -> reappear elsewhere
  useEffect(() => {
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
        }, 150);
      }, 1200);
    }, 6000);

    return () => {
      clearInterval(cycleInterval);
      clearTimeout(enterTimeout);
      clearTimeout(visibleTimeout);
    };
  }, []);

  const currentPos = MICRO_TYPO_POSITIONS[posIndex];
  const currentWord = MICRO_TYPO_WORDS[wordIndex];

  return (
    <>
      {/* 
        A full-screen <video> element:
        position: fixed; inset: 0; z-index: 0; object-fit: cover; object-position: 70% center;
        muted, playsInline, preload="auto". Does NOT autoplay.
      */}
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
        className={`fixed inset-0 w-full h-full object-cover z-0 transition-opacity duration-700 select-none pointer-events-none ${
          isVideoLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          objectFit: 'cover',
          objectPosition: '70% center',
          filter: 'contrast(1.03) brightness(1.02) saturate(1.05)',
        }}
      />

      {/* ATMOSPHERIC HUD & CINEMATIC LAYERS (z-index above video, non-blocking) */}
      <div
        id="hero-background-effects"
        className="fixed inset-0 w-full h-full overflow-hidden select-none pointer-events-none z-[1] bg-transparent"
        style={{ isolation: 'isolate' }}
      >
        {/* Cinematic Gradient Mask: Protects left-side text legibility while keeping character 100% crisp on the right */}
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

        {/* Soft Ambient Neon Glow Accent in Top-Right */}
        <div
          id="bg-neon-glow-accent"
          className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full opacity-20 blur-[130px] pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(6, 182, 212, 0.5) 0%, rgba(59, 130, 246, 0.2) 50%, transparent 75%)',
          }}
          aria-hidden="true"
        />

        {/* Dynamic Background Micro-Typography Engine ("ANONYMOUS" & "SHIHAB PR") */}
        <div
          id="bg-micro-typography"
          className="absolute pointer-events-none z-[2] select-none font-mono font-black tracking-[0.45em] sm:tracking-[0.6em] uppercase text-cyan-200/40 text-xl sm:text-2xl md:text-3xl lg:text-4xl transition-all duration-1000 ease-out"
          style={{
            ...currentPos,
            opacity:
              typoAnimPhase === 'visible' ? 0.22 : typoAnimPhase === 'enter' ? 0.05 : 0,
            transform: `${currentPos.transform} scale(${
              typoAnimPhase === 'visible' ? 1.05 : typoAnimPhase === 'enter' ? 0.96 : 1.12
            })`,
            filter:
              typoAnimPhase === 'visible'
                ? 'blur(0.5px) drop-shadow(0 0 16px rgba(6,182,212,0.35))'
                : 'blur(4px)',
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

        {/* Subtle Interactive Scrub Guidance Badge in Bottom Right / Center */}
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
}
