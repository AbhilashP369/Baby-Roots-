import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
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

export function PhotoGallery() {
  const sectionRef = useRef<HTMLElement>(null);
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
  const loopCopies = shouldLoop ? (filteredItems.length <= 2 ? 3 : 2) : 1;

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
    const el = sliderRef.current;
    if (!el) return;
    el.scrollLeft = 0;
  }, [selectedCategory]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Seamless infinite auto-slide loop paused on hover, focus, touch, off-screen, or lightbox open
  useEffect(() => {
    if (!shouldLoop || !isGalleryInView || isPaused || activeIndex !== null) return;

    const el = sliderRef.current;
    if (!el) return;

    let frameId = 0;
    let lastTime = performance.now();
    let carry = 0;
    const speedPxPerSec = 42;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const singleSetWidth = el.scrollWidth / loopCopies;
      if (singleSetWidth > 0) {
        carry += speedPxPerSec * dt;
        const delta = Math.floor(carry);
        if (delta >= 1) {
          carry -= delta;
          let nextLeft = el.scrollLeft + delta;
          if (nextLeft >= singleSetWidth) {
            nextLeft -= singleSetWidth;
          }
          el.scrollLeft = nextLeft;
        }
      }

      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [activeIndex, isGalleryInView, isPaused, loopCopies, shouldLoop]);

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
    pauseTemporarily(2200);

    const step = Math.max(280, Math.round(el.clientWidth * 0.75));
    const singleSetWidth = el.scrollWidth / loopCopies;

    if (shouldLoop && singleSetWidth > 0) {
      if (direction === -1 && el.scrollLeft < step) {
        el.scrollLeft += singleSetWidth;
      } else if (direction === 1 && el.scrollLeft + step >= singleSetWidth * (loopCopies - 1)) {
        el.scrollLeft -= singleSetWidth;
      }
    }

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
        className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#FAF3E8] via-[#FCF7EF] to-teal-50/70 py-16 sm:py-20 lg:py-24"
      >
        <ScrollBgMotifs targetRef={sectionRef} variant="warm" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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

          {/* Centered category tabs ("All", Trip, Activity, Programs, Classroom) */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4">
            <div
              role="group"
              aria-label="Filter gallery by category"
              className="no-scrollbar flex max-w-full items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center"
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
                className={`no-scrollbar flex gap-4 overflow-x-auto pb-3 sm:gap-5 ${
                  filteredItems.length === 1 ? 'justify-center' : ''
                }`}
              >
                <AnimatePresence mode="popLayout">
                  {displaySlides.map(({ item, realIndex, copyIndex }) => {
                    const isDuplicate = copyIndex > 0;
                    return (
                      <motion.div
                        key={`${selectedCategory}-${item.id}-${copyIndex}`}
                        aria-hidden={isDuplicate ? true : undefined}
                        initial={
                          shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, transition: { duration: 0.25, ease: MOTION_EASE } }
                        }
                        viewport={{ once: true, amount: 0.15 }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : {
                                duration: 0.5,
                                delay: Math.min(realIndex * 0.05, 0.25),
                                ease: MOTION_EASE,
                              }
                        }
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
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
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
