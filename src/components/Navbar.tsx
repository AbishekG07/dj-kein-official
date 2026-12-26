import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Mail, Phone, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface NavbarProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ menuOpen, setMenuOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  const [overLightBand, setOverLightBand] = useState(false);
  const [hoveredPreview, setHoveredPreview] = useState<string>(siteConfig.navItems[2].preview);

  useEffect(() => {
    const checkScroll = () => {
      setScrolled(window.scrollY > 40);
      const lightBands = document.querySelectorAll<HTMLElement>('[data-header-theme="light"]');
      let isLight = false;
      lightBands.forEach((band) => {
        const rect = band.getBoundingClientRect();
        if (rect.top <= 48 && rect.bottom >= 48) {
          isLight = true;
        }
      });
      setOverLightBand(isLight);
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen, setMenuOpen]);

  const useDarkLogo = overLightBand && !menuOpen;

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[120] transition-colors duration-300 ${
          menuOpen
            ? 'bg-transparent'
            : useDarkLogo
              ? 'bg-chalk/85 backdrop-blur-md border-b border-obsidian/10'
              : scrolled
                ? 'bg-obsidian/80 backdrop-blur-md border-b border-white/10'
                : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-20 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Official DJ KEIN Logo — switches cleanly between white & black transparent PNGs */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            aria-label="DJ KEIN Home"
            className="flex items-center gap-3 focus:outline-none"
            data-cursor="action"
          >
            <img
              src={useDarkLogo ? siteConfig.logos.blackOnTransparent : siteConfig.logos.whiteOnTransparent}
              alt="DJ KEIN"
              className="h-6 sm:h-7 w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
            />
            <span
              className={`hidden sm:inline-block h-1.5 w-1.5 bg-crimson transition-opacity duration-300 ${
                scrolled ? 'opacity-100' : 'opacity-80'
              }`}
              aria-hidden="true"
            />
          </a>

          {/* Right minimal controls inspired by reference (= MENU) */}
          <div className="flex items-center gap-5">
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#booking');
              }}
              className={`hidden md:inline-flex items-center gap-1.5 font-heading text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 ${
                useDarkLogo ? 'text-obsidian/80 hover:text-crimson' : 'text-white/80 hover:text-crimson'
              }`}
            >
              Book Now
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="kein-overlay-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.22em] transition-colors duration-300 ${
                menuOpen
                  ? 'text-white hover:text-crimson'
                  : useDarkLogo
                    ? 'text-obsidian hover:text-crimson'
                    : 'text-white hover:text-crimson'
              }`}
            >
              {menuOpen ? (
                <>
                  <span>Close</span>
                  <X className="h-5 w-5" />
                </>
              ) : (
                <>
                  <span className="flex flex-col gap-[5px]" aria-hidden="true">
                    <span className={`block h-[2px] w-6 transition-colors ${useDarkLogo ? 'bg-obsidian' : 'bg-white'}`} />
                    <span className="block h-[2px] w-4 self-end bg-crimson" />
                  </span>
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Kinetic Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="kein-overlay-menu"
            aria-label="Primary navigation"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(100% 0 0 0)' }}
            transition={{ duration: 0.58, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[115] flex flex-col justify-between bg-obsidian pt-20 pb-6 px-6 sm:px-10 lg:px-16 overflow-x-hidden overflow-y-auto"
          >
            <div className="kein-matrix-dark pointer-events-none absolute inset-0 opacity-20" />
            <div className="pointer-events-none absolute -right-40 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-crimson/15 blur-[130px]" />

            <div className="relative mx-auto grid w-full max-w-[1500px] grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
              {/* Oversized numbered nav list sized so 01–08 fit cleanly inside 100svh */}
              <ul className="lg:col-span-7 flex flex-col gap-0.5 sm:gap-1">
                {siteConfig.navItems.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + i * 0.035, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={item.href}
                      onMouseEnter={() => setHoveredPreview(item.preview)}
                      onFocus={() => setHoveredPreview(item.preview)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.href);
                      }}
                      className="group inline-flex items-baseline gap-4 sm:gap-6 py-0.5"
                    >
                      <span className="font-heading text-xs font-medium tracking-[0.2em] text-crimson">
                        {item.index}
                      </span>
                      <span className="font-display text-4xl sm:text-5xl lg:text-[clamp(2.75rem,6.4vh,4.5rem)] leading-[0.9] tracking-monumental text-white transition-all duration-300 group-hover:translate-x-3 group-hover:text-crimson">
                        {item.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Right visual preview plate (desktop) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.22, duration: 0.45 }}
                className="hidden lg:flex lg:col-span-5 flex-col gap-5 items-end"
              >
                <div className="relative aspect-[4/5] w-full max-w-[340px] max-h-[58vh] overflow-hidden border border-white/15 bg-charcoal">
                  <img
                    src={hoveredPreview}
                    alt="DJ KEIN section preview"
                    className="h-full w-full object-cover object-top transition-all duration-500 grade-cinematic-warm"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-crimson/10" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-heading uppercase tracking-[0.22em] text-white/80">
                    <span>DJ KEIN Official</span>
                    <span className="text-crimson">07 Years</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Drawer bottom contact bar */}
            <div className="relative mx-auto mt-10 flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-white/65">
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-crimson" />
                  {siteConfig.contact.email}
                </a>
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-crimson" />
                  {siteConfig.contact.phoneDisplay}
                </a>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5 text-crimson" />
                  {siteConfig.contact.instagramHandle}
                </a>
              </div>
              <p className="font-heading text-[10px] uppercase tracking-[0.24em] text-white/45">
                {siteConfig.footerTagline}
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};
