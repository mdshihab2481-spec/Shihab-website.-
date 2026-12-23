import { useEffect, useRef, useState, memo } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

const HERO_ARTWORK_SRC = '/hero-spiderman-hud.png';

const MAX_TRANSLATE_PX = 20;
const MAX_TILT_DEG = 4;
const GYRO_TILT_RANGE_DEG = 22;

const PARALLAX_SPRING = {
  stiffness: 180,
  damping: 24,
  mass: 0.45,
  restDelta: 0.01,
};

interface HeroHudBackgroundProps {
  isActive?: boolean;
}

interface DeviceOrientationEventWithPermission extends DeviceOrientationEvent {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export const HeroHudBackground = memo(function HeroHudBackground({
  isActive = true,
}: HeroHudBackgroundProps) {
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Zero-re-render GPU-composited parallax motion values
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const smoothX = useSpring(rawX, PARALLAX_SPRING);
  const smoothY = useSpring(rawY, PARALLAX_SPRING);
  const smoothRotateX = useSpring(rawRotateX, PARALLAX_SPRING);
  const smoothRotateY = useSpring(rawRotateY, PARALLAX_SPRING);

  const gyroActiveRef = useRef(false);
  const baseOrientationRef = useRef<{ beta: number; gamma: number } | null>(null);
  const permissionRequestedRef = useRef(false);
  const orientationBoundRef = useRef(false);
  const touchOriginRef = useRef<{ x: number; y: number } | null>(null);
  const touchAxisRef = useRef<'undecided' | 'horizontal' | 'vertical'>('undecided');

  // Track prefers-reduced-motion changes dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Unified Gyroscope (DeviceOrientation) + Touch/Pointer 3D Parallax Controller
  useEffect(() => {
    const resetToCenter = () => {
      rawX.set(0);
      rawY.set(0);
      rawRotateX.set(0);
      rawRotateY.set(0);
    };

    if (!isActive || prefersReducedMotion) {
      resetToCenter();
      baseOrientationRef.current = null;
      touchOriginRef.current = null;
      touchAxisRef.current = 'undecided';
      return;
    }

    const applyNormalized = (nx: number, ny: number) => {
      const cx = clamp(nx, -1, 1);
      const cy = clamp(ny, -1, 1);
      rawX.set(cx * MAX_TRANSLATE_PX);
      rawY.set(cy * MAX_TRANSLATE_PX);
      rawRotateY.set(-cx * MAX_TILT_DEG);
      rawRotateX.set(cy * MAX_TILT_DEG);
    };

    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta === null || e.gamma === null) return;
      if (!Number.isFinite(e.beta) || !Number.isFinite(e.gamma)) return;

      // Calibrate neutral holding posture on the first valid sensor reading
      if (!baseOrientationRef.current) {
        baseOrientationRef.current = {
          beta: clamp(e.beta, 15, 75),
          gamma: clamp(e.gamma, -15, 15),
        };
      }

      const deltaGamma = e.gamma - baseOrientationRef.current.gamma;
      const deltaBeta = e.beta - baseOrientationRef.current.beta;

      // Confirm genuine gyroscope stream before disabling touch fallback
      if (Math.abs(deltaGamma) > 0.25 || Math.abs(deltaBeta) > 0.25) {
        gyroActiveRef.current = true;
      }

      const normX = clamp(deltaGamma / GYRO_TILT_RANGE_DEG, -1, 1);
      const normY = clamp(deltaBeta / GYRO_TILT_RANGE_DEG, -1, 1);
      applyNormalized(normX, normY);
    };

    const attachOrientationListener = () => {
      if (orientationBoundRef.current) return;
      orientationBoundRef.current = true;
      window.addEventListener('deviceorientation', handleDeviceOrientation, {
        passive: true,
      });
    };

    const removeOrientationListener = () => {
      if (!orientationBoundRef.current) return;
      orientationBoundRef.current = false;
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
    };

    // Safely handle iOS 13+ permission without blocking the UI
    let cleanupGestureListener: (() => void) | null = null;
    if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
      const OrientationCtor =
        window.DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission;
      if (typeof OrientationCtor?.requestPermission === 'function') {
        const requestOnFirstGesture = () => {
          if (permissionRequestedRef.current) return;
          permissionRequestedRef.current = true;
          OrientationCtor.requestPermission?.()
            .then((result) => {
              if (result === 'granted') {
                attachOrientationListener();
              }
            })
            .catch(() => {
              // Permission denied or unavailable — pointer/touch fallback remains active
            });
        };
        window.addEventListener('touchend', requestOnFirstGesture, {
          once: true,
          passive: true,
        });
        window.addEventListener('click', requestOnFirstGesture, {
          once: true,
          passive: true,
        });
        cleanupGestureListener = () => {
          window.removeEventListener('touchend', requestOnFirstGesture);
          window.removeEventListener('click', requestOnFirstGesture);
        };
      } else {
        attachOrientationListener();
      }
    }

    // Desktop mouse pointer parallax (inverted slightly for window-depth illusion)
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const normX = -((e.clientX / vw) * 2 - 1);
      const normY = -((e.clientY / vh) * 2 - 1);
      applyNormalized(normX, normY);
    };

