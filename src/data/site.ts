/** School-wide details. Change them here and every page picks them up. */
export const site = {
  name: 'Little Buds School',
  /** The school's full name, for search engines. */
  fullName: 'Little Buds IIT-NEET Foundation School',
  /** The short line under the school name in the header. */
  tagline: 'IIT-NEET Foundation · Kakinada',
  description:
    'Little Buds School, Indrapalem, Kakinada: a nurturing school founded in 1992 that fosters intellectual curiosity, creativity and character.',
  foundingYear: 1992,
  phone: { display: '+91 93963 62727', tel: '+919396362727' },
  /** Opens a WhatsApp chat with the school's number. */
  whatsapp: 'https://wa.me/919396362727',
  email: 'littlebuds27@gmail.com',
  address: {
    short: 'Indrapalem, Kakinada',
    locality: 'Kakinada',
    region: 'Andhra Pradesh',
    country: 'IN',
  },
  hours: {
    display: '8:30 AM – 5:00 PM, Mon – Sat',
    time: '8:30 AM to 5:00 PM',
    daysLabel: 'Monday to Saturday',
    opens: '08:30',
    closes: '17:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
  mapQuery: 'Little Buds School, Indrapalem, Kakinada',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=Little+Buds+School%2C+Indrapalem%2C+Kakinada',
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
  { label: 'Photos and videos', path: '/media/' },
  { label: 'Contact Us', path: '/contact-us/' },
] as const;

export const highlights = ['Best Teaching', 'Quality Educators', 'Expert Tutors', 'Affordable'] as const;

/** The Director's name and a short extract from his message, shown on the home page. */
export const director = {
  name: 'Mr. K. V. R. Murthy',
  role: 'Director, Little Buds School',
  quotes: [
    'At Little Buds, we believe that every child is a unique and precious individual, and we are committed to providing them with a safe and nurturing environment in which they can learn and grow.',
    "We believe that parents are our partners in education, and we encourage you to be involved in your child's education.",
  ],
} as const;
