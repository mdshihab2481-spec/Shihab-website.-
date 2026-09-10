import React, { useRef, useState, useCallback, ReactNode, MouseEvent, TouchEvent } from 'react';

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
 * Premium Futuristic Liquid Glass Button Component
 * 
 * Features:
 * - Thick, multi-layered liquid glass shell
 * - Optical refraction & specular reflection tracking
 * - Recessed inner glass layer with soft ambient depth
 * - Dynamic 3D mouse parallax tilt (2-3.5deg max) and highlight shifts
 * - Tactile mobile compression and glass refraction feedback
 * - Subtle idle reflection shimmer
 * - Dark smoky cyber-aesthetic with electric cyan & violet environmental light
 */
export function LiquidGlassButton({
  id,
  href,
  onClick,
  title,
  className = '',
  children,
  isAnchor = false,
}: LiquidGlassButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [tilt, setTilt] = useState<{ rotateX: number; rotateY: number }>({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Percentage for highlight coordinates
    const px = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const py = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setCoords({ x: px, y: py });

    // Subtle 3D tilt calculation (-2.5 to +2.5 degrees)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 2.8;
    const rotateX = -((y - centerY) / centerY) * 2.8;
    setTilt({ rotateX, rotateY });
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
    setCoords({ x: 50, y: 50 });
  }, []);

  const handleTouchStart = useCallback((e: TouchEvent<HTMLDivElement>) => {
    setIsPressed(true);
    if (!containerRef.current) return;
    const touch = e.touches[0];
    const rect = containerRef.current.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    const px = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const py = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setCoords({ x: px, y: py });
  }, []);

  const handleTouchEnd = useCallback(() => {
    setIsPressed(false);
  }, []);

  const Component = isAnchor ? 'a' : 'button';

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      className={`relative inline-block perspective-[800px] select-none mx-[0.2em] mb-[0.4em] ${className}`}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      <Component
        id={id}
        href={href}
        onClick={onClick as any}
        title={title}
        type={isAnchor ? undefined : 'button'}
        className="liquid-glass-outer-shell relative group block rounded-full text-left cursor-pointer transition-transform duration-200 ease-out outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        style={{
          transform: isPressed
            ? 'scale(0.965) translateY(1px)'
            : isHovered
            ? `perspective(800px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(-2px) scale(1.02)`
            : 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)',
        }}
      >
        {/* Layer 1: Ambient Floating Under-Shadow */}
        <div
          className="absolute -inset-1 rounded-full opacity-60 transition-opacity duration-300 pointer-events-none blur-md -z-10"
          style={{
            background: isHovered
              ? 'radial-gradient(ellipse at center, rgba(56,189,248,0.22) 0%, rgba(147,51,234,0.14) 50%, transparent 75%)'
              : 'radial-gradient(ellipse at center, rgba(0,0,0,0.5) 0%, transparent 70%)',
          }}
        />

        {/* Layer 2: Outer Liquid Glass Body with Curvature & Specular Refraction */}
        <div className="relative rounded-full overflow-hidden p-[1.5px] transition-colors duration-300">
          {/* Edge Specular Highlight Ring */}
          <div
            className="absolute inset-0 rounded-full transition-opacity duration-300"
            style={{
              background: `linear-gradient(${135 + (coords.x - 50) * 0.8}deg, rgba(255,255,255,0.45) 0%, rgba(56,189,248,0.3) 30%, rgba(192,132,252,0.18) 70%, rgba(255,255,255,0.1) 100%)`,
              opacity: isHovered ? 1 : 0.65,
            }}
          />

          {/* Layer 3: Main Glass Translucent Shell with Recessed Inner Surface */}
          <div
            className="relative rounded-full px-3.5 sm:px-5 py-[0.42em] sm:py-[0.44em] flex items-center justify-center gap-1.5 sm:gap-2 backdrop-blur-[16px] transition-all duration-300"
            style={{
              background: isHovered
                ? 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(15,23,42,0.65) 28%, rgba(4,9,20,0.85) 100%)'
                : 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(15,23,42,0.58) 32%, rgba(2,6,18,0.8) 100%)',
              boxShadow: isHovered
                ? 'inset 0 1.5px 1px 0 rgba(255,255,255,0.7), inset 0 -2px 3px 0 rgba(0,0,0,0.8), inset 0 0 20px 0 rgba(56,189,248,0.15), 0 10px 25px -4px rgba(0,0,0,0.7)'
                : 'inset 0 1px 1px 0 rgba(255,255,255,0.45), inset 0 -1.5px 2px 0 rgba(0,0,0,0.7), inset 0 0 12px 0 rgba(56,189,248,0.06), 0 6px 18px -3px rgba(0,0,0,0.6)',
            }}
          >
            {/* Layer 4: Upper Spherical Lens Refraction Arc */}
            <div
              className="absolute top-0 inset-x-0 h-[48%] rounded-t-full pointer-events-none transition-opacity duration-300"
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.08) 60%, transparent 100%)',
                opacity: isHovered ? 1 : 0.75,
              }}
            />

            {/* Layer 5: Dynamic Mouse/Touch Cursor Follower Light Sheen */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle 65px at ${coords.x}% ${coords.y}%, rgba(255,255,255,0.3) 0%, rgba(56,189,248,0.2) 40%, transparent 75%)`,
                opacity: isHovered || isPressed ? 1 : 0,
              }}
            />

            {/* Layer 6: Idle / Environmental Glow Streaks */}
            <div className="liquid-glass-idle-sheen absolute inset-0 rounded-full pointer-events-none opacity-25 group-hover:opacity-60 transition-opacity duration-500" />

            {/* Layer 7: Floating Typographic Content */}
            <div className="relative z-10 font-medium text-[13px] sm:text-[15px] tracking-tight text-slate-100 group-hover:text-white transition-colors duration-200 flex items-center justify-center gap-1.5 whitespace-nowrap">
              {children}
            </div>
          </div>
        </div>
      </Component>
    </div>
  );
}
