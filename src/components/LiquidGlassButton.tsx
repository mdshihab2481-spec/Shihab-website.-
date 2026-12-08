import React, { useRef, useEffect, useCallback, ReactNode, MouseEvent, memo } from 'react';

interface LiquidGlassButtonProps {
  id?: string;
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  title?: string;
  className?: string;
  children: ReactNode;
  isAnchor?: boolean;
  key?: React.Key;
}

/**
 * High-Performance Futuristic Liquid Glass Button Component
 * - Zero React re-renders during hover/pointer movement (updates CSS vars via rAF)
 * - Cached bounding rect on pointerenter to prevent layout thrashing
 * - Coarse/touch devices skip JS pointer tracking and rely on instant CSS :active feedback
 */
export const LiquidGlassButton = memo(function LiquidGlassButton({
  id,
  href,
  onClick,
  title,
  className = '',
  children,
  isAnchor = false,
}: LiquidGlassButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLElement | null>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number | null>(null);
  const isFinePointerRef = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      isFinePointerRef.current = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    }
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerEnter = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFinePointerRef.current || e.pointerType !== 'mouse' || !containerRef.current) return;
    rectRef.current = containerRef.current.getBoundingClientRect();
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFinePointerRef.current || e.pointerType !== 'mouse' || !containerRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const rect = rectRef.current ?? containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;

      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const px = Math.max(0, Math.min(100, (x / rect.width) * 100));
      const py = Math.max(0, Math.min(100, (y / rect.height) * 100));

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateY = ((x - centerX) / centerX) * 2.8;
      const rotateX = -((y - centerY) / centerY) * 2.8;

      if (shellRef.current) {
        shellRef.current.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(
          2
        )}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -2px, 0) scale(1.02)`;
      }
      if (ringRef.current) {
        ringRef.current.style.background = `linear-gradient(${(
          135 +
          (px - 50) * 0.8
        ).toFixed(1)}deg, rgba(255,255,255,0.45) 0%, rgba(56,189,248,0.3) 30%, rgba(192,132,252,0.18) 70%, rgba(255,255,255,0.1) 100%)`;
      }
      if (sheenRef.current) {
        sheenRef.current.style.background = `radial-gradient(circle 65px at ${px.toFixed(
          1
        )}% ${py.toFixed(1)}%, rgba(255,255,255,0.28) 0%, rgba(56,189,248,0.18) 40%, transparent 75%)`;
      }
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    rectRef.current = null;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (shellRef.current) {
      shellRef.current.style.transform = '';
    }
  }, []);

  const Component = isAnchor ? 'a' : 'button';

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative inline-block perspective-[800px] select-none mx-[0.2em] mb-[0.4em] ${className}`}
    >
      <Component
        ref={shellRef as any}
        id={id}
        href={href}
        onClick={onClick as any}
        title={title}
        type={isAnchor ? undefined : 'button'}
        className="liquid-glass-outer-shell relative group block rounded-full text-left cursor-pointer transition-transform duration-150 ease-out active:scale-[0.965] active:translate-y-[1px] outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black touch-manipulation"
      >
        {/* Layer 1: Ambient Floating Under-Shadow (desktop only to keep mobile scrolling light) */}
        <div
          className="hidden sm:block absolute -inset-1 rounded-full opacity-55 group-hover:opacity-85 transition-opacity duration-200 pointer-events-none blur-md -z-10"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(56,189,248,0.16) 0%, rgba(147,51,234,0.08) 50%, transparent 75%)',
          }}
        />

        {/* Layer 2: Outer Liquid Glass Body with Curvature & Specular Refraction */}
        <div className="relative rounded-full overflow-hidden p-[1.5px]">
          {/* Edge Specular Highlight Ring */}
          <div
            ref={ringRef}
            className="absolute inset-0 rounded-full opacity-65 group-hover:opacity-100 transition-opacity duration-200"
            style={{
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(56,189,248,0.3) 30%, rgba(192,132,252,0.18) 70%, rgba(255,255,255,0.1) 100%)',
            }}
          />

          {/* Layer 3: Main Glass Translucent Shell with Recessed Inner Surface */}
          <div
            className="relative rounded-full px-3.5 sm:px-5 py-[0.42em] sm:py-[0.44em] flex items-center justify-center gap-1.5 sm:gap-2 backdrop-blur-[6px] md:backdrop-blur-[12px] transition-colors duration-150"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(15,23,42,0.66) 32%, rgba(2,6,18,0.85) 100%)',
              boxShadow:
                'inset 0 1px 1px 0 rgba(255,255,255,0.45), inset 0 -1.5px 2px 0 rgba(0,0,0,0.7), 0 6px 16px -3px rgba(0,0,0,0.6)',
            }}
          >
            {/* Layer 4: Upper Spherical Lens Refraction Arc */}
            <div
              className="absolute top-0 inset-x-0 h-[48%] rounded-t-full pointer-events-none opacity-75 group-hover:opacity-100 transition-opacity duration-150"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.08) 60%, transparent 100%)',
              }}
            />

            {/* Layer 5: Dynamic Desktop Cursor Follower Light Sheen */}
            <div
              ref={sheenRef}
              className="hidden md:block absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{
                background:
                  'radial-gradient(circle 65px at 50% 50%, rgba(255,255,255,0.28) 0%, rgba(56,189,248,0.18) 40%, transparent 75%)',
              }}
            />

            {/* Layer 6: Idle / Environmental Glow Streaks (GPU-composited) */}
            <div className="liquid-glass-idle-sheen absolute inset-0 rounded-full pointer-events-none opacity-25 group-hover:opacity-60 transition-opacity duration-300" />

            {/* Layer 7: Floating Typographic Content */}
            <div className="relative z-10 font-medium text-[13px] sm:text-[15px] tracking-tight text-slate-100 group-hover:text-white transition-colors duration-150 flex items-center justify-center gap-1.5 whitespace-nowrap">
              {children}
            </div>
          </div>
        </div>
      </Component>
    </div>
  );
});
