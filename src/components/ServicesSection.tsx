import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/services';
import { MagneticButton } from './MagneticButton';

interface ServicesSectionProps {
  onEnquireService: (eventType: string) => void;
  onBookNow: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onEnquireService,
  onBookNow,
}) => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-obsidian py-24 sm:py-32 lg:py-36"
    >
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-crimson/10 blur-[130px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 sm:pb-16 border-b border-white/15">
          <div>
            <p className="flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.26em] text-crimson">
              <span className="h-[1px] w-8 bg-crimson" aria-hidden="true" />
              04 — Services &amp; Bookings
            </p>
            <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[6rem] leading-[0.88] tracking-[0.02em] text-white">
              LET&apos;S MAKE YOUR EVENT
              <span className="block text-crimson">UNFORGETTABLE.</span>
            </h2>
          </div>

          <MagneticButton variant="white" size="lg" onClick={onBookNow}>
            Book DJ KEIN
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>

        {/* Service Editorial Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
              className="group flex flex-col justify-between overflow-hidden border border-white/15 bg-charcoal transition-colors duration-300 hover:border-crimson/60"
            >
              {/* Artist visual banner (authentic DJ KEIN photo graded dark — zero fake stock event photos) */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian">
                <img
                  src={service.image}
                  srcSet={`${service.imageMobile} 900w, ${service.image} 1600w`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  alt={`DJ KEIN — ${service.title}`}
                  loading="lazy"
                  style={{ objectPosition: service.imagePosition || 'center' }}
                  className="h-full w-full object-cover grade-obsidian transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-obsidian/35 to-transparent" />
                <span className="absolute left-5 top-4 font-display text-3xl text-white/85">
                  {service.index}
                </span>
                <span className="absolute right-4 top-4 border border-white/25 bg-obsidian/70 px-2.5 py-1 font-heading text-[9px] uppercase tracking-[0.2em] text-crimson">
                  Artist Visual
                </span>
              </div>

              {/* Copy */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-4xl leading-[0.95] tracking-[0.02em] text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 font-heading text-xs font-medium text-crimson">
                    {service.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/65">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/12 pt-5 flex flex-col gap-4">
                  <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-white/45">
                    {service.soundProfile}
                  </p>
                  <button
                    type="button"
                    onClick={() => onEnquireService(service.eventTypeValue)}
                    className="inline-flex w-fit items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:text-crimson"
                  >
                    Enquire Now
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
