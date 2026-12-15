import { motion, useReducedMotion } from 'framer-motion';
import { CalendarHeart, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MOTION_EASE } from '../utils/motion';

const heroImages = import.meta.glob('../assets/hero-placeholder.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const heroImageSrc = Object.values(heroImages)[0] ?? null;
const HEADLINE_WORDS = SITE_CONFIG.brand.tagline.split(' ');

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.06,
      },
    },
  };

  const wordVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 6 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.48, ease: MOTION_EASE },
        },
      };

  const followDelay = shouldReduceMotion ? 0 : 0.52;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-gradient-to-br from-blush-50/90 via-cream to-teal-50"
    >
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle, rgba(240, 120, 152, 0.16) 0%, transparent 70%)',
        }}
        className="pointer-events-none absolute -top-20 left-4 h-72 w-72 rounded-full"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle, rgba(122, 194, 198, 0.22) 0%, transparent 70%)',
        }}
        className="pointer-events-none absolute right-2 -bottom-16 h-80 w-80 rounded-full"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
        <div className="relative overflow-hidden rounded-3xl border border-teal-200/80 bg-gradient-to-br from-[#FBF8F3] via-[#FBF8F3] to-[#E6F4EC] shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
            {/* Illustration panel: full uncropped showcase on top for mobile/tablet, right column on desktop */}
            <div className="relative order-1 aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[500px]">
              {heroImageSrc ? (
                <img
                  src={heroImageSrc}
                  sizes="(max-width: 1024px) 100vw, 680px"
                  alt={SITE_CONFIG.hero.imageAlt}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[58%_35%] sm:object-center"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#D8EFE2] via-cream to-[#FBEAF0]" />
              )}

              {/* Subtle edge feather into the cream card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#FBF8F3] to-transparent lg:inset-y-0 lg:right-auto lg:left-0 lg:h-full lg:w-16 lg:bg-gradient-to-r lg:from-[#FBF8F3] lg:to-transparent"
              />
            </div>

            {/* Text & CTA panel: clean & readable below image on mobile, left column on desktop */}
            <div className="relative z-10 order-2 flex flex-col justify-center px-5 pt-4 pb-16 sm:px-10 sm:pt-6 sm:pb-20 lg:order-1 lg:col-span-5 lg:py-14 lg:pr-6 lg:pl-12">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-cream px-3.5 py-1 text-xs font-semibold text-teal-700 shadow-2xs sm:px-4 sm:py-1.5 sm:text-sm">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-leaf-500" />
                  Kannur, Kerala • Since 2022
                </span>

                <motion.h1
                  id="hero-heading"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="mt-4 flex flex-wrap gap-x-2.5 gap-y-1 font-display text-3xl font-extrabold leading-tight tracking-tight text-green-dark sm:mt-5 sm:gap-x-3 sm:text-5xl lg:text-[2.85rem] xl:text-5xl"
                >
                  {HEADLINE_WORDS.map((word, index) => (
                    <motion.span
                      key={`${word}-${index}`}
                      variants={wordVariants}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.h1>

                <motion.p
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: followDelay,
                    ease: MOTION_EASE,
                  }}
                  className="mt-4 max-w-lg text-base leading-relaxed text-green-dark-muted sm:mt-5 sm:text-lg"
                >
                  {SITE_CONFIG.brand.heroSubtext}
                </motion.p>

                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: shouldReduceMotion ? 0 : followDelay + 0.14,
                    ease: MOTION_EASE,
                  }}
                  className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
                >
                  <a
                    href="#contact"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-pink-500 px-6 py-3 text-base font-bold text-ink shadow-md transition-colors hover:bg-pink-400"
                  >
                    <CalendarHeart className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Book a visit</span>
                  </a>

                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-green-dark/45 bg-white/85 px-6 py-3 text-base font-semibold text-green-dark transition-colors hover:bg-green-dark hover:text-cream"
                  >
                    <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Call us</span>
                  </a>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Growing root SVG along the bottom edge of the hero card */}
          <svg
            viewBox="0 0 600 48"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-2.5 left-0 z-20 h-9 w-full px-5 sm:bottom-3.5 sm:h-10 sm:px-10 lg:px-12"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M 4 32 C 88 32, 120 12, 200 22 C 285 33, 340 42, 430 22 C 490 9, 540 16, 586 20"
              stroke="#008240"
              strokeWidth={2}
              strokeLinecap="round"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 2.4, ease: MOTION_EASE }
              }
            />
            <motion.circle
              cx="586"
              cy="20"
              r="5"
              fill="#00A651"
              initial={shouldReduceMotion ? { scale: 1 } : { scale: 0 }}
              animate={{ scale: 1 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { delay: 2.35, duration: 0.35, ease: MOTION_EASE }
              }
              style={{ transformOrigin: '586px 20px' }}
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
