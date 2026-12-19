import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type PanInfo,
} from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../config/gallery';
import { MOTION_EASE } from '../utils/motion';
import { ScrollBgMotifs } from './ScrollBgMotifs';
import { SectionEyebrow } from './SectionEyebrow';

type CategoryFilter = 'All' | GalleryCategory;

function GalleryCardMedia({
  item,
  eager,
  isLightbox = false,
}: {
  item: GalleryItem;
  eager?: boolean;
  isLightbox?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const imgSrc = isLightbox ? item.src : item.thumb || item.src;

  if (failed) {
    return (
      <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-3 bg-[#E7F3EC] p-6 text-center text-teal-700">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream shadow-xs">
          <Camera className="h-6 w-6" aria-hidden="true" />
        </span>
        <span className="text-xs font-semibold text-ink-muted">{item.caption}</span>
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={item.alt}
      loading={isLightbox || eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={
        isLightbox
          ? 'max-h-[70vh] w-full rounded-xl object-contain select-none'
          : `gallery-card-img h-full w-full object-cover ${item.objectPosClass ?? 'object-center'}`
      }
    />
  );
}

interface ScatteredPolaroidConfig {
  item: GalleryItem;
  topClass: string;
  leftClass: string;
  startRotate: number;
  dir: -1 | 1;
  range: readonly [number, number];
  zIndex: number;
  desktopOnly?: boolean;
}

const SCATTERED_POLAROIDS: ScatteredPolaroidConfig[] = [
  // Batch 1 (frontmost, parts first: 0.04 -> 0.24)
  {
    item: GALLERY_ITEMS[0],
    topClass: 'top-[4%] sm:top-[6%]',
    leftClass: 'left-[4%] sm:left-[12%]',
    startRotate: -9,
    dir: -1,
    range: [0.04, 0.24],
    zIndex: 55,
  },
  {
    item: GALLERY_ITEMS[1],
    topClass: 'top-[8%] sm:top-[10%]',
    leftClass: 'left-[48%] sm:left-[56%]',
    startRotate: 8,
    dir: 1,
    range: [0.04, 0.24],
    zIndex: 54,
    desktopOnly: true,
  },
  // Batch 2 (0.20 -> 0.40)
  {
    item: GALLERY_ITEMS[6] ?? GALLERY_ITEMS[2],
    topClass: 'top-[32%] sm:top-[28%]',
    leftClass: 'left-[10%] sm:left-[24%]',
    startRotate: 7,
    dir: -1,
    range: [0.2, 0.4],
    zIndex: 45,
    desktopOnly: true,
  },
  {
    item: GALLERY_ITEMS[7] ?? GALLERY_ITEMS[3],
    topClass: 'top-[30%] sm:top-[26%]',
    leftClass: 'left-[50%] sm:left-[64%]',
    startRotate: -7,
    dir: 1,
    range: [0.2, 0.4],
    zIndex: 44,
  },
  // Batch 3 (0.36 -> 0.56)
  {
    item: GALLERY_ITEMS[8] ?? GALLERY_ITEMS[4],
    topClass: 'top-[14%] sm:top-[4%]',
    leftClass: 'left-[26%] sm:left-[36%]',
    startRotate: -4,
    dir: -1,
    range: [0.36, 0.56],
    zIndex: 35,
  },
  {
    item: GALLERY_ITEMS[9] ?? GALLERY_ITEMS[5],
    topClass: 'top-[48%] sm:top-[44%]',
    leftClass: 'left-[44%] sm:left-[48%]',
    startRotate: 10,
    dir: 1,
    range: [0.36, 0.56],
    zIndex: 34,
    desktopOnly: true,
  },
  // Batch 4 (0.52 -> 0.72)
  {
    item: GALLERY_ITEMS[10] ?? GALLERY_ITEMS[1],
    topClass: 'top-[52%] sm:top-[46%]',
    leftClass: 'left-[2%] sm:left-[6%]',
    startRotate: -11,
    dir: -1,
    range: [0.52, 0.72],
    zIndex: 25,
    desktopOnly: true,
  },
  {
    item: GALLERY_ITEMS[4],
    topClass: 'top-[2%] sm:top-[4%]',
    leftClass: 'left-[52%] sm:left-[72%]',
    startRotate: 6,
    dir: 1,
    range: [0.52, 0.72],
    zIndex: 24,
  },
  // Batch 5 (innermost, parts last: 0.68 -> 0.88)
  {
    item: GALLERY_ITEMS[3],
    topClass: 'top-[22%] sm:top-[22%]',
    leftClass: 'left-[-2%] sm:left-[2%]',
    startRotate: 5,
    dir: -1,
    range: [0.68, 0.88],
    zIndex: 15,
  },
  {
    item: GALLERY_ITEMS[0],
    topClass: 'top-[42%] sm:top-[38%]',
    leftClass: 'left-[24%] sm:left-[30%]',
    startRotate: -6,
    dir: -1,
    range: [0.68, 0.88],
    zIndex: 14,
    desktopOnly: true,
  },
  {
    item: GALLERY_ITEMS[2],
    topClass: 'top-[46%] sm:top-[42%]',
    leftClass: 'left-[54%] sm:left-[70%]',
    startRotate: -9,
    dir: 1,
    range: [0.68, 0.88],
    zIndex: 13,
  },
  {
    item: GALLERY_ITEMS[5],
    topClass: 'top-[18%] sm:top-[16%]',
    leftClass: 'left-[34%] sm:left-[44%]',
    startRotate: 4,
    dir: 1,
    range: [0.68, 0.88],
    zIndex: 12,
    desktopOnly: true,
  },
];

function PolaroidCard({
  config,
  progress,
}: {
  config: ScatteredPolaroidConfig;
  progress: MotionValue<number>;
}) {
  const [start, end] = config.range;
  const targetX = config.dir === -1 ? '-220%' : '220%';
  const targetRotate = config.startRotate + config.dir * 22;

  const x = useTransform(progress, [start, end], ['0%', targetX]);
  const rotate = useTransform(progress, [start, end], [config.startRotate, targetRotate]);
  const opacity = useTransform(progress, [start, end - 0.03, end], [1, 0.95, 0]);

  return (
    <motion.div
      style={{ x, rotate, opacity, zIndex: config.zIndex, willChange: 'transform, opacity' }}
      className={`pointer-events-none absolute w-[48%] max-w-[205px] rounded-md border border-stone-200/90 bg-white p-2 pb-6 shadow-md sm:w-[27%] sm:max-w-[250px] sm:p-2.5 sm:pb-9 sm:shadow-xl ${
        config.desktopOnly ? 'hidden sm:block' : ''
      } ${config.topClass} ${config.leftClass}`}
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-teal-50">
        <img
          src={config.item.thumb || config.item.src}
          alt=""
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${config.item.objectPosClass ?? 'object-center'}`}
        />
      </div>
    </motion.div>
  );
}

export function PhotoGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerMapRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastOpenedIdRef = useRef<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const isGalleryInView = useInView(sectionRef, { amount: 'some' });
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 5-batch sequential parting curtain pinned while scrolling down over the visible gallery
  const { scrollYProgress: curtainProgress } = useScroll({
    target: pinWrapperRef,
    offset: ['start start', 'end end'],
  });

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      All: GALLERY_ITEMS.length,
      Trip: 0,
      Activity: 0,
      Programs: 0,
      Classroom: 0,
    };
    for (const item of GALLERY_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] ?? null : null;
  const shouldLoop = !shouldReduceMotion && filteredItems.length > 1;
  const loopCopies = shouldLoop ? 2 : 1;

  const displaySlides = useMemo(() => {
    const slides: Array<{ item: GalleryItem; realIndex: number; copyIndex: number }> = [];
    for (let copyIndex = 0; copyIndex < loopCopies; copyIndex += 1) {
      filteredItems.forEach((item, realIndex) => {
        slides.push({ item, realIndex, copyIndex });
      });
    }
    return slides;
  }, [filteredItems, loopCopies]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const pauseTemporarily = (delayMs = 1800) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsPaused(true);
    resumeTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, delayMs);
  };

  const scrollSliderBy = (direction: -1 | 1) => {
    const el = sliderRef.current;
    if (!el) return;
    pauseTemporarily(2000);
    const step = Math.max(260, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction * step,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  const closeLightbox = useCallback(() => {
    const returnId = lastOpenedIdRef.current;
    setActiveIndex(null);
    requestAnimationFrame(() => {
      if (returnId) {
        triggerMapRef.current[returnId]?.focus();
      }
    });
  }, []);

  const showPrev = useCallback(() => {
    if (filteredItems.length <= 1) return;
    setActiveIndex((prev) => {
      if (prev === null) return 0;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    if (filteredItems.length <= 1) return;
    setActiveIndex((prev) => {
      if (prev === null) return 0;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex !== null && activeIndex >= filteredItems.length) {
      setActiveIndex(null);
    }
  }, [activeIndex, filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null || filteredItems.length <= 1) return;

    const prevItem = filteredItems[(activeIndex - 1 + filteredItems.length) % filteredItems.length];
    const nextItem = filteredItems[(activeIndex + 1) % filteredItems.length];

    [prevItem, nextItem].forEach((item) => {
      if (!item) return;
      const img = new Image();
      img.src = item.src;
    });
  }, [activeIndex, filteredItems]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (shouldReduceMotion || filteredItems.length <= 1) return;
    if (info.offset.x < -80) {
      showNext();
    } else if (info.offset.x > 80) {
      showPrev();
    }
  };

  const categoryOptions: CategoryFilter[] = ['All', ...GALLERY_CATEGORIES];

  return (
    <>
      <section
        ref={sectionRef}
        id="gallery"
        aria-labelledby="gallery-heading"
        className="relative scroll-mt-24 overflow-x-clip bg-gradient-to-b from-[#FAF3E8] via-[#FCF7EF] to-teal-50/70 py-16 sm:py-20 lg:py-24"
      >
        <ScrollBgMotifs targetRef={sectionRef} variant="warm" />

        <div
          ref={pinWrapperRef}
          className={`relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
            shouldReduceMotion ? '' : 'h-[175vh] sm:h-[215vh]'
          }`}
        >
          <div
            className={
              shouldReduceMotion
                ? ''
                : 'sticky top-20 flex min-h-[calc(100vh-5rem)] flex-col justify-center overflow-x-clip py-4'
            }
          >
            {/* Center-aligned header */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={
                shouldReduceMotion ? { duration: 0 } : { duration: 0.6, ease: MOTION_EASE }
              }
              className="mx-auto max-w-2xl text-center"
            >
              <div className="flex justify-center">
                <SectionEyebrow label="GALLERY" />
              </div>
              <h2
                id="gallery-heading"
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
              >
                Moments of calm, play, and discovery
              </h2>
              <p className="mt-2 text-base text-ink-muted">
                Swipe or use arrows to browse — tap any photo to view larger.
              </p>
            </motion.div>

            {/* 5-batch parting curtain over the always-visible normal gallery */}
            <div className="relative mt-8">
              {!shouldReduceMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-2 -top-4 -bottom-4 z-30 min-h-[420px] overflow-hidden sm:-inset-x-4 sm:min-h-[480px]"
                >
                  {SCATTERED_POLAROIDS.map((polaroid, idx) => (
                    <PolaroidCard
                      key={idx}
                      config={polaroid}
                      progress={curtainProgress}
                    />
                  ))}
                </div>
              )}

              <div>
              {/* Centered category tabs ("All", Trip, Activity, Programs, Classroom) */}
              <div className="flex flex-col items-center justify-center gap-4">
                <div
                  role="group"
                  aria-label="Filter gallery by category"
                  className="flex max-w-full flex-wrap items-center justify-center gap-2 pb-1"
                >
                  {categoryOptions.map((category) => {
                    const active = selectedCategory === category;
                    const count = categoryCounts[category];
                    return (
                      <button
                        key={category}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedCategory(category)}
                        className={`min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                          active
                            ? 'border-pink-500 bg-pink-500 text-ink shadow-xs'
                            : 'border-teal-200/80 bg-cream/90 text-ink-muted hover:border-teal-300 hover:bg-teal-50 hover:text-ink'
                        }`}
                      >
                        <span>{category}</span>{' '}
                        <span className={active ? 'text-ink/80' : 'text-ink-muted/80'}>({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>

          {/* Minimal Horizontal Side Slider */}
          {filteredItems.length === 0 ? (
            <div className="mx-auto mt-8 max-w-md rounded-3xl border border-teal-200/80 bg-cream/95 p-8 text-center shadow-xs">
              <p className="font-display text-lg font-bold text-ink">
                No photos in this category yet. Check back soon.
              </p>
            </div>
          ) : (
            <div
              className="relative mt-8"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsPaused(false);
                }
              }}
              onTouchStart={() => {
                if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
                setIsPaused(true);
              }}
              onTouchEnd={() => pauseTemporarily(2000)}
            >
              <div
                ref={sliderRef}
                aria-label="Gallery slides"
                className="no-scrollbar overflow-x-auto pb-3"
              >
                <div
                  data-paused={!isGalleryInView || isPaused || activeIndex !== null ? 'true' : 'false'}
                  className={`flex w-max gap-4 sm:gap-5 ${
                    shouldLoop ? 'gallery-marquee-track' : 'mx-auto'
                  }`}
                >
                  {displaySlides.map(({ item, realIndex, copyIndex }) => {
                    const isDuplicate = copyIndex > 0;
                    return (
                      <div
                        key={`${selectedCategory}-${item.id}-${copyIndex}`}
                        aria-hidden={isDuplicate ? true : undefined}
                        className="w-[78vw] max-w-[340px] shrink-0 sm:w-[320px] lg:w-[350px]"
                      >
                        <motion.button
                          ref={(el) => {
                            if (!isDuplicate) {
                              triggerMapRef.current[item.id] = el;
                            }
                          }}
                          type="button"
                          tabIndex={isDuplicate ? -1 : 0}
                          onClick={() => {
                            lastOpenedIdRef.current = item.id;
                            setActiveIndex(realIndex);
                          }}
                          whileTap={
                            shouldReduceMotion
                              ? undefined
                              : {
                                  scale: 0.97,
                                  transition: { type: 'spring', stiffness: 420, damping: 28 },
                                }
                          }
                          aria-label={`Open photo: ${item.caption}`}
                          className="gallery-card group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-teal-200/80 bg-cream text-left shadow-xs hover:shadow-md"
                        >
                          <GalleryCardMedia item={item} eager={!isDuplicate && realIndex < 3} />

                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent"
                          />

                          <div className="gallery-caption-overlay pointer-events-none absolute inset-x-0 bottom-0 p-4">
                            <span className="inline-block rounded-full bg-cream/95 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-teal-700">
                              {item.category}
                            </span>
                            <p className="mt-1.5 line-clamp-2 font-display text-sm font-bold leading-snug text-cream sm:text-base">
                              {item.caption}
                            </p>
                          </div>
                        </motion.button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Minimal centered arrow controls */}
              {filteredItems.length > 1 && (
                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollSliderBy(-1)}
                    aria-label="Slide gallery left"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-teal-200 bg-cream text-teal-700 shadow-2xs transition-colors hover:bg-teal-50"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollSliderBy(1)}
                    aria-label="Slide gallery right"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-teal-200 bg-cream text-teal-700 shadow-2xs transition-colors hover:bg-teal-50"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Lightbox dialog */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo preview: ${activeItem.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: MOTION_EASE }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo preview"
              className="absolute top-4 right-4 z-20 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:bg-black/80"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              onClick={(event) => event.stopPropagation()}
              className="relative flex w-full max-w-4xl items-center justify-center gap-4"
            >
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="hidden min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:bg-black/80 sm:inline-flex"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
              )}

              <motion.div
                key={activeItem.id}
                initial={
                  shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  shouldReduceMotion ? { opacity: 0, scale: 1 } : { opacity: 0, scale: 0.96 }
                }
                transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: MOTION_EASE }}
                className="flex w-full max-w-2xl flex-col items-center overflow-hidden rounded-2xl bg-cream/95 p-3 shadow-2xl sm:p-4"
              >
                <motion.div
                  drag={shouldReduceMotion || filteredItems.length <= 1 ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={handleDragEnd}
                  className="flex w-full cursor-grab items-center justify-center overflow-hidden rounded-xl bg-teal-50 active:cursor-grabbing"
                >
                  <GalleryCardMedia item={activeItem} isLightbox />
                </motion.div>

                <div className="mt-4 w-full px-1 text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-teal-100 px-3 py-0.5 text-xs font-bold text-teal-700">
                      {activeItem.category}
                    </span>
                    <span className="text-xs font-semibold text-ink-muted">
                      {activeIndex + 1} / {filteredItems.length}
                    </span>
                  </div>

                  <p className="mt-2 font-display text-lg font-bold text-ink">
                    {activeItem.caption}
                  </p>
                </div>
              </motion.div>

              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="hidden min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:bg-black/80 sm:inline-flex"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              )}
            </div>

            {filteredItems.length > 1 && (
              <div
                onClick={(event) => event.stopPropagation()}
                className="mt-4 flex items-center gap-4 sm:hidden"
              >
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:bg-black/80"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <span className="min-w-16 text-center text-sm font-semibold text-white">
                  {activeIndex + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:bg-black/80"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
