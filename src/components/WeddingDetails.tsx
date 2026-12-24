import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  CalendarPlus,
  Clock,
  MapPin,
  Phone,
  Copy,
  Check,
  Utensils,
  Sparkles,
} from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  downloadDinnerCalendarEvent,
  downloadNikahCalendarEvent,
} from '../utils/calendar';
import { OrnamentalDivider } from './OrnamentalDivider';

interface WeddingDetailsProps {
  reducedMotion: boolean;
}

/**
 * Companion HTML section below the original Card.jpeg providing convenient,
 * accessible event details, Add-to-Calendar (.ics), Copy Address, and
 * clickable phone numbers — strictly preserving verified invitation details.
 */
export const WeddingDetails: React.FC<WeddingDetailsProps> = ({
  reducedMotion,
}) => {
  const [copied, setCopied] = useState(false);
  const [calendarFeedback, setCalendarFeedback] = useState<'nikah' | 'dinner' | null>(
    null,
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING_DATA.venue.fullAddress);
      setCopied(true);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = WEDDING_DATA.venue.fullAddress;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleDownloadNikah = () => {
    downloadNikahCalendarEvent();
    setCalendarFeedback('nikah');
    window.setTimeout(() => setCalendarFeedback(null), 2600);
  };

  const handleDownloadDinner = () => {
    downloadDinnerCalendarEvent();
    setCalendarFeedback('dinner');
    window.setTimeout(() => setCalendarFeedback(null), 2600);
  };

  const revealProps = (delay = 0) => ({
    initial: reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: reducedMotion ? 0.1 : 0.7,
      delay: reducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="wedding-details"
      className="relative mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16"
      aria-labelledby="details-section-heading"
    >
      {/* Section Title */}
      <motion.div className="mb-10 text-center" {...revealProps(0)}>
        <p className="text-[11px] font-medium tracking-[0.3em] text-[#E2C67E] uppercase">
          Programme &amp; Details
        </p>
        <h2
          id="details-section-heading"
          className="mt-2 font-display text-2xl font-medium tracking-[0.16em] text-[#FAF6EE] sm:text-3xl"
        >
          <span className="gold-text">Celebration Schedule</span>
        </h2>
        <OrnamentalDivider className="mx-auto mt-4 max-w-[260px]" />
      </motion.div>

      {/* Date Banner */}
      <motion.div
        className="royal-panel mb-6 overflow-hidden rounded-2xl px-6 py-7 text-center sm:px-10 sm:py-9"
        {...revealProps(0.06)}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D0B065]/35 bg-[#D0B065]/10 px-4 py-1 text-[11px] font-medium tracking-[0.22em] text-[#EDD89E] uppercase">
          <Calendar className="h-3.5 w-3.5" />
          <span>Save the Date</span>
        </div>
        <p className="mt-4 font-display text-xl font-medium tracking-[0.12em] text-[#FAF6EE] sm:text-2xl md:text-[26px]">
          {WEDDING_DATA.nikah.gregorianDate}
        </p>
        <p className="mt-1.5 font-serif text-lg italic tracking-[0.04em] text-[#E8CF8E] sm:text-xl">
          ({WEDDING_DATA.nikah.hijriDate})
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleDownloadNikah}
            className="foil-sheen foil-sheen-hover relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border border-[#F6EBD0]/55 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#02193F] uppercase shadow-[0_10px_28px_rgba(0,10,28,0.45)] transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:w-auto"
            style={{
              background:
                'linear-gradient(135deg, #F6EBD0 0%, #DFC37C 38%, #D0B065 68%, #F2E1B3 100%)',
            }}
          >
            {calendarFeedback === 'nikah' ? (
              <>
                <Check className="h-4 w-4 text-[#032C6E]" />
                <span>Nikah Calendar Saved</span>
              </>
            ) : (
              <>
                <CalendarPlus className="h-4 w-4 text-[#032C6E]" />
                <span>Add Nikah to Calendar</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadDinner}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D0B065]/45 bg-[#02193F]/55 px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#FAF6EE] uppercase transition-colors hover:border-[#EDD89E] hover:bg-[#032C6E]/80 sm:w-auto"
          >
            {calendarFeedback === 'dinner' ? (
              <>
                <Check className="h-4 w-4 text-[#E8CF8E]" />
                <span>Dinner Calendar Saved</span>
              </>
            ) : (
              <>
                <CalendarPlus className="h-4 w-4 text-[#E8CF8E]" />
                <span>Add Dinner (.ics)</span>
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Event Cards Grid: Nikah & Dinner */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Nikah Card */}
        <motion.article
          className="royal-panel flex flex-col justify-between rounded-2xl p-6 text-center sm:p-8"
          {...revealProps(0.1)}
        >
          <div>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#D0B065]/45 bg-[#D0B065]/12 text-[#E8CF8E]">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-medium tracking-[0.22em] text-[#E8CF8E]">
              {WEDDING_DATA.nikah.heading}
            </h3>
            <div className="mx-auto my-3 h-px w-16 bg-gradient-to-r from-transparent via-[#D0B065]/70 to-transparent" />
            <p className="font-serif text-xl font-medium italic text-[#FAF6EE]">
              {WEDDING_DATA.nikah.timing}
            </p>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-[#EFE6D5]/85">
              <MapPin className="h-4 w-4 shrink-0 text-[#D0B065]" />
              <span>{WEDDING_DATA.nikah.place}</span>
            </p>
          </div>
          <p className="mt-5 text-xs tracking-[0.14em] text-[#E2C67E]/80 uppercase">
            {WEDDING_DATA.nikah.gregorianDate}
          </p>
        </motion.article>

        {/* Dinner Card */}
        <motion.article
          className="royal-panel flex flex-col justify-between rounded-2xl p-6 text-center sm:p-8"
          {...revealProps(0.16)}
        >
          <div>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#D0B065]/45 bg-[#D0B065]/12 text-[#E8CF8E]">
              <Utensils className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-medium tracking-[0.22em] text-[#E8CF8E]">
              {WEDDING_DATA.dinner.heading}
            </h3>
            <div className="mx-auto my-3 h-px w-16 bg-gradient-to-r from-transparent via-[#D0B065]/70 to-transparent" />
            <p className="flex items-center justify-center gap-2 font-serif text-xl font-medium italic text-[#FAF6EE]">
              <Clock className="h-4 w-4 shrink-0 text-[#D0B065]" />
              <span>{WEDDING_DATA.dinner.timing}</span>
            </p>
            <p className="mt-2 text-sm text-[#EFE6D5]/90">
              {WEDDING_DATA.dinner.note}
            </p>
          </div>
          <p className="mt-5 text-xs tracking-[0.14em] text-[#E2C67E]/80 uppercase">
            {WEDDING_DATA.venue.name}, Uran
          </p>
        </motion.article>
      </div>

      {/* Venue & Address Card */}
      <motion.div
        className="royal-panel mt-6 rounded-2xl p-6 text-center sm:p-9"
        {...revealProps(0.2)}
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#D0B065]/45 bg-[#D0B065]/12 text-[#E8CF8E]">
          <MapPin className="h-5 w-5" />
        </div>
        <h3 className="font-display text-lg font-medium tracking-[0.22em] text-[#E8CF8E]">
          {WEDDING_DATA.venue.heading}
        </h3>
        <address className="mt-4 not-italic font-serif text-lg leading-relaxed text-[#FAF6EE] sm:text-xl">
          {WEDDING_DATA.venue.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D0B065]/55 bg-[#032C6E]/75 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#FAF6EE] uppercase transition-colors hover:border-[#EDD89E] hover:bg-[#07388A]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#E8CF8E]" />
                <span>Address Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#E8CF8E]" />
                <span>Copy Address</span>
              </>
            )}
          </button>
          <a
            href="#location-qr"
            className="inline-flex items-center gap-2 rounded-full border border-[#D0B065]/35 bg-transparent px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#E8CF8E] uppercase transition-colors hover:border-[#EDD89E] hover:text-[#FAF6EE]"
          >
            <span>View Location QR</span>
          </a>
        </div>
      </motion.div>

      {/* Contact Numbers */}
      <motion.div
        className="royal-panel mt-6 rounded-2xl p-6 text-center sm:p-8"
        {...revealProps(0.24)}
      >
        <p className="font-serif text-base italic tracking-[0.04em] text-[#EFE6D5]/80 sm:text-lg">
          {WEDDING_DATA.compliments.heading}
        </p>
        <h3 className="mt-1 font-display text-base font-medium tracking-[0.18em] text-[#E8CF8E] uppercase sm:text-lg">
          {WEDDING_DATA.compliments.family}
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WEDDING_DATA.contacts.map((contact) => (
            <a
              key={contact.tel}
              href={`tel:${contact.tel}`}
              className="group flex items-center justify-center gap-2.5 rounded-xl border border-[#D0B065]/30 bg-[#02193F]/65 px-4 py-3.5 text-sm font-medium tracking-[0.06em] text-[#FAF6EE] transition-all hover:border-[#EDD89E]/75 hover:bg-[#07388A]/65"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#D0B065] transition-transform group-hover:scale-110" />
              <span>{contact.display}</span>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
