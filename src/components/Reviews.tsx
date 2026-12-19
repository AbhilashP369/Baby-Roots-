import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Star } from 'lucide-react';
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
  const stagger = createStaggerContainerVariants(shouldReduceMotion, 0.08);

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
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {REVIEW_ITEMS.map((review, index) => (
            <motion.article
              key={review.id}
              variants={fadeUp}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-teal-200/80 bg-cream/95 p-4 shadow-xs sm:p-5"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1.5 ${
                  index % 2 === 0 ? 'bg-pink-500' : 'bg-teal-600'
                }`}
              />

              <div className="mt-1 overflow-hidden rounded-2xl border border-teal-200/60 bg-[#1f1f1f]">
                <img
                  src={review.image}
                  alt={review.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 px-1">
                <div>
                  <p className="font-display text-sm font-bold text-ink">{review.parentName}</p>
                  {review.stars && (
                    <div
                      className="mt-0.5 flex items-center gap-0.5 text-[#E8A33D]"
                      aria-label={`${review.stars} out of 5 stars`}
                    >
                      {Array.from({ length: review.stars }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  )}
                </div>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                    review.source === 'Google Review'
                      ? 'bg-teal-100 text-teal-700'
                      : 'bg-blush-100 text-root-600'
                  }`}
                >
                  {review.source}
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
