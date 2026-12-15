export interface Branch {
  id: string;
  name: string;
  city: string;
  state: string;
  area: string;
  address: string;
  postalCode: string;
  contact: string;
  phone: string;
  phoneHref: string;
  email: string;
  hours: string;
  status: 'Active' | 'Inactive';
  opened: string;
  headOffice?: boolean;
}

export const branches: Branch[] = [
  {
    id: 'main',
    name: 'Main',
    city: 'Bangalore',
    state: 'Karnataka',
    area: 'Banashankari Stage 3',
    address: '11/36-25, 3rd Floor, 2nd Main, Kathriguppe Main Road',
    postalCode: '560085',
    contact: 'Chandrashekar P K',
    phone: '+91 94839 00777',
    phoneHref: '+919483900777',
    email: 'info.mychits@gmail.com',
    hours: 'Mon – Sat · 9:30 AM – 6:30 PM',
    status: 'Active',
    opened: '01/07/2024',
    headOffice: true,
  },
  {
    id: 'kengeri',
    name: 'Kengeri',
    city: 'Bengaluru',
    state: 'Karnataka',
    area: 'Kengeri',
    address: '',
    postalCode: '560060',
    contact: 'Chandrashekar P K',
    phone: '+91 94839 00777',
    phoneHref: '+919483900777',
    email: 'info.mychits@gmail.com',
    hours: 'Mon – Sat · 9:30 AM – 6:30 PM',
    status: 'Active',
    opened: '01/04/2026',
  },
];

export const homeBranches = branches;
