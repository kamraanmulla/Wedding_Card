import React, { useEffect, useState } from 'react';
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
  ExternalLink,
} from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  buildDinnerGoogleCalendarUrl,
  buildNikahGoogleCalendarUrl,
  downloadDinnerCalendarEvent,
  downloadNikahCalendarEvent,
} from '../utils/calendar';
import { OrnamentalDivider } from './OrnamentalDivider';

interface WeddingDetailsProps {
  reducedMotion: boolean;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as const;
// January 2027 begins on Friday (index 5 in Sunday-start grid) and has 31 days.
const JAN_2027_LEADING_BLANKS = 5;
const JAN_2027_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const NIKAH_DAY = 16;

// Nikah ceremony timestamp: Saturday, 16 January 2027, 4:30 PM IST
const NIKAH_TIMESTAMP_MS = Date.parse('2027-01-16T16:30:00+05:30');

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  state: 'upcoming' | 'today' | 'past';
}

function getCountdown(): CountdownParts {
  const now = Date.now();
  const diff = NIKAH_TIMESTAMP_MS - now;
  const dayStartMs = Date.parse('2027-01-16T00:00:00+05:30');
  const dayEndMs = Date.parse('2027-01-16T23:59:59+05:30');

  if (now >= dayStartMs && now <= dayEndMs) {
    return { days: 0, hours: 0, minutes: 0, state: 'today' };
  }
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, state: 'past' };
  }

  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  return { days, hours, minutes, state: 'upcoming' };
}

