import { useEffect, useState, useRef, useCallback, memo } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const HUD_PHRASES = [
  'SHIHAB',
  'Anonymous',
  'Cyber security',
  'Network 404',
  'Network error',
] as const;

type HudTone = 'cyan' | 'red';

interface SpawnSlot {
  id: string;
  positionClass: string;
  tone: HudTone;
  driftX: number;
  tiltY: number;
  tiltX: number;
}

// Mid/outer zone anchors carefully clear of the central Hero heading & action buttons
const SPAWN_SLOTS: readonly SpawnSlot[] = [
  {
    id: 'upper-right',
    positionClass: 'top-[13%] right-[6%] md:top-[19%] md:right-[11%]',
    tone: 'cyan',
    driftX: -10,
    tiltY: -12,
    tiltX: 6,
  },
  {
    id: 'lower-right',
    positionClass: 'top-[83%] right-[7%] md:top-[64%] md:right-[14%]',
    tone: 'red',
    driftX: 10,
    tiltY: -10,
    tiltX: -5,
  },
  {
    id: 'upper-mid',
    positionClass: 'top-[18%] left-[7%] md:top-[16%] md:left-[56%]',
    tone: 'cyan',
    driftX: 8,
    tiltY: 8,
    tiltX: 5,
  },
  {
    id: 'mid-right',
    positionClass: 'top-[25%] right-[5%] md:top-[41%] md:right-[10%]',
    tone: 'red',
    driftX: -8,
    tiltY: -14,
    tiltX: 4,
  },
  {
    id: 'lower-mid',
    positionClass: 'top-[82%] left-[8%] md:top-[78%] md:right-[24%] md:left-auto',
    tone: 'cyan',
    driftX: 6,
    tiltY: 10,
    tiltX: -4,
  },
] as const;

const PARTICLE_DURATION_MS = 4200;
const SPAWN_INTERVAL_MS = 2750; // Overlaps slightly before previous phrase finishes fading out

interface ActiveHudParticle {
  instanceId: number;
  phrase: (typeof HUD_PHRASES)[number];
  slot: SpawnSlot;
  createdAt: number;
}

interface FloatingTagProps {
  particle: ActiveHudParticle;
  onExpire: (id: number) => void;
}

