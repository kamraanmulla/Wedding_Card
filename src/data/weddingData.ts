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
  dua: 'May the Almighty bless this couple all the success in their marriage and bless upon them good health, Wealth, Iman & guidance to follow the straight path as shown',
  ameen: '(Ameen ya Rabbal Alameen)',
  hosts: {
    lead: 'We the parents',
    names: 'Mrs Farida and Mr. (Late Hanif Amin Mulla)',
    invitation: 'We cordially invite you to the Nikah Ceremony of our beloved daughter.',
  },
  couple: {
    bride: 'SANIYA',
    connector: 'Weds',
    groom: 'SADDAM HUSSAIN',
    groomParentage: '(S/o Mushtaque Ahmed Khan)',
  },
  nikah: {
    heading: 'NIKAH',
    gregorianDate: 'Saturday, 16th January 2027',
    hijriDate: '6th Sha’ban 1448 Hijri',
    timing: 'After Namaz-e-Asar (4:30 PM)',
    place: 'Sunni Jama Masjid Uran',
    isoDate: '2027-01-16',
  },
  dinner: {
    heading: 'DINNER',
    timing: 'Between 07:00 pm to 11:00 pm',
    note: 'Followed by Dinner',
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
    fullAddress: 'Bharti Banquet Hall, Karanja Road, Next to Devarna Dargah, Uran, Raigad, 400702.',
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
