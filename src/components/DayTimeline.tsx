import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Blocks,
  Compass,
  Home,
  Sun,
  Sunrise,
  Utensils,
} from 'lucide-react';
import {
  createFadeUpVariants,
  createStaggerContainerVariants,
  VIEWPORT_ONCE,
} from '../utils/motion';
import { ScrollBgMotifs } from './ScrollBgMotifs';
import { SectionEyebrow } from './SectionEyebrow';

const DAY_BLOCKS = [
  {
    title: 'Morning welcome',
    detail: 'Gentle arrival in a warm, home-like setting.',
    icon: Sunrise,
  },
  {
    title: 'Learning with blocks and dice',
    detail: 'Numbers, quantities, shapes, and drawing through play.',
    icon: Blocks,
  },
  {
    title: 'Meals and self-feeding',
    detail: 'Practising eating independently and clean hygiene habits.',
    icon: Utensils,
  },
  {
    title: 'Indoor play',
    detail: 'Caring, sharing, and joyful English conversation.',
    icon: Home,
  },
  {
    title: 'Outdoor time',
    detail: 'Active movement and fresh air every day.',
    icon: Sun,
  },
  {
    title: 'Weekly outing',
    detail: 'A guided weekly outing beyond the classroom.',
    icon: Compass,
  },
] as const;

