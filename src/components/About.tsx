import { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { SITE_CONFIG } from '../config/site';
import {
  createFadeUpVariants,
  createStaggerContainerVariants,
  MOTION_EASE,
  VIEWPORT_ONCE,
} from '../utils/motion';
import { ScrollBgMotifs } from './ScrollBgMotifs';
import { SectionEyebrow } from './SectionEyebrow';

interface StatCardItem {
  target: number;
  label: string;
  accentClass: string;
  staticDisplay?: boolean;
}

const STATS: StatCardItem[] = [
  { target: 2022, label: 'Founded', accentClass: 'bg-pink-500', staticDisplay: true },
  { target: 5, label: 'Years of care', accentClass: 'bg-teal-600' },
  { target: 2, label: 'Branches', accentClass: 'bg-leaf-500' },
];

const STAT_SURFACE_CLASSES = [
  'border-pink-400/45 bg-blush-50/90',
  'border-teal-300/60 bg-teal-50/95',
  'border-leaf-500/35 bg-[#EFFAF3]',
] as const;

function CountUpNumber({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const count = useMotionValue(shouldReduceMotion ? target : 0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (shouldReduceMotion) {
      count.set(target);
      return;
    }

    if (!isInView) return;

    const controls = animate(count, target, {
      duration: 1.4,
      ease: MOTION_EASE,
    });

    return () => controls.stop();
  }, [count, isInView, shouldReduceMotion, target]);

  return (
    <motion.span ref={ref}>
      {shouldReduceMotion ? target : rounded}
    </motion.span>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const fadeUp = createFadeUpVariants(shouldReduceMotion);
  const stagger = createStaggerContainerVariants(shouldReduceMotion, 0.1);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF3EA] via-[#FDF7F0] to-[#F5EDE2] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-warm-dots pointer-events-none absolute inset-0 opacity-75"
      />
      <ScrollBgMotifs targetRef={sectionRef} variant="warm" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div variants={fadeUp} className="flex justify-center">
            <SectionEyebrow label={`About ${SITE_CONFIG.brand.name}`} />
          </motion.div>

          <motion.h2
            id="about-heading"
            variants={fadeUp}
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
          >
            Celebrating five years in 2026
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            Founded in 2022, {SITE_CONFIG.brand.name} welcomes children from six months old across
            two branches in Kannur — Talap, Kannur (our first branch) and Onden Paramp (our daycare
            branch). Children learn numbers and quantities by doing, through dice, shapes, blocks,
            and drawing, so learning stays joyful and never forced. There is no forced silence and
            no comparing children with one another; each child is supported at their own pace and
            encouraged to catch up.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6"
        >
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              transition={{ duration: shouldReduceMotion ? 0 : 0.65, ease: MOTION_EASE }}
              className={`relative overflow-hidden rounded-3xl border px-6 py-8 text-center shadow-xs ${STAT_SURFACE_CLASSES[index]}`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1.5 ${stat.accentClass}`}
              />
              <div className="font-display text-4xl font-extrabold text-teal-700 sm:text-5xl">
                {stat.staticDisplay ? (
                  <span>{stat.target}</span>
                ) : (
                  <CountUpNumber target={stat.target} />
                )}
              </div>
              <p className="mt-2 text-base font-semibold text-ink">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
