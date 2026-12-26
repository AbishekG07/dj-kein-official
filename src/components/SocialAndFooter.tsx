import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Disc3,
  Globe,
  Instagram,
  MapPin,
  Radio,
  Share2,
  Youtube,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { MagneticButton } from './MagneticButton';

interface SocialAndFooterProps {
  onBook: () => void;
}

const iconFor = (id: string) => {
  switch (id) {
    case 'instagram':
      return <Instagram className="h-5 w-5" />;
    case 'youtube':
      return <Youtube className="h-5 w-5" />;
    case 'facebook':
      return <Share2 className="h-5 w-5" />;
    case 'soundcloud':
      return <Radio className="h-5 w-5" />;
    case 'mixcloud':
      return <Disc3 className="h-5 w-5" />;
    default:
      return <Globe className="h-5 w-5" />;
  }
};

export const SocialAndFooter: React.FC<SocialAndFooterProps> = ({
  onBook,
}) => {
  const year = new Date().getFullYear();

  return (
    <>
      {/* SECTION 09 — SOCIAL MEDIA */}
      <section
        id="social"
        className="relative overflow-hidden bg-charcoal py-24 sm:py-32 border-t border-white/10"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/15">
            <div>
              <p className="flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.26em] text-crimson">
                <span className="h-[1px] w-8 bg-crimson" aria-hidden="true" />
                08 — Social Channels
              </p>
              <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[6rem] leading-[0.88] tracking-[0.02em] text-white">
                FOLLOW
                <span className="block text-stroke-white-strong">THE VIBE.</span>
              </h2>
            </div>

            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-white hover:text-crimson transition-colors"
            >
              Official Instagram {siteConfig.contact.instagramHandle}
              <ArrowUpRight className="h-4 w-4 text-crimson" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {siteConfig.socials.map((social, idx) => {
              const isActive = social.status === 'active' && Boolean(social.url);
              const content = (
                <div className="flex h-full flex-col justify-between gap-8">
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center border transition-colors ${
                        isActive
                          ? 'border-crimson bg-crimson text-white'
                          : 'border-white/15 bg-obsidian text-white/45'
                      }`}
                    >
                      {iconFor(social.id)}
                    </span>
                    {isActive ? (
                      <ArrowUpRight className="h-4 w-4 text-crimson transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    ) : (
                      <span className="font-heading text-[9px] uppercase tracking-[0.2em] text-white/40">
                        Link Soon
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className={`font-display text-3xl tracking-[0.03em] ${isActive ? 'text-white' : 'text-white/60'}`}>
                      {social.label}
                    </h3>
                    <p className={`mt-1 font-heading text-[11px] uppercase tracking-[0.16em] ${isActive ? 'text-crimson' : 'text-white/40'}`}>
                      {social.handle}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/50">
                      {social.description}
                    </p>
                  </div>
                </div>
              );

              return (
                <motion.div
                  key={social.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.38, delay: idx * 0.04 }}
                >
                  {isActive && social.url ? (
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block h-full border border-crimson/60 bg-obsidian p-6 transition-colors hover:bg-graphite"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="block h-full border border-dashed border-white/15 bg-obsidian/60 p-6">
                      {content}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10 — FOOTER */}
      <footer className="relative overflow-hidden bg-obsidian border-t border-white/15 pt-16 sm:pt-24 pb-12">
        <div className="kein-matrix-dark pointer-events-none absolute inset-x-0 top-0 h-16 opacity-25" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
            {/* Official Logo & Brand Statement */}
            <div className="lg:col-span-5">
              <img
                src={siteConfig.logos.whiteOnTransparent}
                alt="DJ KEIN official logo"
                className="h-10 sm:h-12 w-auto object-contain"
              />
              <p className="mt-5 font-display text-3xl sm:text-4xl leading-[0.95] tracking-[0.03em] text-white">
                {siteConfig.footerTagline}
              </p>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/55">
                {siteConfig.yearsExperience} years crafting seamless private event soundtracks across weddings, Sangeeths, corporate events, birthdays, and exclusive celebrations.
              </p>
              <div className="mt-7">
                <MagneticButton variant="crimson" size="md" onClick={onBook}>
                  Book DJ KEIN
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-3">
              <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.26em] text-crimson">
                Navigate
              </p>
              <ul className="mt-5 grid grid-cols-2 lg:grid-cols-1 gap-y-2.5 gap-x-6 text-sm text-white/70">
                {siteConfig.navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="transition-colors hover:text-white inline-flex items-center gap-2"
                    >
                      <span className="text-[10px] font-mono text-crimson">{item.index}</span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact / Location */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.26em] text-crimson">
                Direct Contact
              </p>
              <div className="space-y-2.5 text-sm text-white/75">
                <p>
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-crimson transition-colors">
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p>
                  <a href={`tel:${siteConfig.contact.phoneRaw}`} className="hover:text-crimson transition-colors">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-crimson transition-colors"
                  >
                    instagram.com/djkeinofficial
                  </a>
                </p>
                <p>
                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/60 hover:text-white transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5 text-crimson" />
                    {siteConfig.regionLabel} · Google Maps Pin
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-[11px] font-heading uppercase tracking-[0.2em] text-white/40">
            <p>© {year} {siteConfig.artistName}. All rights reserved.</p>
            <p>Official Artist Website</p>
          </div>
        </div>
      </footer>
    </>
  );
};
