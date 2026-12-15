import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  CalendarHeart,
  ChevronRight,
  ClipboardCheck,
  HeartHandshake,
  Images,
  MapPin,
  Menu,
  Phone,
  Sprout,
  X,
} from 'lucide-react';
import { showGallery } from '../config/gallery';
import { SITE_CONFIG } from '../config/site';
import { MOTION_EASE } from '../utils/motion';
import { BrandMark } from './BrandMark';

const ALL_NAV_LINKS = [
  {
    label: 'About',
    href: '#about',
    icon: Sprout,
    badgeClass: 'bg-blush-100 text-root-600',
  },
  {
    label: 'Approach',
    href: '#approach',
    icon: HeartHandshake,
    badgeClass: 'bg-teal-100 text-teal-700',
  },
  {
    label: 'Curriculum',
    href: '#curriculum',
    icon: BookOpen,
    badgeClass: 'bg-[#DCF4E5] text-leaf-600',
  },
  {
    label: 'Gallery',
    href: '#gallery',
    icon: Images,
    badgeClass: 'bg-cream-dark text-root-600',
  },
  {
    label: 'Branches',
    href: '#branches',
    icon: MapPin,
    badgeClass: 'bg-blush-100 text-root-600',
  },
  {
    label: 'Admissions',
    href: '#admissions',
    icon: ClipboardCheck,
    badgeClass: 'bg-teal-100 text-teal-700',
  },
  {
    label: 'Contact',
    href: '#contact',
    icon: Phone,
    badgeClass: 'bg-[#DCF4E5] text-leaf-600',
  },
] as const;

const NAV_LINKS = showGallery
  ? ALL_NAV_LINKS
  : ALL_NAV_LINKS.filter((item) => item.href !== '#gallery');

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          scrolled
            ? 'border-b border-teal-200/80 bg-gradient-to-r from-blush-50/92 via-cream/92 to-teal-50/92 backdrop-blur-md shadow-xs'
            : 'border-b border-teal-100/90 bg-gradient-to-r from-blush-50/95 via-cream/95 to-teal-50/95'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <a
            href="#top"
            aria-label={`${SITE_CONFIG.brand.name} — home`}
            className="inline-flex min-h-11 items-center rounded-xl pr-2"
          >
            <BrandMark className="h-16 w-auto sm:h-20" />
            <span className="sr-only">{SITE_CONFIG.brand.name}</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-full px-3.5 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-teal-50 hover:text-teal-700"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            aria-label="Open navigation menu"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-teal-200 bg-teal-50 text-teal-700 transition-colors hover:bg-teal-100 lg:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: MOTION_EASE }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-cream bg-gradient-to-br from-blush-50 via-[#FAF4EC] to-teal-50 px-5 pt-4 pb-6 lg:hidden"
          >
            {/* Subtle background pattern & glow inside overlay */}
            <div
              aria-hidden="true"
              className="bg-soft-dots pointer-events-none fixed inset-0 opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed -top-16 -right-16 h-52 w-52 rounded-full bg-pink-400/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed -bottom-16 -left-16 h-56 w-56 rounded-full bg-teal-300/25 blur-3xl"
            />

            <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-teal-200/70 pb-3">
              <a
                href="#top"
                onClick={() => setMenuOpen(false)}
                aria-label={`${SITE_CONFIG.brand.name} — home`}
                className="inline-flex min-h-11 items-center rounded-xl"
              >
                <BrandMark className="h-14 w-auto" />
                <span className="sr-only">{SITE_CONFIG.brand.name}</span>
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-teal-200 bg-white/90 text-teal-700 shadow-xs transition-colors hover:bg-teal-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation links"
              className="relative z-10 mt-5 flex flex-1 flex-col gap-2.5"
            >
              {NAV_LINKS.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    layout
                    onClick={() => setMenuOpen(false)}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.3,
                      delay: shouldReduceMotion ? 0 : index * 0.035,
                      ease: MOTION_EASE,
                    }}
                    className="group flex min-h-13 items-center justify-between gap-3 rounded-2xl border border-teal-200/65 bg-white/85 px-4 py-3 shadow-2xs backdrop-blur-xs transition-colors hover:border-teal-300 hover:bg-white"
                  >
                    <span className="flex items-center gap-3.5">
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${link.badgeClass}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-lg font-extrabold text-ink">
                        {link.label}
                      </span>
                    </span>
                    <ChevronRight
                      className="h-5 w-5 shrink-0 text-teal-600/75 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>
                );
              })}
            </nav>

            <div className="relative z-10 mt-6 space-y-3 border-t border-teal-200/60 pt-4">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-pink-500 px-4 py-2.5 text-sm font-bold text-ink shadow-xs transition-colors hover:bg-pink-400"
                >
                  <CalendarHeart className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Book a visit</span>
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-teal-700 px-4 py-2.5 text-sm font-semibold text-cream shadow-xs transition-colors hover:bg-teal-600"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call us</span>
                </a>
              </div>

              <p className="text-center text-xs font-medium text-root-600">
                {SITE_CONFIG.brand.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
