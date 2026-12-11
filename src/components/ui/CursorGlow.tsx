import { useEffect, useRef } from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function CursorGlow() {
  const { x, y } = useMousePosition();
  const glowRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !glowRef.current) return;
    glowRef.current.style.transform = `translate(${x - 192}px, ${y - 192}px)`;
  }, [x, y, reduced]);

  if (reduced) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-0 w-96 h-96 rounded-full transition-transform duration-75"
      style={{
        background: 'radial-gradient(circle, rgba(249,115,22,0.07) 0%, transparent 70%)',
        willChange: 'transform',
      }}
    />
  );
}
