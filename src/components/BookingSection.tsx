import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { eventTypeOptions } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import { MagneticButton } from './MagneticButton';

interface BookingSectionProps {
  preselectedEventType: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  message: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'handoff' | 'error';

export const BookingSection: React.FC<BookingSectionProps> = ({ preselectedEventType }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    eventType: preselectedEventType || eventTypeOptions[0],
    eventDate: '',
    eventLocation: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (preselectedEventType) {
      setForm((prev) => ({ ...prev, eventType: preselectedEventType }));
    }
  }, [preselectedEventType]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{8,18}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.eventType) {
      next.eventType = 'Select an event type.';
    }
    if (!form.eventDate) {
      next.eventDate = 'Select your preferred event date.';
    }
    if (!form.eventLocation.trim()) {
      next.eventLocation = 'Please provide the venue or city.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildSummaryText = () =>
    [
      `DJ KEIN Booking Enquiry`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Event Type: ${form.eventType}`,
      `Event Date: ${form.eventDate}`,
      `Location: ${form.eventLocation}`,
      form.message.trim() ? `Message: ${form.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    buildSummaryText(),
  )}`;
  const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    `Booking Enquiry: ${form.eventType} (${form.eventDate}) — ${form.name}`,
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');
    if (!validate()) return;

    const endpoint = siteConfig.booking.endpoint;
    const web3Key = siteConfig.booking.web3formsKey;

    // Honest behavior: never fake a backend email confirmation when unconfigured.
    if (!endpoint && !web3Key) {
      setStatus('handoff');
      setFeedback(
        'Your enquiry details are validated and ready. Send them instantly via WhatsApp or Email below — pre-filled with your exact event details.',
      );
      return;
    }

    setStatus('submitting');
    try {
      const targetUrl = endpoint || 'https://api.web3forms.com/submit';
      const payload = endpoint
        ? {
            ...form,
            submittedAt: new Date().toISOString(),
          }
        : {
            access_key: web3Key,
            subject: `New DJ KEIN Booking: ${form.eventType} — ${form.name}`,
            from_name: form.name,
            ...form,
          };

      const res = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (data && data.success === false) {
        throw new Error(data.message || 'Submission rejected');
      }

      setStatus('success');
      setFeedback(
        'Booking enquiry sent successfully. DJ KEIN will review your event date and get back to you shortly.',
      );
      setForm({
        name: '',
        email: '',
        phone: '',
        eventType: eventTypeOptions[0],
        eventDate: '',
        eventLocation: '',
        message: '',
      });
    } catch {
      setStatus('error');
      setFeedback(
        'Could not reach the booking server right now. Please retry or send directly via WhatsApp or Email below.',
      );
    }
  };

  const updateField = (key: keyof FormState, val: string) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const inputClass = (field: keyof FormState) =>
    `w-full rounded-none border bg-obsidian px-4 py-3.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-crimson focus:outline-none ${
      errors[field] ? 'border-crimson' : 'border-white/20 hover:border-white/35'
    }`;

  return (
    <section
      id="booking"
      className="relative overflow-hidden bg-obsidian py-24 sm:py-32 lg:py-36 border-t border-white/10"
    >
      <div className="kein-matrix-crimson pointer-events-none absolute right-0 bottom-0 h-64 w-64 opacity-20" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column: Headline & Direct Verified Contact Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.26em] text-crimson">
                <span className="h-[1px] w-8 bg-crimson" aria-hidden="true" />
                06 — Bookings &amp; Enquiries
              </p>
              <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[5.75rem] leading-[0.88] tracking-[0.02em] text-white">
                HAVE AN EVENT
                <span className="block text-crimson">IN MIND?</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/65 max-w-md">
                Lock in your date early for weddings, Sangeeths, corporate evenings, birthdays, and private celebrations. Share your venue and music vibe to start planning the soundtrack.
              </p>
            </div>

            <div className="space-y-4 border-t border-white/15 pt-8">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-white/15 bg-charcoal p-5 transition-colors hover:border-crimson"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center bg-obsidian text-crimson border border-white/15">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-heading text-[10px] uppercase tracking-[0.22em] text-white/45">
                      WhatsApp Enquiry
                    </p>
                    <p className="font-heading text-sm font-semibold text-white group-hover:text-crimson transition-colors">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
                <Send className="h-4 w-4 text-white/40 group-hover:text-crimson transition-colors" />
              </a>

              <a
                href={`tel:${siteConfig.contact.phoneRaw}`}
                className="group flex items-center gap-4 border border-white/15 bg-charcoal p-5 transition-colors hover:border-crimson"
              >
                <span className="flex h-10 w-10 items-center justify-center bg-obsidian text-crimson border border-white/15">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-heading text-[10px] uppercase tracking-[0.22em] text-white/45">
                    Direct Phone
                  </p>
                  <p className="font-heading text-sm font-semibold text-white group-hover:text-crimson transition-colors">
                    {siteConfig.contact.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="group flex items-center gap-4 border border-white/15 bg-charcoal p-5 transition-colors hover:border-crimson"
              >
                <span className="flex h-10 w-10 items-center justify-center bg-obsidian text-crimson border border-white/15">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-heading text-[10px] uppercase tracking-[0.22em] text-white/45">
                    Official Email
                  </p>
                  <p className="font-heading text-sm font-semibold text-white group-hover:text-crimson transition-colors">
                    {siteConfig.contact.email}
                  </p>
                </div>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 border border-white/15 bg-charcoal p-4 transition-colors hover:border-crimson"
                >
                  <Instagram className="h-4 w-4 text-crimson shrink-0" />
                  <span className="truncate font-heading text-xs font-semibold text-white group-hover:text-crimson transition-colors">
                    {siteConfig.contact.instagramHandle}
                  </span>
                </a>
                <a
                  href={siteConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 border border-white/15 bg-charcoal p-4 transition-colors hover:border-crimson"
                >
                  <MapPin className="h-4 w-4 text-crimson shrink-0" />
                  <span className="truncate font-heading text-xs font-semibold text-white group-hover:text-crimson transition-colors">
                    View On Google Maps
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Validated Booking Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.48 }}
            className="lg:col-span-7 border border-white/15 bg-charcoal p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="bk-name" className="mb-2 block font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                  Name *
                </label>
                <input
                  id="bk-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className={inputClass('name')}
                />
                {errors.name && <p className="mt-1.5 text-xs text-crimson">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="bk-email" className="mb-2 block font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                  Email *
                </label>
                <input
                  id="bk-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className={inputClass('email')}
                />
                {errors.email && <p className="mt-1.5 text-xs text-crimson">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="bk-phone" className="mb-2 block font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                  Phone Number *
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className={inputClass('phone')}
                />
                {errors.phone && <p className="mt-1.5 text-xs text-crimson">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="bk-type" className="mb-2 block font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                  Event Type *
                </label>
                <select
                  id="bk-type"
                  value={form.eventType}
                  onChange={(e) => updateField('eventType', e.target.value)}
                  className={inputClass('eventType')}
                >
                  {eventTypeOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-obsidian text-white">
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.eventType && <p className="mt-1.5 text-xs text-crimson">{errors.eventType}</p>}
              </div>

              <div>
                <label htmlFor="bk-date" className="mb-2 block font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                  Event Date *
                </label>
                <input
                  id="bk-date"
                  type="date"
                  value={form.eventDate}
                  onChange={(e) => updateField('eventDate', e.target.value)}
                  className={`${inputClass('eventDate')} [color-scheme:dark]`}
                />
                {errors.eventDate && <p className="mt-1.5 text-xs text-crimson">{errors.eventDate}</p>}
              </div>

              <div>
                <label htmlFor="bk-location" className="mb-2 block font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                  Event Location *
                </label>
                <input
                  id="bk-location"
                  type="text"
                  placeholder="City / Venue name"
                  value={form.eventLocation}
                  onChange={(e) => updateField('eventLocation', e.target.value)}
                  className={inputClass('eventLocation')}
                />
                {errors.eventLocation && <p className="mt-1.5 text-xs text-crimson">{errors.eventLocation}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="bk-message" className="mb-2 block font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                  Additional Message
                </label>
                <textarea
                  id="bk-message"
                  rows={4}
                  placeholder="Estimated guest count, preferred genres, set timings, or special song cues..."
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  className={inputClass('message')}
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <MagneticButton
                type="submit"
                variant="crimson"
                size="lg"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Booking Enquiry
                    <Send className="h-4 w-4" />
                  </>
                )}
              </MagneticButton>

              <p className="text-[11px] text-white/45">
                {siteConfig.booking.endpoint || siteConfig.booking.web3formsKey
                  ? 'Direct backend email delivery enabled.'
                  : 'Instant WhatsApp & Email dispatch ready.'}
              </p>
            </div>

            {/* Honest Status Feedback Panels */}
            {status === 'success' && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 border border-emerald-500/40 bg-emerald-950/30 p-4 text-sm text-emerald-200"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-400" />
                <p>{feedback}</p>
              </div>
            )}

            {(status === 'handoff' || status === 'error') && (
              <div
                role="alert"
                className={`mt-6 border p-5 ${
                  status === 'error'
                    ? 'border-crimson/60 bg-crimson/10'
                    : 'border-white/25 bg-obsidian'
                }`}
              >
                <div className="flex items-start gap-3 text-sm text-white/85">
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-crimson" />
                  <div>
                    <p className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                      {status === 'error' ? 'Submission Error' : 'Complete Dispatch Directly'}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/70">{feedback}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white px-4 py-2.5 font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-crimson hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Send Pre-Filled WhatsApp
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-crimson hover:text-crimson"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Open Pre-Filled Email
                  </a>
                </div>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};
