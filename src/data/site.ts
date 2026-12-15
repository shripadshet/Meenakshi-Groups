export const site = {
  name: 'Meenakshi Groups',
  legalName: 'Meenakshi Groups',
  tagline: 'Chit funds with clarity.',
  description:
    'Meenakshi Groups brings people together through thoughtfully structured chit plans, clear terms and responsive, member-first service.',
  url: 'https://www.meenakshigroups.com',
  email: 'support.meenakshigroups@gmail.com',
  phoneDisplay: '+91 94839 00777',
  phoneHref: '+919483900777',
  whatsapp: 'https://wa.me/919483900777',
  address: {
    line1: '11/36-25, 3rd Floor, 2nd Main, Kathriguppe Main Road',
    line2: 'Banashankari Stage 3, Bengaluru, Karnataka 560085',
    country: 'India',
  },
  hours: 'Monday – Saturday, 9:30 AM – 6:30 PM',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
    { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
    { label: 'YouTube', href: 'https://www.youtube.com/', icon: 'youtube' },
  ],
} as const;

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Chit Plans', href: '/chit-plans' },
  { label: 'Community', href: '/community' },
  { label: 'Branches', href: '/branches' },
] as const;
