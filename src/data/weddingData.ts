export interface ContactNumber {
  display: string;
  tel: string;
}

export const WEDDING_DATA = {
  assets: {
    originalCard: '/assets/card-original.jpeg',
    originalCardWidth: 1051,
    originalCardHeight: 1600,
    locationQr: '/assets/location-qr.jpeg',
    locationQrSize: 1024,
  },
  monogram: {
    left: 'S',
    right: 'S',
  },
  invocation: {
    line1: 'In the name of Allah,',
    line2: 'Most beneficent and merciful',
  },
  couple: {
    bride: 'SANIYA',
    connector: 'Weds',
    groom: 'SADDAM HUSSAIN',
    groomParentage: '(S/o Mushtaque Ahmed Khan)',
  },
  nikah: {
    heading: 'NIKAH',
    gregorianDate: 'Saturday, 16 January 2027',
    hijriDate: '7th Sha’ban 1448 Hijri',
    timing: '4:30 PM IST',
    place: 'Sunni Jama Masjid, Uran',
    isoDate: '2027-01-16',
    /** Explicit Asia/Kolkata (+05:30) timestamp for 16 January 2027, 4:30 PM IST */
    startIsoIst: '2027-01-16T16:30:00+05:30',
  },
  dinner: {
    heading: 'DINNER',
    timing: '7:00 PM – 11:00 PM',
    place: 'Bharti Banquet Hall, Uran',
  },
  venue: {
    heading: 'VENUE',
    name: 'Bharti Banquet Hall',
    lines: [
      'Bharti Banquet Hall,',
      'Karanja Road,',
      'Next to Devarna Dargah',
      'Uran, Raigad, 400702.',
    ],
    fullAddress:
      'Bharti Banquet Hall, Karanja Road, Next to Devarna Dargah, Uran, Raigad, 400702.',
  },
  compliments: {
    heading: 'With Best Compliments From',
    family: 'Mulla Family & Relatives',
  },
  contacts: [
    { display: '8108506983', tel: '+918108506983' },
    { display: '9819123135', tel: '+919819123135' },
    { display: '7977055073', tel: '+917977055073' },
    { display: '7506584783', tel: '+917506584783' },
  ] as ContactNumber[],
} as const;
