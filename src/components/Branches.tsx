import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  createFadeUpVariants,
  createStaggerContainerVariants,
  VIEWPORT_ONCE,
} from '../utils/motion';
import { ScrollBgMotifs } from './ScrollBgMotifs';
import { SectionEyebrow } from './SectionEyebrow';

function isPlaceholderValue(value: string): boolean {
  return value.includes('[PLACEHOLDER');
}

export function Branches() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const fadeUp = createFadeUpVariants(shouldReduceMotion);
  const stagger = createStaggerContainerVariants(shouldReduceMotion, 0.1);
  const isDevEnvironment = process.env.NODE_ENV !== 'production';

  return (
    <section
      ref={sectionRef}
      id="branches"
      aria-labelledby="branches-heading"
      className="relative overflow-hidden bg-gradient-to-br from-blush-50/85 via-[#F6EEE3] to-teal-50/85 py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-warm-dots pointer-events-none absolute inset-0 opacity-70"
      />
      <ScrollBgMotifs targetRef={sectionRef} variant="playful" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div variants={fadeUp} className="flex justify-center">
            <SectionEyebrow label="Our Branches" />
          </motion.div>
          <motion.h2
            id="branches-heading"
            variants={fadeUp}
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
          >
            Two welcoming spaces in Kannur
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >
          {SITE_CONFIG.branches.map((branch, index) => {
            const hasPlaceholders =
              isPlaceholderValue(branch.address) ||
              isPlaceholderValue(branch.phone) ||
              isPlaceholderValue(branch.hours) ||
              isPlaceholderValue(branch.mapsUrl);

            return (
              <motion.article
                key={branch.id}
                variants={fadeUp}
                className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-teal-200/80 bg-cream/95 p-7 shadow-xs sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1.5 ${
                    index === 0 ? 'bg-pink-500' : 'bg-teal-600'
                  }`}
                />
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-teal-100 px-3.5 py-1 text-sm font-semibold text-teal-700">
                      {branch.roleLabel}
                    </span>

                    {isDevEnvironment && hasPlaceholders && (
                      <span className="inline-flex items-center rounded-full border border-dashed border-root-400 bg-blush-50 px-3 py-0.5 text-xs font-semibold text-root-600">
                        Update details
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold text-ink">
                    {branch.name}
                  </h3>

                  <dl className="mt-6 space-y-4 text-base text-ink-muted">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-1 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
                      <div className="min-w-0 flex-1">
                        <dt className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                          Address
                        </dt>
                        <dd
                          className={`mt-1 ${
                            isPlaceholderValue(branch.address)
                              ? 'rounded-xl border border-dashed border-root-400/70 bg-blush-50/70 px-3 py-1.5 text-sm italic text-root-600'
                              : ''
                          }`}
                        >
                          {branch.address}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="mt-1 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
                      <div className="min-w-0 flex-1">
                        <dt className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                          Phone
                        </dt>
                        <dd className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                          <a
                            href={branch.phoneHref}
                            className={`inline-flex min-h-11 items-center font-medium ${
                              isPlaceholderValue(branch.phone)
                                ? 'rounded-xl border border-dashed border-root-400/70 bg-blush-50/70 px-3 py-1.5 text-sm italic text-root-600'
                                : 'text-ink underline decoration-teal-300 underline-offset-4 hover:text-teal-700'
                            }`}
                          >
                            {branch.phone}
                          </a>
                          <a
                            href={branch.secondaryPhoneHref}
                            className="inline-flex min-h-11 items-center font-medium text-ink underline decoration-teal-300 underline-offset-4 hover:text-teal-700"
                          >
                            {branch.secondaryPhone}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="mt-1 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
                      <div className="min-w-0 flex-1">
                        <dt className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                          Hours
                        </dt>
                        <dd
                          className={`mt-1 ${
                            isPlaceholderValue(branch.hours)
                              ? 'rounded-xl border border-dashed border-root-400/70 bg-blush-50/70 px-3 py-1.5 text-sm italic text-root-600'
                              : ''
                          }`}
                        >
                          {branch.hours}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="mt-8">
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-bold text-ink transition-colors sm:w-auto ${
                      isPlaceholderValue(branch.mapsUrl)
                        ? 'border-2 border-dashed border-root-400 bg-blush-50 hover:bg-blush-100'
                        : 'bg-pink-500 hover:bg-pink-400'
                    }`}
                  >
                    <span>Get directions</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
