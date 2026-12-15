import { useRef, type ReactNode, type RefObject } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export type MotifVariant = 'warm' | 'playful' | 'teal' | 'botanical';

interface ScrollBgMotifsProps {
  targetRef: RefObject<HTMLElement | null>;
  variant?: MotifVariant;
}

function LeafSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 48C14 27 30 14 52 14C52 36 39 50 18 50"
        fill="currentColor"
        fillOpacity="0.24"
      />
      <path
        d="M14 50C24 40 36 28 50 16"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
    </svg>
  );
}

function SeedSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 24C18 10 42 8 56 22C42 36 18 38 8 24Z"
        fill="currentColor"
        fillOpacity="0.22"
      />
      <path
        d="M10 24C24 23 38 22 54 22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.4"
      />
    </svg>
  );
}

function RoundedBlockSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      <rect
        x="8"
        y="8"
        width="40"
        height="40"
        rx="13"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeOpacity="0.32"
        fill="currentColor"
        fillOpacity="0.09"
      />
    </svg>
  );
}

function RingSmileSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle
        cx="32"
        cy="32"
        r="22"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeOpacity="0.28"
        fill="currentColor"
        fillOpacity="0.08"
      />
    </svg>
  );
}

interface FloatingDriftProps {
  children: ReactNode;
  duration: number;
  reducedMotion: boolean;
}

/**
 * Drifts decorative leaves and circles slowly while visible in viewport,
 * pausing when off-screen and disabling under reduced motion.
 */
function FloatingDrift({ children, duration, reducedMotion }: FloatingDriftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 'some' });

  return (
    <div ref={ref}>
      <motion.div
        animate={
          reducedMotion || !isInView
            ? { y: 0, rotate: 0 }
            : {
                y: [-8, 8, -8],
                rotate: [-4, 4, -4],
              }
        }
        transition={
          reducedMotion || !isInView
            ? { duration: 0 }
            : {
                duration,
                ease: 'easeInOut',
                repeat: Infinity,
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollBgMotifs({ targetRef, variant = 'warm' }: ScrollBgMotifsProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });

  // GPU-only transforms linked to scroll position
  const ySlowUp = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const ySlowDown = useTransform(scrollYProgress, [0, 1], [-32, 32]);
  const yMediumUp = useTransform(scrollYProgress, [0, 1], [52, -52]);
  const xDriftRight = useTransform(scrollYProgress, [0, 1], [-18, 22]);
  const xDriftLeft = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const rotateCW = useTransform(scrollYProgress, [0, 1], [-18, 28]);
  const rotateCCW = useTransform(scrollYProgress, [0, 1], [16, -24]);
  const scalePulse = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.06, 0.94]);

  const motionOff = Boolean(shouldReduceMotion);

  const palette = {
    warm: {
      topLeft: 'text-pink-500',
      topRight: 'text-teal-600',
      bottomLeft: 'text-root-400',
      bottomRight: 'text-leaf-500',
      orbA: 'bg-pink-400/18',
      orbB: 'bg-teal-300/20',
    },
    playful: {
      topLeft: 'text-teal-600',
      topRight: 'text-pink-500',
      bottomLeft: 'text-leaf-500',
      bottomRight: 'text-root-400',
      orbA: 'bg-teal-300/20',
      orbB: 'bg-pink-400/18',
    },
    teal: {
      topLeft: 'text-leaf-500',
      topRight: 'text-teal-600',
      bottomLeft: 'text-pink-500',
      bottomRight: 'text-root-400',
      orbA: 'bg-teal-200/25',
      orbB: 'bg-root-400/15',
    },
    botanical: {
      topLeft: 'text-root-400',
      topRight: 'text-leaf-500',
      bottomLeft: 'text-teal-600',
      bottomRight: 'text-pink-500',
      orbA: 'bg-leaf-500/12',
      orbB: 'bg-pink-400/16',
    },
  }[variant];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Soft drifting ambient bubbles/orbs */}
      <motion.div
        style={motionOff ? undefined : { y: ySlowDown, x: xDriftRight, scale: scalePulse }}
        className={`absolute -top-12 -left-16 h-56 w-56 rounded-full blur-3xl ${palette.orbA}`}
      />
      <motion.div
        style={motionOff ? undefined : { y: ySlowUp, x: xDriftLeft, scale: scalePulse }}
        className={`absolute -right-16 -bottom-12 h-64 w-64 rounded-full blur-3xl ${palette.orbB}`}
      />

      {/* Top-left floating motif */}
      <motion.div
        style={motionOff ? undefined : { y: yMediumUp, x: xDriftRight, rotate: rotateCW }}
        className={`absolute top-10 left-[4%] hidden sm:block ${palette.topLeft}`}
      >
        <FloatingDrift duration={6.4} reducedMotion={motionOff}>
          {variant === 'playful' || variant === 'teal' ? (
            <RoundedBlockSvg className="h-12 w-12 lg:h-14 lg:w-14" />
          ) : (
            <LeafSvg className="h-14 w-14 lg:h-16 lg:w-16" />
          )}
        </FloatingDrift>
      </motion.div>

      {/* Top-right floating motif */}
      <motion.div
        style={motionOff ? undefined : { y: ySlowDown, x: xDriftLeft, rotate: rotateCCW }}
        className={`absolute top-14 right-[5%] ${palette.topRight}`}
      >
        <FloatingDrift duration={7.5} reducedMotion={motionOff}>
          {variant === 'botanical' ? (
            <LeafSvg className="h-12 w-12 sm:h-14 sm:w-14" />
          ) : (
            <RingSmileSvg className="h-12 w-12 sm:h-16 sm:w-16" />
          )}
        </FloatingDrift>
      </motion.div>

      {/* Bottom-left floating motif */}
      <motion.div
        style={motionOff ? undefined : { y: ySlowUp, x: xDriftRight, rotate: rotateCCW }}
        className={`absolute bottom-12 left-[6%] ${palette.bottomLeft}`}
      >
        <FloatingDrift duration={8.2} reducedMotion={motionOff}>
          <SeedSvg className="h-11 w-14 sm:h-12 sm:w-16" />
        </FloatingDrift>
      </motion.div>

      {/* Bottom-right floating motif */}
      <motion.div
        style={motionOff ? undefined : { y: yMediumUp, x: xDriftLeft, rotate: rotateCW }}
        className={`absolute right-[6%] bottom-10 hidden sm:block ${palette.bottomRight}`}
      >
        <FloatingDrift duration={8.9} reducedMotion={motionOff}>
          {variant === 'warm' || variant === 'playful' ? (
            <RoundedBlockSvg className="h-11 w-11 lg:h-14 lg:w-14" />
          ) : (
            <RingSmileSvg className="h-12 w-12 lg:h-14 lg:w-14" />
          )}
        </FloatingDrift>
      </motion.div>
    </div>
  );
}
