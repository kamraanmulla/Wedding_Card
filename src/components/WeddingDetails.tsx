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
// Verified: 1 January 2027 is Friday (index 5 in Sunday-start grid), 31 days total.
const JAN_2027_LEADING_BLANKS = 5;
const JAN_2027_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const NIKAH_DAY = 16; // Saturday, 16 January 2027

// Exact Nikah start time in Asia/Kolkata (+05:30): 16 January 2027, 4:30 PM IST
// Parsed as an absolute UTC instant so countdown is identical across all browser timezones.
const NIKAH_TARGET_UTC_MS = Date.parse(WEDDING_DATA.nikah.startIsoIst);

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function calculateCountdown(nowMs: number): CountdownState {
  const remainingMs = NIKAH_TARGET_UTC_MS - nowMs;
  if (remainingMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    };
  }

  const totalSeconds = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isComplete: false,
  };
}

/** Delicate gold corner ticks echoing classic royal invitation frames. */
const CornerAccents: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-3">
    <span className="absolute left-0 top-0 h-3.5 w-3.5 border-l border-t border-[#D0B065]/42" />
    <span className="absolute right-0 top-0 h-3.5 w-3.5 border-r border-t border-[#D0B065]/42" />
    <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-[#D0B065]/42" />
    <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-[#D0B065]/42" />
  </div>
);

/**
 * Companion schedule & details section below the original unaltered Card.jpeg:
 *   - January 2027 Save-the-Date plaque + live IST countdown (days, hours, minutes, seconds)
 *   - Nikah card (4:30 PM IST — Sunni Jama Masjid, Uran)
 *   - Dinner card (7:00 PM – 11:00 PM — Bharti Banquet Hall, Uran)
 *   - Venue address with copy control & family contact numbers
 */
export const WeddingDetails: React.FC<WeddingDetailsProps> = ({
  reducedMotion,
}) => {
  const [copied, setCopied] = useState(false);
  const [calendarFeedback, setCalendarFeedback] = useState<'nikah' | 'dinner' | null>(
    null,
  );
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    calculateCountdown(Date.now()),
  );

  useEffect(() => {
    const tick = () => setCountdown(calculateCountdown(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const nikahGoogleUrl = buildNikahGoogleCalendarUrl();
  const dinnerGoogleUrl = buildDinnerGoogleCalendarUrl();

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING_DATA.venue.fullAddress);
      setCopied(true);
    } catch {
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
    initial: reducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: reducedMotion ? 0.1 : 0.68,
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
      {/* Section Heading */}
      <motion.div className="mb-9 text-center" {...revealProps(0)}>
        <p className="text-[11px] font-medium tracking-[0.3em] text-[#E2C67E] uppercase">
          Programme
        </p>
        <h2
          id="details-section-heading"
          className="mt-2 font-display text-2xl font-medium tracking-[0.16em] text-[#F8F3E8] sm:text-3xl"
        >
          <span className="gold-text">Schedule &amp; Venue</span>
        </h2>
        <OrnamentalDivider className="mx-auto mt-4 max-w-[240px]" />
      </motion.div>

      {/* January 2027 Calendar Plaque + Live IST Countdown */}
      <motion.div
        className="royal-panel relative mb-7 overflow-hidden rounded-3xl p-6 sm:p-8 md:p-9"
        {...revealProps(0.05)}
      >
        <CornerAccents />

        <div className="relative flex flex-col items-center gap-7 md:flex-row md:items-center md:justify-between md:gap-10">
          {/* Left: Gold-framed January 2027 Calendar */}
          <div className="w-full max-w-[268px] shrink-0">
            <div
              className="rounded-2xl p-[1.5px] shadow-[0_18px_38px_rgba(1,6,20,0.52)]"
              style={{
                background:
                  'linear-gradient(145deg, #F6EBD0 0%, #D0B065 32%, #8E6E28 60%, #E8CF8E 100%)',
              }}
            >
              <div className="rounded-[15px] bg-[#06152E] px-4 py-4">
                <div className="flex items-center justify-between border-b border-[#D0B065]/25 pb-2.5">
                  <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#EDD89E] uppercase">
                    JANUARY
                  </span>
                  <span className="font-display text-xs font-medium tracking-[0.18em] text-[#E2C67E]/85">
                    2027
                  </span>
                </div>

                <div
                  className="mt-3 grid grid-cols-7 gap-y-1.5 text-center"
                  role="img"
                  aria-label="January 2027 calendar with Saturday 16 January highlighted"
                >
                  {WEEKDAYS.map((day, idx) => (
                    <span
                      key={`${day}-${idx}`}
                      className={`text-[10px] font-semibold tracking-[0.08em] ${
                        idx === 6 ? 'text-[#E8CF8E]' : 'text-[#F8F3E8]/45'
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
                    // In Sunday-start grid with Jan 1 = Friday (5), Saturdays satisfy (day + 5) % 7 === 0 -> day % 7 === 2
                    const isSaturday = day % 7 === 2;
                    return (
                      <span
                        key={day}
                        className="flex h-7 items-center justify-center text-[11px]"
                      >
                        {isNikah ? (
                          <span
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full font-display text-[11px] font-bold text-[#06152E] shadow-[0_0_16px_rgba(232,207,142,0.52)]"
                            style={{
                              background:
                                'linear-gradient(135deg, #F6EBD0 0%, #DFC37C 46%, #C9A452 100%)',
                            }}
                          >
                            {day}
                          </span>
                        ) : (
                          <span
                            className={
                              isSaturday
                                ? 'text-[#F8F3E8]/85'
                                : 'text-[#F8F3E8]/52'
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

          {/* Right: Date Details & Live Countdown (Days, Hours, Minutes, Seconds) */}
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D0B065]/35 bg-[#D0B065]/10 px-3.5 py-1 text-[10px] font-medium tracking-[0.22em] text-[#EDD89E] uppercase">
              <Calendar className="h-3.5 w-3.5" />
              <span>Save the Date</span>
            </div>

            <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 md:justify-start">
              <span className="font-display text-4xl font-semibold leading-none sm:text-5xl">
                <span className="gold-text">16</span>
              </span>
              <span className="font-display text-xl font-medium tracking-[0.1em] text-[#F8F3E8] sm:text-2xl">
                January 2027
              </span>
            </div>

            <p className="mt-2 text-xs font-medium tracking-[0.22em] text-[#E2C67E]/88 uppercase">
              Saturday
            </p>
            <p className="mt-1 font-serif text-lg italic tracking-[0.03em] text-[#E8CF8E] sm:text-xl">
              {WEDDING_DATA.nikah.hijriDate}
            </p>

            {/* Live IST Countdown to 16 January 2027, 4:30 PM IST */}
            <div className="mt-6 w-full" aria-live="off">
              {!countdown.isComplete ? (
                <div className="grid grid-cols-4 gap-2 sm:flex sm:items-center sm:justify-center sm:gap-3 md:justify-start">
                  {[
                    { value: countdown.days, label: 'Days' },
                    { value: countdown.hours, label: 'Hours' },
                    { value: countdown.minutes, label: 'Mins' },
                    { value: countdown.seconds, label: 'Secs' },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="flex min-w-0 flex-col items-center rounded-xl border border-[#D0B065]/30 bg-[#06152E]/80 px-2 py-2.5 shadow-[inset_0_1px_0_rgba(246,235,208,0.08)] sm:min-w-[74px] sm:px-3"
                    >
                      <span className="font-display text-lg font-semibold tabular-nums text-[#F6EBD0] sm:text-2xl">
                        {String(unit.value).padStart(2, '0')}
                      </span>
                      <span className="mt-0.5 text-[9px] font-medium tracking-[0.18em] text-[#E2C67E]/75 uppercase sm:text-[10px]">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#EDD89E]/50 bg-[#D0B065]/14 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F6EBD0] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#E8CF8E]" />
                  <span>The Nikah Celebration Has Begun</span>
                </div>
              )}
              <p className="mt-2.5 text-[10px] tracking-[0.14em] text-[#F8F3E8]/50 uppercase">
                Countdown to 4:30 PM IST (Asia/Kolkata)
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Event Cards Grid: NIKAH & DINNER */}
      <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
        {/* NIKAH CARD */}
        <motion.article
          className="royal-panel relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 text-center transition-colors duration-300 hover:border-[#E8CF8E]/45 sm:p-8"
          {...revealProps(0.1)}
        >
          <CornerAccents />
          <div className="relative flex flex-col items-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D0B065]/42 bg-[#06152E]/70 text-[#EDD89E]">
              <Sparkles className="h-5 w-5" />
            </div>

            <h3 className="mt-4 font-display text-2xl font-medium tracking-[0.22em]">
              <span className="gold-text">{WEDDING_DATA.nikah.heading}</span>
            </h3>

            <OrnamentalDivider className="my-4 max-w-[140px]" />

            <div className="inline-flex items-center gap-2 rounded-full border border-[#D0B065]/32 bg-[#06152E]/75 px-4 py-1.5">
              <Clock className="h-3.5 w-3.5 text-[#E8CF8E]" />
              <span className="font-display text-sm font-semibold tracking-[0.12em] text-[#F6EBD0]">
                {WEDDING_DATA.nikah.timing}
              </span>
            </div>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-sm font-medium text-[#F8F3E8]/90 sm:text-[15px]">
              <MapPin className="h-4 w-4 shrink-0 text-[#D0B065]" />
              <span>{WEDDING_DATA.nikah.place}</span>
            </p>
          </div>

          <div className="relative mt-7 border-t border-[#D0B065]/20 pt-5">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={handleDownloadNikah}
                className="foil-sheen foil-sheen-hover relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border border-[#F6EBD0]/55 px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#06152E] uppercase shadow-[0_8px_22px_rgba(1,8,22,0.4)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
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
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D0B065]/40 bg-[#06152E]/65 px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#EDD89E] uppercase transition-colors hover:border-[#EDD89E] hover:bg-[#032C6E]/80 hover:text-[#F8F3E8]"
              >
                <span>Google Cal</span>
                <ExternalLink className="h-3 w-3 opacity-80" />
              </a>
            </div>
          </div>
        </motion.article>

        {/* DINNER CARD */}
        <motion.article
          className="royal-panel relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 text-center transition-colors duration-300 hover:border-[#E8CF8E]/45 sm:p-8"
          {...revealProps(0.15)}
        >
          <CornerAccents />
          <div className="relative flex flex-col items-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D0B065]/42 bg-[#06152E]/70 text-[#EDD89E]">
              <Utensils className="h-5 w-5" />
            </div>

            <h3 className="mt-4 font-display text-2xl font-medium tracking-[0.22em]">
              <span className="gold-text">{WEDDING_DATA.dinner.heading}</span>
            </h3>

            <OrnamentalDivider className="my-4 max-w-[140px]" />

            <div className="inline-flex items-center gap-2 rounded-full border border-[#D0B065]/32 bg-[#06152E]/75 px-4 py-1.5">
              <Clock className="h-3.5 w-3.5 text-[#E8CF8E]" />
              <span className="font-display text-sm font-semibold tracking-[0.08em] text-[#F6EBD0]">
                {WEDDING_DATA.dinner.timing}
              </span>
            </div>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-sm font-medium text-[#F8F3E8]/90 sm:text-[15px]">
              <MapPin className="h-4 w-4 shrink-0 text-[#D0B065]" />
              <span>{WEDDING_DATA.dinner.place}</span>
            </p>
          </div>

          <div className="relative mt-7 border-t border-[#D0B065]/20 pt-5">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={handleDownloadDinner}
                className="foil-sheen foil-sheen-hover relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border border-[#F6EBD0]/55 px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#06152E] uppercase shadow-[0_8px_22px_rgba(1,8,22,0.4)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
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
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D0B065]/40 bg-[#06152E]/65 px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#EDD89E] uppercase transition-colors hover:border-[#EDD89E] hover:bg-[#032C6E]/80 hover:text-[#F8F3E8]"
              >
                <span>Google Cal</span>
                <ExternalLink className="h-3 w-3 opacity-80" />
              </a>
            </div>
          </div>
        </motion.article>
      </div>

      {/* Venue Address */}
      <motion.div
        className="royal-panel mt-6 rounded-2xl p-6 text-center sm:p-8"
        {...revealProps(0.2)}
      >
        <div className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-full border border-[#D0B065]/42 bg-[#D0B065]/10 text-[#E8CF8E]">
          <MapPin className="h-5 w-5" />
        </div>
        <h3 className="font-display text-base font-medium tracking-[0.22em] text-[#E8CF8E] sm:text-lg">
          {WEDDING_DATA.venue.heading}
        </h3>
        <address className="mt-3 not-italic font-serif text-lg leading-relaxed text-[#F8F3E8] sm:text-xl">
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
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D0B065]/52 bg-[#032C6E]/78 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F8F3E8] uppercase transition-colors hover:border-[#EDD89E] hover:bg-[#073A8F]"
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
            className="inline-flex items-center gap-2 rounded-full border border-[#D0B065]/35 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#E8CF8E] uppercase transition-colors hover:border-[#EDD89E] hover:text-[#F8F3E8]"
          >
            <span>View Map QR</span>
          </a>
        </div>
      </motion.div>

      {/* Contact Numbers */}
      <motion.div
        className="royal-panel mt-6 rounded-2xl p-6 text-center sm:p-8"
        {...revealProps(0.24)}
      >
        <h3 className="font-display text-sm font-medium tracking-[0.24em] text-[#E8CF8E] uppercase sm:text-base">
          Contact
        </h3>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WEDDING_DATA.contacts.map((contact) => (
            <a
              key={contact.tel}
              href={`tel:${contact.tel}`}
              className="group flex items-center justify-center gap-2.5 rounded-xl border border-[#D0B065]/30 bg-[#06152E]/65 px-4 py-3.5 text-sm font-medium tracking-[0.06em] text-[#F8F3E8] transition-all hover:border-[#EDD89E]/75 hover:bg-[#073A8F]/60"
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