const FloatingHudTag = memo(function FloatingHudTag({
  particle,
  onExpire,
}: FloatingTagProps) {
  const [tapCount, setTapCount] = useState(0);
  const [isGlowing, setIsGlowing] = useState(false);
  const [joltDir, setJoltDir] = useState<1 | -1>(1);
  const expireTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const glowResetRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    expireTimerRef.current = setTimeout(() => {
      onExpire(particle.instanceId);
    }, PARTICLE_DURATION_MS);

    return () => {
      if (expireTimerRef.current) clearTimeout(expireTimerRef.current);
      if (glowResetRef.current) clearTimeout(glowResetRef.current);
    };
  }, [onExpire, particle.instanceId]);

  const handleInteract = useCallback(() => {
    setJoltDir((prev) => (prev === 1 ? -1 : 1));
    setTapCount((prev) => prev + 1);
    setIsGlowing(true);
    if (glowResetRef.current) clearTimeout(glowResetRef.current);
    glowResetRef.current = setTimeout(() => {
      setIsGlowing(false);
    }, 460);
  }, []);

  const isCyan = particle.slot.tone === 'cyan';

  return (
    <motion.div
      className={`absolute ${particle.slot.positionClass} will-change-transform`}
      style={{ transformStyle: 'preserve-3d' }}
      initial={{
        opacity: 0,
        scale: 0.65,
        z: -160,
        y: 18,
        x: 0,
        rotateY: particle.slot.tiltY,
        rotateX: particle.slot.tiltX,
      }}
      animate={{
        opacity: [0, 0.85, 0.82, 0],
        scale: [0.65, 1.0, 1.05, 1.12],
        z: [-160, 20, 42, 76],
        y: [18, 2, -6, -20],
        x: [0, particle.slot.driftX * 0.4, particle.slot.driftX * 0.85, particle.slot.driftX],
        rotateY: [
          particle.slot.tiltY,
          particle.slot.tiltY * 0.45,
          particle.slot.tiltY * 0.2,
          0,
        ],
        rotateX: [particle.slot.tiltX, particle.slot.tiltX * 0.35, 0, -2],
      }}
      transition={{
        duration: PARTICLE_DURATION_MS / 1000,
        times: [0, 0.28, 0.72, 1],
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.button
        key={tapCount}
        type="button"
        onClick={handleInteract}
        aria-label={particle.phrase}
        initial={
          tapCount > 0
            ? {
                scale: 1,
                rotateZ: 0,
                rotateY: 0,
              }
            : false
        }
        animate={
          tapCount > 0
            ? {
                scale: [1, 1.28, 0.94, 1.06, 1],
                rotateZ: [0, 4 * joltDir, -3 * joltDir, 1.5 * joltDir, 0],
                rotateY: [0, 14 * joltDir, -8 * joltDir, 0],
              }
            : {
                scale: 1,
                rotateZ: 0,
                rotateY: 0,
              }
        }
        whileTap={{ scale: 0.92 }}
        transition={{
          duration: 0.44,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`pointer-events-auto cursor-pointer touch-pan-y select-none bg-transparent border-0 p-1.5 font-mono font-semibold tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[11px] sm:text-xs md:text-[13px] whitespace-nowrap transition-[text-shadow,color] duration-200 ${
          isCyan
            ? isGlowing
              ? 'text-cyan-100'
              : 'text-cyan-300/90 hover:text-cyan-100'
            : isGlowing
              ? 'text-rose-100'
              : 'text-rose-400/90 hover:text-rose-200'
        }`}
        style={{
          textShadow: isCyan
            ? isGlowing
              ? '0 0 10px rgba(34,211,238,0.95), 0 0 24px rgba(34,211,238,0.75), 0 0 42px rgba(6,182,212,0.5)'
              : '0 0 8px rgba(34,211,238,0.6), 0 0 18px rgba(6,182,212,0.35), 0 2px 6px rgba(0,0,0,0.85)'
            : isGlowing
              ? '0 0 10px rgba(244,63,94,0.95), 0 0 24px rgba(239,68,68,0.75), 0 0 42px rgba(244,63,94,0.5)'
              : '0 0 8px rgba(244,63,94,0.6), 0 0 18px rgba(239,68,68,0.35), 0 2px 6px rgba(0,0,0,0.85)',
          transformStyle: 'preserve-3d',
        }}
      >
        {particle.phrase}
      </motion.button>
    </motion.div>
  );
});

interface HeroFloatingHudTextProps {
  isActive?: boolean;
}

export const HeroFloatingHudText = memo(function HeroFloatingHudText({
  isActive = true,
}: HeroFloatingHudTextProps) {
  const [particles, setParticles] = useState<ActiveHudParticle[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const nextIdRef = useRef(1);
  const phraseIdxRef = useRef(0);
  const slotIdxRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const handleExpire = useCallback((id: number) => {
    setParticles((prev) => prev.filter((item) => item.instanceId !== id));
  }, []);

  useEffect(() => {
    if (!isActive || prefersReducedMotion) {
      setParticles([]);
      return;
    }

    const spawnNext = () => {
      const phrase = HUD_PHRASES[phraseIdxRef.current % HUD_PHRASES.length];
      const slot = SPAWN_SLOTS[slotIdxRef.current % SPAWN_SLOTS.length];
      phraseIdxRef.current += 1;
      slotIdxRef.current += 1;

      const particle: ActiveHudParticle = {
        instanceId: nextIdRef.current++,
        phrase,
        slot,
        createdAt: Date.now(),
      };

      // Keep at most 2 overlapping particles active for crisp zero-lag performance
      setParticles((prev) => [...prev.slice(-1), particle]);
    };

    const initialTimer = setTimeout(spawnNext, 260);
    const interval = setInterval(spawnNext, SPAWN_INTERVAL_MS);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isActive, prefersReducedMotion]);

  if (!isActive || prefersReducedMotion) {
    return null;
  }

  return (
    <div
      id="hero-floating-hud-text-layer"
      aria-label="Interactive floating HUD tags"
      className="fixed inset-0 z-[5] pointer-events-none overflow-hidden select-none"
      style={{ perspective: '900px' }}
    >
      <AnimatePresence>
        {particles.map((particle) => (
          <FloatingHudTag
            key={particle.instanceId}
            particle={particle}
            onExpire={handleExpire}
          />
        ))}
      </AnimatePresence>
    </div>
  );
});
