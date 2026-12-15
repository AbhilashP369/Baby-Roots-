import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { REVIEW_ITEMS } from '../config/reviews';
import {
  createFadeUpVariants,
  createStaggerContainerVariants,
  VIEWPORT_ONCE,
} from '../utils/motion';
import { ScrollBgMotifs } from './ScrollBgMotifs';
import { SectionEyebrow } from './SectionEyebrow';

export function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const fadeUp = createFadeUpVariants(shouldReduceMotion);
  const stagger = createStaggerContainerVariants(shouldReduceMotion, 0.1);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-cream via-[#FAF3EA] to-teal-50/70 py-16 sm:py-20 lg:py-24"
    >
      <ScrollBgMotifs targetRef={sectionRef} variant="warm" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div variants={fadeUp} className="flex justify-center">
            <SectionEyebrow label="PARENT REVIEWS" />
          </motion.div>
          <motion.h2
            id="reviews-heading"
            variants={fadeUp}
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
          >
            What parents say about Baby Roots
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {REVIEW_ITEMS.map((review, index) => (
            <motion.article
              key={review.id}
              variants={fadeUp}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-teal-200/80 bg-cream/95 p-6 shadow-xs sm:p-7"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1.5 ${
                  index % 2 === 0 ? 'bg-pink-500' : 'bg-teal-600'
                }`}
              />

              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blush-100 text-root-600">
                  <Quote className="h-5 w-5" aria-hidden="true" />
                </div>

                {review.image ? (
                  <img
                    src={review.image}
                    alt={`Parent review from ${review.parentName}`}
                    loading="lazy"
                    decoding="async"
                    className="mt-4 w-full rounded-2xl border border-teal-200/60 object-contain"
                  />
                ) : (
                  <p className="mt-4 text-base leading-relaxed text-ink-muted">
                    {review.quote}
                  </p>
                )}
              </div>

              <div className="mt-6 border-t border-teal-100 pt-4">
                <p className="font-display text-base font-bold text-ink">
                  {review.parentName}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                  {review.branch}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
