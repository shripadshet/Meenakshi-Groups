export interface CommunityBrand {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  href?: string;
  domain?: string;
}

export const communityBrands: CommunityBrand[] = [
  {
    id: 'mychits',
    name: 'MyChits',
    category: 'Chit funds',
    description:
      'A digital chit fund platform for exploring plans, joining groups and keeping instalments, receipts and scheme progress in one clear place.',
    icon: 'rupee',
    href: 'https://mychits.co.in/',
    domain: 'mychits.co.in',
  },
  {
    id: 'chitxpert',
    name: 'ChitXpert',
    category: 'Software',
    description:
      'Chit fund management software that brings auctions, member records, collections and reporting into a single connected workspace.',
    icon: 'sliders',
    href: 'https://chitxpert.com/',
    domain: 'chitxpert.com',
  },
  {
    id: 'suvarna-bhagya',
    name: 'Suvarna Bhagya',
    category: 'Gold savings',
    description:
      'A gold purchase savings scheme for building towards jewellery and celebrations with flexible monthly instalments and clear benefits.',
    icon: 'sparkle',
    href: 'https://www.suvarnabhagya.com/',
    domain: 'suvarnabhagya.com',
  },
  {
    id: 'kuberangold',
    name: 'Kuberangold',
    category: 'Digital gold',
    description:
      'Buy, hold and sell digital gold and silver by the gram, with live rates and a simple, traceable record of every transaction.',
    icon: 'chart',
    href: 'https://kuberangold.com/',
    domain: 'kuberangold.com',
  },
  {
    id: 'meenakshi-plantation',
    name: 'Meenakshi Plantation',
    category: 'Plantation & nursery',
    description:
      'A plantation and nursery venture rooted in patient, long-term growth and a closer connection to the land.',
    icon: 'compass',
    href: 'https://www.meenakshiplantation.com/',
    domain: 'meenakshiplantation.com',
  },
  {
    id: 'meenakshi-it-solutions',
    name: 'Meenakshi IT Solutions',
    category: 'Technology',
    description:
      'The in-house technology team supporting the group’s digital platforms, products and the people who run them day to day.',
    icon: 'briefcase',
  },
  {
    id: 'mgp-gold',
    name: 'MGP Gold',
    category: 'Gold retail',
    description:
      'A gold retail venture connected to the group’s wider gold and savings ecosystem, built around trust and transparency.',
    icon: 'award',
    href: 'https://mgpgold.com/',
    domain: 'mgpgold.com',
  },
  {
    id: 'kuberangold-palace',
    name: 'Kuberangold Palace',
    category: 'Jewellery',
    description:
      'A BIS-hallmarked gold jewellery house for everyday pieces, bridal collections and the celebrations in between.',
    icon: 'star',
    href: 'https://kuberangoldpalace.com/',
    domain: 'kuberangoldpalace.com',
  },
];
