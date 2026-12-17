export const site = {
  name: 'Meenakshi Groups',
  legalName: 'Meenakshi Groups',
  tagline: 'Building Trust | | Creating Tomorrow',
  description:
    'Meenakshi Groups — from a startup in 2016 to a conglomerate today, with businesses across chit funds, financial services, fintech, technology, real estate, media, agriculture, healthcare and more.',
  url: 'https://www.meenakshigroups.com',
  email: 'support.meenakshigroups@gmail.com',
  phoneDisplay: '+91 94839 00777',
  phoneHref: '+919483900777',
  address: {
    line1: '11/36-25, 3rd Floor, 2nd Main, Kathriguppe Main Road,',
    line2: 'Banashankari Stage 3, Bengaluru, Karnataka 560085',
  },
  hours: 'Monday – Saturday, 9:30 AM – 6:30 PM',
  copyright: '© 2023 Copyright Meenakshi Groups. All Rights Reserved.',
} as const;

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Businesses', href: '/businesses' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
] as const;

export const footerColumns = [
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Journey', href: '/businesses#journey' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Privacy Policy', href: '/contact' },
      { label: 'Terms of Service', href: '/contact' },
    ],
  },
  {
    heading: 'Businesses',
    links: [
      { label: 'Chit Funds', href: '/businesses#chit-funds' },
      { label: 'Real Estate', href: '/businesses#real-estate' },
      { label: 'NBFC', href: '/businesses#nbfc' },
      { label: 'Solar Power', href: '/businesses#solar-power' },
      { label: 'Healthcare', href: '/businesses#healthcare' },
      { label: 'Media', href: '/businesses#media' },
      { label: 'Agriculture', href: '/businesses#agriculture' },
      { label: 'Information Technology', href: '/businesses#information-technology' },
      { label: 'Construction & Services', href: '/businesses#construction-services' },
    ],
  },
  {
    heading: 'More businesses',
    links: [
      { label: 'Property Management', href: '/businesses#property-management' },
      { label: 'Precast', href: '/businesses#precast' },
      { label: 'Business Center', href: '/businesses#business-center' },
      { label: 'Distribution Channel', href: '/businesses#distribution-channel' },
      { label: 'Hotels & Restaurants', href: '/businesses#hotels-restaurants' },
      { label: 'EdTech', href: '/businesses#edtech' },
      { label: 'Corporate Services', href: '/businesses#corporate-services' },
      { label: 'Marketing Services', href: '/businesses#marketing-services' },
      { label: 'Aviation/Drone Technology', href: '/businesses#aviation-drone-technology' },
    ],
  },
] as const;
