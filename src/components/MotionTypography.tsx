import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export const HARDWARE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface KineticTitleProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
}

/**
 * Editorial word-by-word masked reveal with dry hardware-grade easing (180-240ms).
 * Uses only compositor-safe transform + opacity and respects prefers-reduced-motion.
 */
export const KineticTitle: React.FC<KineticTitleProps> = ({
  text,
  as = 'h1',
  className = '',
  delay = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom pb-[0.06em]">
          <motion.span
            className="inline-block"
            initial={{ y: '92%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.24,
              delay: delay + idx * 0.028,
              ease: HARDWARE_EASE,
            }}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

interface KineticBrandWordmarkProps {
  text: string;
  className?: string;
}

/**
 * Flagship brand headline with crisp masked rise + restrained metallic specular sweep.
 */
export const KineticBrandWordmark: React.FC<KineticBrandWordmarkProps> = ({
  text,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <h1 className={`kinetic-gradient-wordmark ${className}`}>{text}</h1>;
  }

  return (
    <div className="overflow-hidden pb-1">
      <motion.h1
        className={`kinetic-gradient-wordmark ${className}`}
        initial={{ y: '52%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.24, ease: HARDWARE_EASE }}
      >
        {text}
      </motion.h1>
    </div>
  );
};

interface KineticSpecialtyTickerProps {
  items: { label: string; accent: string }[];
  intervalMs?: number;
}

/**
 * Smooth vertical masked kinetic specialty switcher with dry hardware curve.
 */
export const KineticSpecialtyTicker: React.FC<KineticSpecialtyTickerProps> = ({
  items,
  intervalMs = 3600,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || items.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [items.length, intervalMs, prefersReducedMotion]);

  const active = items[index];

  return (
    <div className="mt-3 space-y-2.5">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[15px] sm:text-lg">
        <span className="font-normal text-zinc-400">Ingeniería enfocada en</span>
        <span className="relative inline-flex h-[1.45em] min-w-[230px] items-center overflow-hidden sm:min-w-[300px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={active.label}
              initial={prefersReducedMotion ? { opacity: 1 } : { y: '85%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { y: '-85%', opacity: 0 }}
              transition={{ duration: 0.22, ease: HARDWARE_EASE }}
              className="font-display font-bold tracking-tight"
              style={{ color: active.accent }}
            >
              {active.label}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>

      {/* Interactive micro-progress selectors */}
      <div className="flex items-center gap-1.5" role="tablist" aria-label="Especialidades">
        {items.map((item, idx) => {
          const isCurrent = idx === index;
          return (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={item.label}
              onClick={() => setIndex(idx)}
              className="group relative flex h-4 items-center py-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4285F4]"
            >
              <span
                className={`block h-[2px] rounded-full transition-all duration-200 ease-hardware ${
                  isCurrent ? 'w-8 bg-white' : 'w-3 bg-white/15 group-hover:bg-white/35'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface AnimatedStatNumberProps {
  value: string;
  className?: string;
}

/**
 * Smooth tabular count-up for integer metrics (e.g. "06", "08"), instant fallback for text ("GCP").
 */
export const AnimatedStatNumber: React.FC<AnimatedStatNumberProps> = ({
  value,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isNumeric = /^\d+$/.test(value.trim());
  const target = isNumeric ? parseInt(value, 10) : 0;
  const padLength = value.trim().length;
  const [display, setDisplay] = useState(
    !isNumeric || prefersReducedMotion ? value : '0'.padStart(padLength, '0')
  );

  useEffect(() => {
    if (!isNumeric || prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    let frameId = 0;
    const duration = 420;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setDisplay(String(current).padStart(padLength, '0'));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isNumeric, padLength, prefersReducedMotion, target, value]);

  return <span className={className}>{display}</span>;
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Machined Obsidian Monolith surface with restrained monochrome specular pointer reflection.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(255, 255, 255, 0.05)',
}) => {
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setCoords(null)}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200 ease-hardware"
        style={{
          opacity: coords ? 1 : 0,
          background: coords
            ? `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 68%)`
            : undefined,
        }}
      />
      {children}
    </div>
  );
};