export function DayTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopPinWrapperRef = useRef<HTMLDivElement>(null);
  const viewportBoxRef = useRef<HTMLDivElement>(null);
  const horizontalRowRef = useRef<HTMLOListElement>(null);

  const [viewportWidth, setViewportWidth] = useState(1024);
  const [rowWidth, setRowWidth] = useState(1680);

  const shouldReduceMotion = useReducedMotion();
  const fadeUp = createFadeUpVariants(shouldReduceMotion);
  const stagger = createStaggerContainerVariants(shouldReduceMotion, 0.08);

  useEffect(() => {
    const updateSizes = () => {
      if (!viewportBoxRef.current || viewportBoxRef.current.clientWidth === 0) return;
      setViewportWidth(viewportBoxRef.current.clientWidth);
      if (horizontalRowRef.current) {
        setRowWidth(horizontalRowRef.current.scrollWidth);
      }
    };

    updateSizes();
    const observer = new ResizeObserver(updateSizes);
    if (viewportBoxRef.current) observer.observe(viewportBoxRef.current);
    if (horizontalRowRef.current) observer.observe(horizontalRowRef.current);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: desktopPinWrapperRef,
    offset: ['start start', 'end end'],
  });

  const maxTranslate = Math.max(0, rowWidth - viewportWidth);
  const timelineX = useTransform(scrollYProgress, [0, 1], [0, -maxTranslate]);

  // Sun travels along a shallow arc across the top of the desktop timeline
  const sunTravelX = Math.max(0, viewportWidth - 44);
  const sunX = useTransform(scrollYProgress, [0, 1], [0, sunTravelX]);
  const sunY = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [26, 8, 0, 8, 26]);

  return (
    <section
      ref={sectionRef}
      id="day-at-baby-roots"
      aria-labelledby="day-heading"
      className="relative overflow-x-clip bg-gradient-to-r from-teal-50 via-[#F3F8F8] to-blush-50/75"
    >
      <div
        aria-hidden="true"
        className="bg-soft-dots pointer-events-none absolute inset-0 opacity-75"
      />
      <ScrollBgMotifs targetRef={sectionRef} variant="botanical" />

      {/* Mobile & Tablet (< 1024px): vertical timeline */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:hidden">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div variants={fadeUp} className="flex justify-center">
            <SectionEyebrow label="Daily Rhythm" />
          </motion.div>
          <motion.h2
            id="day-heading-mobile"
            variants={fadeUp}
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
          >
            A Day at Baby Roots
          </motion.h2>
        </motion.div>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 w-0.5 bg-teal-200"
          />

          <motion.ol
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={stagger}
            className="grid grid-cols-1 gap-6"
          >
            {DAY_BLOCKS.map((block, index) => {
              const Icon = block.icon;
              return (
                <motion.li
                  key={block.title}
                  variants={fadeUp}
                  className="relative flex items-start gap-4"
                >
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-teal-200 bg-cream text-teal-700 shadow-xs">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    <span className="sr-only">Step {index + 1}: </span>
                  </div>

                  <div className="flex-1 rounded-2xl border border-teal-200/80 bg-cream p-4 shadow-xs">
                    <h3 className="font-display text-base font-bold text-ink">{block.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{block.detail}</p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>
      </div>

      {/* Desktop (>= 1024px): pinned scroll-driven horizontal timeline (disabled under reduced motion) */}
      <div
        ref={desktopPinWrapperRef}
        className={`relative z-10 hidden lg:block ${
          shouldReduceMotion ? 'py-24' : 'lg:h-[220vh]'
        }`}
      >
        <div
          className={
            shouldReduceMotion
              ? 'mx-auto max-w-6xl px-8'
              : 'sticky top-20 flex min-h-[calc(100vh-5rem)] flex-col justify-center overflow-hidden py-10'
          }
        >
          <div className="mx-auto w-full max-w-6xl px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="flex justify-center">
                <SectionEyebrow label="Daily Rhythm" />
              </div>
              <h2
                id="day-heading"
                className="mt-2 font-display text-4xl font-extrabold tracking-tight text-ink"
              >
                A Day at Baby Roots
              </h2>
              {!shouldReduceMotion && (
                <p className="mt-2 text-sm font-medium text-ink-muted">
                  Scroll to follow the day from morning welcome to weekly outing
                </p>
              )}
            </div>

            <div ref={viewportBoxRef} className="relative mt-10 overflow-hidden pb-4">
              {/* Sun moving along shallow arc across the top of the timeline */}
              <div aria-hidden="true" className="relative mb-5 h-14 w-full">
                <svg
                  viewBox="0 0 1000 40"
                  preserveAspectRatio="none"
                  className="absolute inset-x-4 top-2 h-8 w-[calc(100%-2rem)]"
                >
                  <path
                    d="M 0 32 Q 500 0 1000 32"
                    stroke="#B3DDDD"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    fill="none"
                  />
                </svg>

                <motion.div
                  style={
                    shouldReduceMotion
                      ? { x: sunTravelX / 2, y: 0 }
                      : { x: sunX, y: sunY }
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pink-400/50 bg-cream text-pink-500 shadow-sm"
                >
                  <Sun className="h-5 w-5" />
                </motion.div>
              </div>

              {shouldReduceMotion ? (
                <ol className="grid grid-cols-6 gap-4">
                  {DAY_BLOCKS.map((block, index) => {
                    const Icon = block.icon;
                    return (
                      <li
                        key={block.title}
                        className="flex flex-col items-center text-center"
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-teal-200 bg-cream text-teal-700 shadow-xs">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                          <span className="sr-only">Step {index + 1}: </span>
                        </div>
                        <div className="mt-4 w-full flex-1 rounded-2xl border border-teal-200/80 bg-cream p-4 shadow-xs">
                          <h3 className="font-display text-base font-bold text-ink">
                            {block.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                            {block.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <motion.ol
                  ref={horizontalRowRef}
                  style={{ x: timelineX }}
                  className="relative flex w-max items-stretch gap-6 pr-8"
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-8 right-12 left-12 h-0.5 bg-teal-200"
                  />
                  {DAY_BLOCKS.map((block, index) => {
                    const Icon = block.icon;
                    return (
                      <li
                        key={block.title}
                        className="relative flex w-[270px] shrink-0 flex-col items-center text-center"
                      >
                        <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-teal-200 bg-cream text-teal-700 shadow-xs">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                          <span className="sr-only">Step {index + 1}: </span>
                        </div>
                        <div className="mt-5 w-full flex-1 rounded-3xl border border-teal-200/80 bg-cream p-6 shadow-xs">
                          <span className="inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold text-teal-700">
                            0{index + 1}
                          </span>
                          <h3 className="mt-3 font-display text-lg font-bold text-ink">
                            {block.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                            {block.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </motion.ol>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
