import { useEffect, useRef, useState, memo } from 'react';

const MAX_SIMULTANEOUS_RIPPLES = 4;
const RIPPLE_SAFETY_CLEANUP_MS = 500;

export const InteractiveEffectsOverlay = memo(function InteractiveEffectsOverlay() {
  const ripplesLayerRef = useRef<HTMLDivElement | null>(null);
  const cursorGlowRef = useRef<HTMLDivElement | null>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isFinePointer, setIsFinePointer] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });

  // Subscribe to OS reduced-motion and fine-pointer capability changes
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');

    const handleMotionChange = () => setPrefersReducedMotion(motionMq.matches);
    const handlePointerChange = () => setIsFinePointer(pointerMq.matches);

    motionMq.addEventListener('change', handleMotionChange);
    pointerMq.addEventListener('change', handlePointerChange);

    return () => {
      motionMq.removeEventListener('change', handleMotionChange);
      pointerMq.removeEventListener('change', handlePointerChange);
    };
  }, []);

  // 1. Mobile & Pointer Tap Ripple Effect (zero React state re-renders, GPU transform + opacity)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const activeTimers = new Set<ReturnType<typeof setTimeout>>();

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      const layer = ripplesLayerRef.current;
      if (!layer) return;

      // Cap simultaneous ripples so rapid tapping never causes memory or frame drops
      while (layer.childElementCount >= MAX_SIMULTANEOUS_RIPPLES && layer.firstElementChild) {
        layer.removeChild(layer.firstElementChild);
      }

      const ripple = document.createElement('span');
      ripple.className = 'tap-ripple-ring';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;

      let removed = false;
      let fallbackTimer: ReturnType<typeof setTimeout>;

      const cleanupRipple = () => {
        if (removed) return;
        removed = true;
        clearTimeout(fallbackTimer);
        activeTimers.delete(fallbackTimer);
        ripple.removeEventListener('animationend', cleanupRipple);
        ripple.removeEventListener('animationcancel', cleanupRipple);
        if (ripple.parentNode === layer) {
          layer.removeChild(ripple);
        }
      };

      ripple.addEventListener('animationend', cleanupRipple, { once: true });
      ripple.addEventListener('animationcancel', cleanupRipple, { once: true });
      fallbackTimer = setTimeout(cleanupRipple, RIPPLE_SAFETY_CLEANUP_MS);
      activeTimers.add(fallbackTimer);

      layer.appendChild(ripple);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      activeTimers.forEach(clearTimeout);
      activeTimers.clear();
      if (ripplesLayerRef.current) {
        ripplesLayerRef.current.replaceChildren();
      }
    };
  }, [prefersReducedMotion]);

  // 2. Desktop Cursor Ambient Glow (@media (hover: hover) and (pointer: fine) only, rAF + translate3d)
  const enableDesktopGlow = isFinePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!enableDesktopGlow) return;

    let rafId: number | null = null;
    let latestX = -9999;
    let latestY = -9999;
    let isVisible = false;

    const flushGlow = () => {
      rafId = null;
      const glow = cursorGlowRef.current;
      if (!glow) return;
      glow.style.transform = `translate3d(${latestX}px, ${latestY}px, 0) translate3d(-50%, -50%, 0)`;
      if (!isVisible) {
        isVisible = true;
        glow.style.opacity = '1';
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      latestX = e.clientX;
      latestY = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(flushGlow);
      }
    };

    const handlePointerLeave = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      isVisible = false;
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [enableDesktopGlow]);

  return (
    <div
      id="interactive-effects-overlay"
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[65] overflow-hidden"
    >
      {/* Desktop Cursor Ambient Cyan Glow (disabled completely on touch devices & reduced motion) */}
      {enableDesktopGlow && (
        <div
          ref={cursorGlowRef}
          id="desktop-cursor-ambient-glow"
          className="fixed top-0 left-0 w-[340px] h-[340px] rounded-full pointer-events-none opacity-0 transition-opacity duration-200 will-change-transform"
          style={{
            transform: 'translate3d(-9999px, -9999px, 0) translate3d(-50%, -50%, 0)',
            background:
              'radial-gradient(circle, rgba(34, 211, 238, 0.11) 0%, rgba(56, 189, 248, 0.045) 36%, transparent 70%)',
          }}
        />
      )}

      {/* Tap Ripple Ring Spawn Layer */}
      <div ref={ripplesLayerRef} className="absolute inset-0 pointer-events-none" />
    </div>
  );
});
