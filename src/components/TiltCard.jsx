import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'motion/react';

export default function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  darkMode = true,
  onClick,
  onKeyDown,
  tabIndex,
  role,
  ...rest
}) {
  const cardRef = useRef(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);

  const sheen = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, ${
    darkMode ? 'rgba(245, 158, 11, 0.11)' : 'rgba(245, 158, 11, 0.08)'
  }, transparent 70%)`;

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    // Skip on touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div style={{ perspective: 950 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        onKeyDown={onKeyDown}
        tabIndex={tabIndex}
        role={role}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full overflow-hidden ${className}`}
        {...rest}
      >
        {/* Subtle cursor-following specular sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: sheen }}
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />
        <div className="relative z-10 flex h-full flex-col justify-between">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
