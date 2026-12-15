import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HeartHandshake, MessageCircleHeart, Sparkles, Trees } from 'lucide-react';
import {
  createFadeUpVariants,
  createStaggerContainerVariants,
  MOTION_EASE,
  VIEWPORT_ONCE,
} from '../utils/motion';
import { ScrollBgMotifs } from './ScrollBgMotifs';
import { SectionEyebrow } from './SectionEyebrow';

const APPROACH_CARDS = [
  {
    step: '01',
    title: 'Caring and sharing',
    description: 'Children learn kindness and sharing in a warm, home-like setting.',
    icon: HeartHandshake,
    cardClass: 'border-pink-400/45 bg-blush-50/90 hover:border-pink-500/65',
    barClass: 'bg-pink-500',
    iconTileClass: 'bg-pink-500 text-white shadow-sm',
    badgeClass: 'bg-blush-100 text-root-600',
    glowClass: 'bg-pink-400/15',
  },
  {
    step: '02',
    title: 'English speaking',
    description: 'Children develop good English speaking skills.',
    icon: MessageCircleHeart,
    cardClass: 'border-teal-300/60 bg-teal-50/95 hover:border-teal-500/65',
    barClass: 'bg-teal-600',
    iconTileClass: 'bg-teal-600 text-white shadow-sm',
    badgeClass: 'bg-teal-100 text-teal-700',
    glowClass: 'bg-teal-300/20',
  },
  {
    step: '03',
    title: 'Indoor and outdoor activities',
    description: 'Indoor and outdoor activities, plus a weekly outing.',
    icon: Trees,
    cardClass: 'border-leaf-500/35 bg-[#EFFAF3] hover:border-leaf-600/55',
    barClass: 'bg-leaf-500',
    iconTileClass: 'bg-leaf-600 text-white shadow-sm',
    badgeClass: 'bg-[#DCF4E5] text-leaf-600',
    glowClass: 'bg-leaf-500/12',
  },
  {
    step: '04',
    title: 'Independence',
    description: 'Children learn to eat on their own and keep themselves clean and hygienic.',
    icon: Sparkles,
    cardClass: 'border-root-400/50 bg-[#FCF5EC] hover:border-root-600/50',
    barClass: 'bg-root-400',
    iconTileClass: 'bg-root-600 text-white shadow-sm',
    badgeClass: 'bg-cream-dark text-root-600',
    glowClass: 'bg-root-400/20',
  },
] as const;

export function Approach() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const fadeUp = createFadeUpVariants(shouldReduceMotion);
  const stagger = createStaggerContainerVariants(shouldReduceMotion, 0.1);

  return (
    <section
      ref={sectionRef}
      id="approach"
      aria-labelledby="approach-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#F3E9DC] via-[#F7EFE5] to-blush-50/75 py-16 sm:py-20 lg:py-24"
    >
      <ScrollBgMotifs targetRef={sectionRef} variant="playful" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center justify-center">
            <span className="inline-flex items-center rounded-full border border-teal-200 bg-cream px-4 py-1.5 shadow-2xs">
              <SectionEyebrow label="Our Approach" />
            </span>
          </motion.div>

          <motion.h2
            id="approach-heading"
            variants={fadeUp}
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
          >
            Warm care built around everyday habits
          </motion.h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {APPROACH_CARDS.map((card, index) => {
            const Icon = card.icon;
            // Cards 1 & 3 (index 0, 2) enter from left (-24px); cards 2 & 4 (index 1, 3) from right (+24px)
            const initialX = index % 2 === 0 ? -24 : 24;

            return (
              <motion.article
                key={card.title}
                initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: initialX }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.65, delay: index * 0.1, ease: MOTION_EASE }
                }
                className={`approach-card group relative flex flex-col overflow-hidden rounded-3xl border p-6 shadow-xs hover:shadow-lg sm:p-7 ${card.cardClass}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1.5 ${card.barClass}`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-8 -bottom-8 h-28 w-28 rounded-full transition-transform duration-300 group-hover:scale-110 ${card.glowClass}`}
                />

                <div className="relative flex items-center justify-between gap-3">
                  <div
                    className={`approach-icon inline-flex h-14 w-14 items-center justify-center rounded-2xl ${card.iconTileClass}`}
                  >
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-display text-xs font-extrabold tracking-wide ${card.badgeClass}`}
                  >
                    {card.step}
                  </span>
                </div>

                <h3 className="relative mt-6 font-display text-xl font-extrabold leading-snug text-ink">
                  {card.title}
                </h3>
                <p className="relative mt-2.5 text-base leading-relaxed text-ink-muted">
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
