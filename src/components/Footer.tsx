import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandMark } from './BrandMark';
import { EmailLogo, FacebookLogo, InstagramLogo } from './SocialIcons';

export function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <footer
        id="contact"
        aria-labelledby="contact-heading"
        className="border-t border-teal-200 bg-teal-700 pb-16 text-cream sm:pb-0"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center rounded-3xl bg-cream px-5 py-3 shadow-sm">
                <BrandMark className="h-24 w-auto sm:h-28" />
              </div>

              <p className="mt-5 max-w-xl font-display text-xl font-bold leading-snug text-cream sm:text-2xl">
                {SITE_CONFIG.brand.closingLine}
              </p>

              <p className="mt-3 text-base text-cream/85">{SITE_CONFIG.brand.tagline}</p>
            </div>

            <div className="lg:col-span-4">
              <h2
                id="contact-heading"
                className="font-display text-lg font-bold text-cream"
              >
                Contact
              </h2>

              <ul className="mt-4 space-y-3 text-base">
                <li>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="group flex min-h-12 items-center gap-3 rounded-2xl border border-cream/15 bg-cream/10 px-4 py-2.5 text-cream transition-colors hover:border-cream/30 hover:bg-cream/15"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream text-teal-700 shadow-xs">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-medium">{SITE_CONFIG.contact.phone}</span>
                  </a>
                </li>

                <li>
                  <a
                    href={SITE_CONFIG.contact.secondaryPhoneHref}
                    className="group flex min-h-12 items-center gap-3 rounded-2xl border border-cream/15 bg-cream/10 px-4 py-2.5 text-cream transition-colors hover:border-cream/30 hover:bg-cream/15"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream text-teal-700 shadow-xs">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-medium">{SITE_CONFIG.contact.secondaryPhone}</span>
                  </a>
                </li>

                <li>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="group flex min-h-12 items-center gap-3 rounded-2xl border border-cream/15 bg-cream/10 px-4 py-2.5 text-cream transition-colors hover:border-cream/30 hover:bg-cream/15"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream shadow-xs">
                      <EmailLogo className="h-6 w-6" />
                    </span>
                    <span className="min-w-0 truncate font-medium">
                      {SITE_CONFIG.contact.email}
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-display text-lg font-bold text-cream">Follow us</h2>
              <ul className="mt-4 space-y-3 text-base">
                {SITE_CONFIG.socialLinks.map((social) => {
                  const isInstagram = social.id === 'instagram';
                  const subtitle = isInstagram ? '@babyrootsdaycare' : 'Facebook page';

                  return (
                    <li key={social.id}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-cream/15 bg-cream/10 px-4 py-2.5 text-cream transition-colors hover:border-cream/30 hover:bg-cream/15"
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream shadow-xs">
                            {isInstagram ? (
                              <InstagramLogo className="h-6 w-6" />
                            ) : (
                              <FacebookLogo className="h-6 w-6" />
                            )}
                          </span>
                          <span className="min-w-0">
                            <span className="block font-display text-base font-bold leading-tight text-cream">
                              {social.label}
                            </span>
                            <span className="block truncate text-xs text-cream/80">
                              {subtitle}
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-cream/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cream"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-cream/20 pt-8 text-sm text-cream/85 sm:flex-row sm:items-center">
            <p>{SITE_CONFIG.copyright}</p>
            <p>Talap, Kannur &amp; Onden Paramp, Kerala</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button fixed to bottom-right with soft pulse ring */}
      <div className="fixed right-4 bottom-4 z-30 sm:right-6 sm:bottom-6">
        {!shouldReduceMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
            transition={{
              duration: 2.4,
              ease: 'easeOut',
              repeat: Infinity,
              repeatDelay: 1.6,
            }}
            className="pointer-events-none absolute inset-0 rounded-full bg-leaf-500"
          />
        )}
        <a
          href={SITE_CONFIG.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Baby Roots on WhatsApp"
          className="relative inline-flex min-h-12 items-center gap-2 rounded-full bg-leaf-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-leaf-500 sm:px-5"
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
