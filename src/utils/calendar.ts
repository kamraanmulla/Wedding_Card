import { WEDDING_DATA } from '../data/weddingData';

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function formatUtcTimestamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    date.getUTCFullYear().toString() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

function downloadIcsFile(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const IST_TIMEZONE_BLOCK = [
  'BEGIN:VTIMEZONE',
  'TZID:Asia/Kolkata',
  'BEGIN:STANDARD',
  'TZOFFSETFROM:+0530',
  'TZOFFSETTO:+0530',
  'TZNAME:IST',
  'DTSTART:19700101T000000',
  'END:STANDARD',
  'END:VTIMEZONE',
];

function buildNikahDescription(): string {
  return [
    `${WEDDING_DATA.invocation.line1} ${WEDDING_DATA.invocation.line2}`,
    '',
    `Nikah Ceremony of ${WEDDING_DATA.couple.bride} & ${WEDDING_DATA.couple.groom}`,
    `(${WEDDING_DATA.couple.groomParentage.slice(1, -1)})`,
    '',
    `Date: ${WEDDING_DATA.nikah.gregorianDate} (${WEDDING_DATA.nikah.hijriDate})`,
    `Nikah: ${WEDDING_DATA.nikah.timing} at ${WEDDING_DATA.nikah.place}`,
    `Dinner: ${WEDDING_DATA.dinner.timing} (${WEDDING_DATA.dinner.note})`,
    `Venue: ${WEDDING_DATA.venue.fullAddress}`,
    '',
    `With Best Compliments From ${WEDDING_DATA.compliments.family}`,
    `Contact: ${WEDDING_DATA.contacts.map((c) => c.display).join(' / ')}`,
  ].join('\n');
}

function buildDinnerDescription(): string {
  return [
    `Dinner — Nikah Celebration of ${WEDDING_DATA.couple.bride} & ${WEDDING_DATA.couple.groom}`,
    `${WEDDING_DATA.dinner.note} (${WEDDING_DATA.dinner.timing})`,
    `Date: ${WEDDING_DATA.nikah.gregorianDate} (${WEDDING_DATA.nikah.hijriDate})`,
    `Venue: ${WEDDING_DATA.venue.fullAddress}`,
    '',
    `With Best Compliments From ${WEDDING_DATA.compliments.family}`,
    `Contact: ${WEDDING_DATA.contacts.map((c) => c.display).join(' / ')}`,
  ].join('\n');
}

function buildGoogleCalendarUrl(params: {
  title: string;
  startUtc: string;
  endUtc: string;
  location: string;
  details: string;
}): string {
  const query = new URLSearchParams({
    action: 'TEMPLATE',
    text: params.title,
    dates: `${params.startUtc}/${params.endUtc}`,
    ctz: 'Asia/Kolkata',
    location: params.location,
    details: params.details,
  });
  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}

export function buildNikahIcs(): string {
  const now = formatUtcTimestamp(new Date());
  const description = buildNikahDescription();

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Saniya and Saddam Hussain Wedding//Nikah Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...IST_TIMEZONE_BLOCK,
    'BEGIN:VEVENT',
    'UID:nikah-saniya-saddam-20270116@wedding-invitation',
    `DTSTAMP:${now}`,
    'DTSTART;TZID=Asia/Kolkata:20270116T163000',
    'DTEND;TZID=Asia/Kolkata:20270116T183000',
    `SUMMARY:${escapeIcsText('Nikah — Saniya & Saddam Hussain')}`,
    `LOCATION:${escapeIcsText(WEDDING_DATA.nikah.place)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ];

  return lines.join('\r\n');
}

export function buildDinnerIcs(): string {
  const now = formatUtcTimestamp(new Date());
  const description = buildDinnerDescription();

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Saniya and Saddam Hussain Wedding//Nikah Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...IST_TIMEZONE_BLOCK,
    'BEGIN:VEVENT',
    'UID:dinner-saniya-saddam-20270116@wedding-invitation',
    `DTSTAMP:${now}`,
    'DTSTART;TZID=Asia/Kolkata:20270116T190000',
    'DTEND;TZID=Asia/Kolkata:20270116T230000',
    `SUMMARY:${escapeIcsText('Dinner — Saniya & Saddam Hussain Nikah')}`,
    `LOCATION:${escapeIcsText(WEDDING_DATA.venue.fullAddress)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ];

  return lines.join('\r\n');
}

export function buildNikahGoogleCalendarUrl(): string {
  return buildGoogleCalendarUrl({
    title: 'Nikah — Saniya & Saddam Hussain',
    // 16 Jan 2027, 4:30 PM – 6:30 PM IST (UTC+5:30)
    startUtc: '20270116T110000Z',
    endUtc: '20270116T130000Z',
    location: WEDDING_DATA.nikah.place,
    details: buildNikahDescription(),
  });
}

export function buildDinnerGoogleCalendarUrl(): string {
  return buildGoogleCalendarUrl({
    title: 'Dinner — Saniya & Saddam Hussain Nikah',
    // 16 Jan 2027, 7:00 PM – 11:00 PM IST (UTC+5:30)
    startUtc: '20270116T133000Z',
    endUtc: '20270116T173000Z',
    location: WEDDING_DATA.venue.fullAddress,
    details: buildDinnerDescription(),
  });
}

export function downloadNikahCalendarEvent(): void {
  downloadIcsFile(buildNikahIcs(), 'nikah-saniya-saddam-16-jan-2027.ics');
}

export function downloadDinnerCalendarEvent(): void {
  downloadIcsFile(buildDinnerIcs(), 'dinner-saniya-saddam-16-jan-2027.ics');
}