    const handlePointerLeave = () => {
      if (!gyroActiveRef.current) {
        resetToCenter();
      }
    };

    // Touch fallback with vertical scroll disambiguation when gyro isn't active
    const handleTouchStart = (e: TouchEvent) => {
      if (gyroActiveRef.current || e.touches.length === 0) return;
      const touch = e.touches[0];
      touchOriginRef.current = { x: touch.clientX, y: touch.clientY };
      touchAxisRef.current = 'undecided';
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (gyroActiveRef.current || e.touches.length === 0) return;
      const touch = e.touches[0];

      if (touchAxisRef.current === 'undecided' && touchOriginRef.current) {
        const dx = Math.abs(touch.clientX - touchOriginRef.current.x);
        const dy = Math.abs(touch.clientY - touchOriginRef.current.y);
        if (dx > 5 || dy > 5) {
          touchAxisRef.current = dy > dx * 1.3 ? 'vertical' : 'horizontal';
        }
      }

      if (touchAxisRef.current === 'vertical') return;

      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const normX = -((touch.clientX / vw) * 2 - 1);
      const normY = -((touch.clientY / vh) * 2 - 1);
      applyNormalized(normX, normY);
    };

    const handleTouchEnd = () => {
      touchOriginRef.current = null;
      touchAxisRef.current = 'undecided';
      if (!gyroActiveRef.current) {
        resetToCenter();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    return () => {
      removeOrientationListener();
      cleanupGestureListener?.();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [isActive, prefersReducedMotion, rawX, rawY, rawRotateX, rawRotateY]);

  return (
    <div
      id="hero-hud-bg-root"
      aria-hidden="true"
      className="fixed inset-0 z-0 w-full h-full overflow-hidden bg-[#040914] pointer-events-none select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Overscanned GPU-Composited Parallax Artwork Layer (zero empty edges during tilt/drag) */}
      <motion.div
        id="hero-hud-parallax-layer"
        className="w-full h-full will-change-transform origin-center"
        style={{
          x: smoothX,
          y: smoothY,
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          scale: 1.14,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Continuous Subtle Ambient 3D Float/Breathe Layer */}
        <div
          id="hero-hud-ambient-layer"
          className={`w-full h-full ${
            isActive && !prefersReducedMotion ? 'hero-ambient-3d' : 'hero-ambient-3d-paused'
          }`}
        >
          <img
            id="hero-spiderman-hud-image"
            src={HERO_ARTWORK_SRC}
            alt="Cyber HUD Spider-Man Blueprint Artwork"
            decoding="async"
            fetchPriority="high"
            onLoad={() => setIsImageLoaded(true)}
            className={`w-full h-full object-cover object-center lg:object-[50%_36%] pointer-events-none select-none transition-opacity duration-500 ${
              isImageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </motion.div>

      {/* Multi-Stop Dark Readability Gradient Overlay */}
      <div
        id="hero-hud-gradient-overlay"
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-[#040914]/75 via-[#040914]/50 to-[#040914]/85"
      />

      {/* Soft Radial Center Scrim & Edge Vignette */}
      <div
        id="hero-hud-radial-scrim"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 48%, rgba(4, 9, 20, 0.18) 0%, rgba(4, 9, 20, 0.54) 68%, rgba(4, 9, 20, 0.88) 100%)',
        }}
      />

      {/* Directional Left Reading Scrim on Tablet/Desktop for Crisp Hero Typography */}
      <div
        id="hero-hud-left-scrim"
        className="hidden md:block absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, rgba(4, 9, 20, 0.68) 0%, rgba(4, 9, 20, 0.36) 40%, transparent 72%)',
        }}
      />

      {/* Subtle Ambient Vertical Motto on Right Edge */}
      <div
        id="bg-right-vertical-motto"
        className="absolute top-1/2 -translate-y-1/2 right-6 md:right-10 pointer-events-none z-[2] select-none hidden sm:flex flex-col items-center gap-6 opacity-35"
      >
        <span className="w-[1px] h-12 bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent" />
        <div className="flex flex-col gap-5 text-[9px] md:text-[10px] font-mono tracking-[0.35em] text-cyan-300 uppercase font-medium">
          <span>DREAM</span>
          <span>BUILD</span>
          <span>CREATE</span>
          <span>REPEAT</span>
        </div>
        <span className="w-[1px] h-12 bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent" />
      </div>
    </div>
  );
});
