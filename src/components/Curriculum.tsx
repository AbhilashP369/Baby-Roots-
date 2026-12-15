import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { BookOpenCheck, Dices } from 'lucide-react';
import {
  createFadeUpVariants,
  createStaggerContainerVariants,
  MOTION_EASE,
  VIEWPORT_ONCE,
} from '../utils/motion';
import { ScrollBgMotifs } from './ScrollBgMotifs';
import { SectionEyebrow } from './SectionEyebrow';

const TIMELINE_MILESTONES = [
  { age: '6 months', note: 'Warm daycare & sensory comfort', threshold: 0.12 },
  { age: '2 years', note: 'Language, sharing & independence', threshold: 0.38 },
  { age: '4 years', note: 'Numbers, dice, shapes & blocks', threshold: 0.66 },
  { age: '6 years', note: 'Joyful cognitive foundation', threshold: 0.92 },
] as const;

export function Curriculum() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackWidth, setTrackWidth] = useState(0);
  const [pulsingDots, setPulsingDots] = useState<boolean[]>([false, false, false, false]);
  const crossedRef = useRef<boolean[]>([false, false, false, false]);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout> | null>>([null, null, null, null]);

  const shouldReduceMotion = useReducedMotion();
  const fadeUp = createFadeUpVariants(shouldReduceMotion);
  const stagger = createStaggerContainerVariants(shouldReduceMotion, 0.1);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Map main visible scroll range across the section to 0..1 along the timeline track
  const timelineProgress = useTransform(scrollYProgress, [0.22, 0.76], [0, 1]);
  const sproutTravelDistance = Math.max(0, trackWidth - 28);
  const sproutX = useTransform(timelineProgress, [0, 1], [0, sproutTravelDistance]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const updateWidth = () => {
      setTrackWidth(el.clientWidth);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((t) => {
        if (t) clearTimeout(t);
      });
    };
  }, []);

  useMotionValueEvent(timelineProgress, 'change', (latest) => {
    if (shouldReduceMotion) return;

    TIMELINE_MILESTONES.forEach((milestone, index) => {
      const wasCrossed = crossedRef.current[index];
      const isNowCrossed = latest >= milestone.threshold;

      if (!wasCrossed && isNowCrossed) {
        crossedRef.current[index] = true;
        setPulsingDots((prev) => {
          const next = [...prev];
          next[index] = true;
          return next;
        });

        if (timersRef.current[index]) {
          clearTimeout(timersRef.current[index]!);
        }
        timersRef.current[index] = setTimeout(() => {
          setPulsingDots((prev) => {
            const next = [...prev];
            next[index] = false;
            return next;
          });
        }, 400);
      } else if (wasCrossed && latest < milestone.threshold - 0.05) {
        crossedRef.current[index] = false;
      }
    });
  });

  return (
    <section
      ref={sectionRef}
      id="curriculum"
      aria-labelledby="curriculum-heading"
      className="relative overflow-hidden bg-gradient-to-b from-teal-50/80 via-[#F8F5EE] to-blush-50/65 py-16 sm:py-20 lg:py-24"
    >
      <ScrollBgMotifs targetRef={sectionRef} variant="teal" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10"
        >
          <motion.div
            variants={fadeUp}
            className="flex flex-col justify-between rounded-3xl border border-teal-200/80 bg-teal-50 p-7 sm:p-9 lg:col-span-7"
          >
            <div>
              <span className="inline-flex items-center rounded-full bg-teal-100 px-3.5 py-1.5">
                <SectionEyebrow label="Curriculum" />
              </span>

              <h2
                id="curriculum-heading"
                className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
              >
                A scientific approach rooted in the Finland model
              </h2>

              <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                Baby Roots follows a scientific approach to childcare, based on the Finland model,
                with an individual curriculum shaped around each child&apos;s unique traits. The
                early years up to age six are crucial for cognitive development, and a joyful
                childhood is every child&apos;s right.
              </p>

              <div className="mt-6 flex items-start gap-3.5 rounded-2xl bg-cream p-4 sm:p-5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blush-100 text-root-600">
                  <Dices className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-base leading-relaxed text-ink-muted">
                  Through learning by doing, children explore numbers and quantities with dice,
                  shapes, blocks, and drawing — joyfully, without forced silence or comparing
                  children with one another.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.aside
            variants={fadeUp}
            aria-label="Jodo Gyan partnership"
            className="flex flex-col justify-between rounded-3xl border border-teal-200 bg-teal-700 p-7 text-cream shadow-sm sm:p-9 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-cream/15 px-3.5 py-1 text-sm font-semibold text-cream">
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                Curriculum Partner
              </span>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-cream sm:text-3xl">
                Jodo Gyan (Delhi)
              </h3>

              <p className="mt-4 text-base leading-relaxed text-cream/90 sm:text-lg">
                Partnering with Jodo Gyan (Delhi), a training model for building scientific
                aptitude and mathematical ability from a young age through hands-on play and
                discovery.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-cream/20 bg-cream/10 p-4">
              <p className="text-sm font-medium leading-relaxed text-cream/95">
                Each child is supported at their own pace and encouraged to catch up with confidence.
              </p>
            </div>
          </motion.aside>
        </motion.div>

        {/* Animated horizontal timeline: 0 to 6 years with travelling sprout */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger}
          className="mt-10 rounded-3xl border border-teal-200/80 bg-gradient-to-r from-[#FDF6EE] via-cream to-teal-50/80 p-6 shadow-xs sm:p-8"
        >
          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
          >
            <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
              0 to 6 years: the most important years
            </h3>
            <span className="text-sm font-medium text-teal-700">
              Crucial window for cognitive development
            </span>
          </motion.div>

          <div className="relative mt-10">
            {/* Horizontal line track + travelling sprout */}
            <div ref={trackRef} className="relative hidden h-2 w-full sm:block">
              <div
                aria-hidden="true"
                className="h-1.5 w-full rounded-full bg-teal-200"
              >
                <motion.div
                  style={{
                    transformOrigin: 'left center',
                    scaleX: shouldReduceMotion ? 1 : timelineProgress,
                  }}
                  className="h-full w-full rounded-full bg-teal-600"
                />
              </div>

              {/* Travelling sprout SVG */}
              <motion.div
                aria-hidden="true"
                style={{
                  x: shouldReduceMotion ? sproutTravelDistance : sproutX,
                }}
                className="pointer-events-none absolute -top-7 left-0 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-teal-200 bg-cream shadow-xs"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                  <path
                    d="M12 20V10"
                    stroke="#704030"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 12C12 7.5 16 5 20 6C20 10 16.5 12.5 12 12Z"
                    fill="#00A651"
                  />
                  <path
                    d="M12 14C12 10 8.5 7.5 4.5 8.5C4.5 12 8 14.5 12 14Z"
                    fill="#00848E"
                  />
                </svg>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:-mt-3 sm:grid-cols-4 sm:gap-5">
              {TIMELINE_MILESTONES.map((milestone, index) => {
                const isPulsing = !shouldReduceMotion && pulsingDots[index];
                return (
                  <motion.div
                    key={milestone.age}
                    variants={fadeUp}
                    className="flex flex-col sm:items-start"
                  >
                    <div className="flex items-center gap-3 sm:block">
                      <motion.span
                        aria-hidden="true"
                        animate={
                          shouldReduceMotion
                            ? { scale: 1, backgroundColor: '#F07898' }
                            : isPulsing
                              ? { scale: 1.4, backgroundColor: '#00A651' }
                              : { scale: 1, backgroundColor: '#F07898' }
                        }
                        transition={{ duration: 0.25, ease: MOTION_EASE }}
                        className="inline-block h-4 w-4 shrink-0 rounded-full border-4 border-cream shadow-xs"
                      />
                      <p className="font-display text-base font-bold text-ink sm:mt-3">
                        {milestone.age}
                      </p>
                    </div>
                    <p className="mt-1 pl-7 text-sm text-ink-muted sm:pl-0">{milestone.note}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
