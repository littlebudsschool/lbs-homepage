/** School-wide details. Change them here and every page picks them up. */
export const site = {
  name: 'Little Buds School',
  mastheadLines: ['Little Buds IIT-NEET Foundation School', 'Indrapalem, Kakinada'],
  description:
    'Little Buds School, Indrapalem, Kakinada: a nurturing school founded in 1992 that fosters intellectual curiosity, creativity and character.',
  foundingYear: 1992,
  phone: { display: '+91 93963 62727', tel: '+919396362727' },
  email: 'littlebuds27@gmail.com',
  address: {
    short: 'Indrapalem, Kakinada',
    locality: 'Kakinada',
    region: 'Andhra Pradesh',
    country: 'IN',
  },
  hours: {
    display: '8:30 AM – 5:00 PM, Mon – Sat',
    opens: '08:30',
    closes: '17:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
  mapQuery: 'Little Buds School, Indrapalem, Kakinada',
  social: {
    facebook:
      'https://www.facebook.com/people/LittleBuds-Lbps/pfbid022nx2pSqDgoqtq88utcEYSSmZAkTf91x9Y2VLSahrYuFXXd2mtLptzReVVXAL5Mfhl/',
    instagram: 'https://www.instagram.com/littlebuds2727/',
    youtube: 'https://www.youtube.com/@littlebudsschoolkakinada6731',
  },
  credit: { label: 'Krify', url: 'https://krify.co/' },
  /** Events are sorted into upcoming and past using the date in this time zone. */
  timeZone: 'Asia/Kolkata',
} as const;

export const nav = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about-us/' },
  { label: 'Events', path: '/events/' },
  { label: 'Media', path: '/media/' },
  { label: 'Contact Us', path: '/contact-us/' },
] as const;

export const highlights = ['Best Teaching', 'Quality Educators', 'Expert Tutors', 'Affordable'] as const;