/** Delicate gold L-shaped corner accents echoing royal invitation frames. */
const CornerAccents: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-3">
    <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-[#D0B065]/45" />
    <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-[#D0B065]/45" />
    <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#D0B065]/45" />
    <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#D0B065]/45" />
  </div>
);

/**
 * Companion HTML section below the original Card.jpeg featuring a keepsake
 * January 2027 calendar plaque with live countdown, connected Nikah & Dinner
 * ceremony cards with one-tap calendar saving, venue address, and contacts.
 */
export const WeddingDetails: React.FC<WeddingDetailsProps> = ({
  reducedMotion,
}) => {
  const [copied, setCopied] = useState(false);
  const [calendarFeedback, setCalendarFeedback] = useState<'nikah' | 'dinner' | null>(
    null,
  );
  const [countdown, setCountdown] = useState<CountdownParts>(() => getCountdown());

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const nikahGoogleUrl = buildNikahGoogleCalendarUrl();
  const dinnerGoogleUrl = buildDinnerGoogleCalendarUrl();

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

      {/* Keepsake Save-the-Date Calendar Banner */}
      <motion.div
        className="royal-panel relative mb-8 overflow-hidden rounded-3xl p-6 sm:p-8 md:p-10"
        {...revealProps(0.06)}
      >
        {/* Soft ambient radial gold glow behind calendar plaque */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(208,176,101,0.16) 0%, transparent 70%)',
          }}
        />
        <CornerAccents />

        <div className="relative flex flex-col items-center gap-8 md:flex-row md:items-center md:justify-between md:gap-10">
          {/* Left: Gold-framed January 2027 Mini Calendar */}
          <div className="w-full max-w-[272px] shrink-0">
            <div
              className="rounded-2xl p-[1.5px] shadow-[0_18px_40px_rgba(0,8,24,0.55)]"
              style={{
                background:
                  'linear-gradient(145deg, #F6EBD0 0%, #D0B065 32%, #8E6E28 60%, #E8CF8E 100%)',
              }}
            >
              <div className="rounded-[15px] bg-[#02193F] px-4 py-4">
                <div className="flex items-center justify-between border-b border-[#D0B065]/25 pb-2.5">
                  <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#EDD89E] uppercase">
                    January
                  </span>
                  <span className="font-display text-xs font-medium tracking-[0.18em] text-[#E2C67E]/80">
                    2027
                  </span>
                </div>

                <div
                  className="mt-3 grid grid-cols-7 gap-y-1.5 text-center"
                  role="img"
                  aria-label="January 2027 calendar with Saturday the 16th highlighted"
                >
                  {WEEKDAYS.map((day, idx) => (
                    <span
                      key={`${day}-${idx}`}
                      className={`text-[10px] font-semibold tracking-[0.08em] ${
                        idx === 6 ? 'text-[#E8CF8E]' : 'text-[#EFE6D5]/45'
                      }`}
                    >
                      {day}
                    </span>
                  ))}

                  {Array.from({ length: JAN_2027_LEADING_BLANKS }).map((_, idx) => (
                    <span key={`blank-${idx}`} aria-hidden="true" />
                  ))}

                  {JAN_2027_DAYS.map((day) => {
                    const isNikah = day === NIKAH_DAY;
                    return (
                      <span
                        key={day}
                        className="flex h-7 items-center justify-center text-[11px]"
                      >
                        {isNikah ? (
                          <span
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full font-display text-[11px] font-bold text-[#02193F] shadow-[0_0_16px_rgba(232,207,142,0.55)]"
                            style={{
                              background:
                                'linear-gradient(135deg, #F6EBD0 0%, #DFC37C 45%, #C9A452 100%)',
                            }}
                          >
                            {day}
                          </span>
                        ) : (
                          <span
                            className={
                              day % 7 === 2
                                ? 'text-[#EFE6D5]/80'
                                : 'text-[#EFE6D5]/55'
                            }
                          >
                            {day}
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Date Typography + Live Countdown */}
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D0B065]/35 bg-[#D0B065]/10 px-4 py-1 text-[11px] font-medium tracking-[0.22em] text-[#EDD89E] uppercase">
              <Calendar className="h-3.5 w-3.5" />
              <span>Save the Date</span>
            </div>

            <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 md:justify-start">
              <span className="font-display text-4xl font-semibold leading-none sm:text-5xl">
                <span className="gold-text">16</span>
              </span>
              <span className="font-display text-xl font-medium tracking-[0.12em] text-[#FAF6EE] sm:text-2xl">
                January 2027
              </span>
            </div>

            <p className="mt-1.5 text-xs font-medium tracking-[0.24em] text-[#E2C67E]/85 uppercase">
              Saturday · After Namaz-e-Asar
            </p>
            <p className="mt-1 font-serif text-lg italic tracking-[0.04em] text-[#E8CF8E] sm:text-xl">
              ({WEDDING_DATA.nikah.hijriDate})
            </p>

            {/* Live Countdown Tiles */}
            <div className="mt-6 w-full">
              {countdown.state === 'upcoming' && (
                <div className="flex items-center justify-center gap-3 sm:gap-4 md:justify-start">
                  {[
                    { value: countdown.days, label: 'Days' },
                    { value: countdown.hours, label: 'Hours' },
                    { value: countdown.minutes, label: 'Mins' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex min-w-[72px] flex-col items-center rounded-xl border border-[#D0B065]/30 bg-[#02193F]/75 px-3 py-2.5 shadow-[inset_0_1px_0_rgba(246,235,208,0.1)] sm:min-w-[82px]"
                    >
                      <span className="font-display text-xl font-semibold tabular-nums text-[#F6EBD0] sm:text-2xl">
                        {String(item.value).padStart(2, '0')}
                      </span>
                      <span className="mt-0.5 text-[10px] font-medium tracking-[0.2em] text-[#E2C67E]/75 uppercase">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {countdown.state === 'today' && (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#EDD89E]/50 bg-[#D0B065]/15 px-5 py-2 text-xs font-medium tracking-[0.18em] text-[#F6EBD0] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#E8CF8E]" />
                  <span>Today is the Blessed Day</span>
                </div>
              )}

              {countdown.state === 'past' && (
                <p className="font-serif text-base italic text-[#EFE6D5]/75">
                  Thank you for celebrating this blessed union with us.
                </p>
              )}
            </div>

            <p className="mt-5 text-xs tracking-[0.06em] text-[#EFE6D5]/65">
              Add the Nikah or Dinner directly to your calendar below.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Connected Event Cards Grid: Nikah -> Dinner */}
      <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {/* Desktop Timeline Connector */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center md:flex"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D0B065]/55 bg-[#02193F] shadow-[0_0_20px_rgba(208,176,101,0.3)]">
            <span className="h-2.5 w-2.5 rotate-45 bg-gradient-to-br from-[#F6EBD0] to-[#B89342]" />
          </span>
        </div>

        {/* Mobile Vertical Timeline Connector */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center md:hidden"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D0B065]/55 bg-[#02193F] shadow-[0_0_16px_rgba(208,176,101,0.28)]">
            <span className="h-2 w-2 rotate-45 bg-gradient-to-br from-[#F6EBD0] to-[#B89342]" />
          </span>
        </div>

        {/* 01 · NIKAH CARD */}
        <motion.article
          className="royal-panel group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 text-center transition-colors duration-300 hover:border-[#E8CF8E]/45 sm:p-8"
          {...revealProps(0.1)}
        >
          <CornerAccents />
          <div className="relative">
            {/* Step Eyebrow */}
            <p className="text-[10px] font-semibold tracking-[0.28em] text-[#E2C67E]/80 uppercase">
              01 · Afternoon Ceremony
            </p>

            {/* Double-ringed Gold Medallion */}
            <div className="mx-auto mt-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#D0B065]/40 bg-[#02193F]/60 p-1 shadow-[0_0_24px_rgba(208,176,101,0.16)]">
              <div className="flex h-full w-full items-center justify-center rounded-full border border-[#E8CF8E]/35 bg-[#D0B065]/12 text-[#EDD89E]">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>

            <h3 className="mt-4 font-display text-2xl font-medium tracking-[0.22em]">
              <span className="gold-text">{WEDDING_DATA.nikah.heading}</span>
            </h3>

            <OrnamentalDivider className="mx-auto my-4 max-w-[160px]" />

            {/* Prominent Time Display */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D0B065]/35 bg-[#02193F]/75 px-4 py-1.5">
              <Clock className="h-3.5 w-3.5 text-[#E8CF8E]" />
              <span className="font-display text-sm font-semibold tracking-[0.14em] text-[#F6EBD0]">
                4:30 PM
              </span>
              <span className="text-[#D0B065]/60">·</span>
              <span className="text-[11px] font-medium tracking-[0.1em] text-[#E2C67E] uppercase">
                IST
              </span>
            </div>

            <p className="mt-3 font-serif text-xl font-medium italic text-[#FAF6EE]">
              After Namaz-e-Asar
            </p>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-sm text-[#EFE6D5]/90">
              <MapPin className="h-4 w-4 shrink-0 text-[#D0B065]" />
              <span>{WEDDING_DATA.nikah.place}</span>
            </p>
          </div>

          {/* Save Nikah Actions */}
          <div className="relative mt-7 border-t border-[#D0B065]/20 pt-5">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={handleDownloadNikah}
                className="foil-sheen foil-sheen-hover relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border border-[#F6EBD0]/55 px-5 py-2.5 text-[11px] font-semibold tracking-[0.15em] text-[#02193F] uppercase shadow-[0_8px_22px_rgba(0,10,28,0.4)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  background:
                    'linear-gradient(135deg, #F6EBD0 0%, #DFC37C 38%, #D0B065 68%, #F2E1B3 100%)',
                }}
              >
                {calendarFeedback === 'nikah' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#032C6E]" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <CalendarPlus className="h-3.5 w-3.5 text-[#032C6E]" />
                    <span>Save to Calendar</span>
                  </>
                )}
              </button>

              <a
                href={nikahGoogleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D0B065]/40 bg-[#02193F]/60 px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#EDD89E] uppercase transition-colors hover:border-[#EDD89E] hover:bg-[#032C6E]/80 hover:text-[#FAF6EE]"
              >
                <span>Google Cal</span>
                <ExternalLink className="h-3 w-3 opacity-80" />
              </a>
            </div>
          </div>
        </motion.article>

        {/* 02 · DINNER CARD */}
        <motion.article
          className="royal-panel group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 text-center transition-colors duration-300 hover:border-[#E8CF8E]/45 sm:p-8"
          {...revealProps(0.16)}
        >
          <CornerAccents />
          <div className="relative">
            {/* Step Eyebrow */}
            <p className="text-[10px] font-semibold tracking-[0.28em] text-[#E2C67E]/80 uppercase">
              02 · Evening Reception
            </p>

            {/* Double-ringed Gold Medallion */}
            <div className="mx-auto mt-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#D0B065]/40 bg-[#02193F]/60 p-1 shadow-[0_0_24px_rgba(208,176,101,0.16)]">
              <div className="flex h-full w-full items-center justify-center rounded-full border border-[#E8CF8E]/35 bg-[#D0B065]/12 text-[#EDD89E]">
                <Utensils className="h-5 w-5" />
              </div>
            </div>

            <h3 className="mt-4 font-display text-2xl font-medium tracking-[0.22em]">
              <span className="gold-text">{WEDDING_DATA.dinner.heading}</span>
            </h3>

            <OrnamentalDivider className="mx-auto my-4 max-w-[160px]" />

            {/* Visual Time Range Bar */}
            <div className="mx-auto flex max-w-[260px] items-center justify-center gap-3 rounded-full border border-[#D0B065]/35 bg-[#02193F]/75 px-4 py-1.5">
              <span className="font-display text-sm font-semibold tracking-[0.08em] text-[#F6EBD0]">
                7:00 PM
              </span>
              <span
                aria-hidden="true"
                className="flex flex-1 items-center gap-1"
              >
                <span className="h-px flex-1 bg-gradient-to-r from-[#D0B065]/40 to-[#D0B065]" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#E8CF8E]" />
                <span className="h-px flex-1 bg-gradient-to-l from-[#D0B065]/40 to-[#D0B065]" />
              </span>
              <span className="font-display text-sm font-semibold tracking-[0.08em] text-[#F6EBD0]">
                11:00 PM
              </span>
            </div>

            <p className="mt-3 font-serif text-xl font-medium italic text-[#FAF6EE]">
              {WEDDING_DATA.dinner.note}
            </p>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-sm text-[#EFE6D5]/90">
              <MapPin className="h-4 w-4 shrink-0 text-[#D0B065]" />
              <span>{WEDDING_DATA.venue.name}, Uran</span>
            </p>
          </div>

          {/* Save Dinner Actions */}
          <div className="relative mt-7 border-t border-[#D0B065]/20 pt-5">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={handleDownloadDinner}
                className="foil-sheen foil-sheen-hover relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border border-[#F6EBD0]/55 px-5 py-2.5 text-[11px] font-semibold tracking-[0.15em] text-[#02193F] uppercase shadow-[0_8px_22px_rgba(0,10,28,0.4)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  background:
                    'linear-gradient(135deg, #F6EBD0 0%, #DFC37C 38%, #D0B065 68%, #F2E1B3 100%)',
                }}
              >
                {calendarFeedback === 'dinner' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#032C6E]" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <CalendarPlus className="h-3.5 w-3.5 text-[#032C6E]" />
                    <span>Save to Calendar</span>
                  </>
                )}
              </button>

              <a
                href={dinnerGoogleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D0B065]/40 bg-[#02193F]/60 px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#EDD89E] uppercase transition-colors hover:border-[#EDD89E] hover:bg-[#032C6E]/80 hover:text-[#FAF6EE]"
              >
                <span>Google Cal</span>
                <ExternalLink className="h-3 w-3 opacity-80" />
              </a>
            </div>
          </div>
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
