export interface ServiceProduct {
  name: string;
  note: string;
  icon: string;
}

export interface ServiceGroup {
  title: string;
  summary: string;
  icon: string;
  iconClass: string;
  products: ServiceProduct[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    title: 'Loans',
    summary: 'Funding for personal milestones, business needs and big-ticket purchases.',
    icon: 'rupee',
    iconClass: 'bg-gold-500 text-white',
    products: [
      {
        name: 'Gold Loan',
        note: 'Quick funds against your gold, with flexible repayment options.',
        icon: 'coins',
      },
      {
        name: 'Business Loan',
        note: 'Working capital and expansion finance for small businesses.',
        icon: 'briefcase',
      },
      {
        name: 'Vehicle Loan',
        note: 'Two-wheeler and used car loans for your everyday ride.',
        icon: 'car',
      },
      {
        name: 'Home Loan',
        note: 'Long-term finance for buying or building your home.',
        icon: 'home',
      },
      {
        name: 'Loan Against Property',
        note: 'Unlock the value of your residential or commercial property.',
        icon: 'building',
      },
    ],
  },
  {
    title: 'Savings Products',
    summary: 'Simple ways to build a saving habit and make your money work for you.',
    icon: 'wallet',
    iconClass: 'bg-navy-900 text-gold-300',
    products: [
      {
        name: 'Gold Savings',
        note: 'Buy gold in easy monthly installments.',
        icon: 'coins',
      },
      {
        name: 'Digital Gold',
        note: 'Invest in 24K digital gold, starting from small amounts.',
        icon: 'gem',
      },
      {
        name: 'Mutual Funds',
        note: 'Goal-based investment options suited to your comfort.',
        icon: 'chart',
      },
      {
        name: 'Chit Funds',
        note: 'Community savings plans with transparent terms.',
        icon: 'users',
      },
    ],
  },
  {
    title: 'Other Services',
    summary: 'Everyday financial essentials for you, your family and your business.',
    icon: 'grid',
    iconClass: 'bg-navy-400 text-white',
    products: [
      {
        name: 'Money Transfer',
        note: 'Domestic and international transfers through trusted networks.',
        icon: 'send',
      },
      {
        name: 'Insurance',
        note: 'Health, vehicle, personal accident, home and life cover.',
        icon: 'shield',
      },
      {
        name: 'Bill Payments',
        note: 'Pay electricity, water, telephone and DTH bills at one place.',
        icon: 'receipt',
      },
      {
        name: 'Forex Services',
        note: 'Foreign exchange support for travel and business needs.',
        icon: 'globe',
      },
      {
        name: 'PAN Card Services',
        note: 'Assistance with new PAN card applications and corrections.',
        icon: 'id-card',
      },
    ],
  },
];
