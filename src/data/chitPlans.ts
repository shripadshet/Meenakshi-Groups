export type PlanCategory = 'Chit Wealth' | 'Vyapar Mitra';

export interface ChitPlan {
  id: string;
  name: string;
  category: PlanCategory;
  tagline: string;
  description: string;
  amount: string;
  amountShort: string;
  duration?: string;
  monthly: string;
  members: string;
  popular?: boolean;
  /** Marks a plan whose summary reflects a published scheme rather than sample content. */
  published?: boolean;
  features: string[];
}

export const planCategories = ['All plans', 'Chit Wealth', 'Vyapar Mitra'] as const;

const chitWealthFeatures = (amount: string, monthly: string) => [
  `Scheme value of ${amount}`,
  `Monthly installment of ${monthly}`,
  'Group size of 25 members',
  'MyChits e-card and digital passbook',
];

const vyaparMitraFeatures = (amount: string, monthly: string) => [
  `Scheme value of ${amount}`,
  `Monthly installment of ${monthly}`,
  'Group size of 20 members',
  'MyChits e-card and digital passbook',
];

export const chitPlans: ChitPlan[] = [
  {
    id: 'chit-wealth-10l',
    name: 'Chit Wealth',
    category: 'Chit Wealth',
    tagline: 'A steady starting point for your savings goal.',
    description:
      'A Chit Wealth scheme for members who want a clear scheme value and a predictable monthly installment over a 25-member group.',
    amount: '₹10,00,000',
    amountShort: '₹10 Lakh',
    monthly: '₹40,000',
    members: '25',
    features: chitWealthFeatures('₹10 Lakh', '₹40,000 per month'),
  },
  {
    id: 'chit-wealth-25l',
    name: 'Chit Wealth',
    category: 'Chit Wealth',
    tagline: 'Everyday saving, with a little more room.',
    description:
      'A larger Chit Wealth scheme for members planning significant milestones, with a higher scheme value and a 25-member group.',
    amount: '₹25,00,000',
    amountShort: '₹25 Lakh',
    monthly: '₹1,00,000',
    members: '25',
    popular: true,
    features: chitWealthFeatures('₹25 Lakh', '₹1 Lakh per month'),
  },
  {
    id: 'chit-wealth-50l',
    name: 'Chit Wealth',
    category: 'Chit Wealth',
    tagline: 'A long-horizon plan for big-picture goals.',
    description:
      'Our widest Chit Wealth scheme, built for members mapping out substantial, long-term financial goals.',
    amount: '₹50,00,000',
    amountShort: '₹50 Lakh',
    monthly: '₹2,00,000',
    members: '25',
    features: chitWealthFeatures('₹50 Lakh', '₹2 Lakh per month'),
  },
  {
    id: 'vyapar-mitra-50k',
    name: 'Vyapar Mitra',
    category: 'Vyapar Mitra',
    tagline: 'Working capital support for small businesses.',
    description:
      'A compact Vyapar Mitra scheme designed for business owners who want a straightforward savings structure with a 20-member group.',
    amount: '₹50,000',
    amountShort: '₹50,000',
    monthly: '₹1,875 – ₹2,500',
    members: '20',
    features: vyaparMitraFeatures('₹50,000', '₹1,875 – ₹2,500'),
  },
  {
    id: 'vyapar-mitra-1l',
    name: 'Vyapar Mitra',
    category: 'Vyapar Mitra',
    tagline: 'A practical plan for growing enterprises.',
    description:
      'A mid-range Vyapar Mitra scheme for members planning stock, equipment or other business needs, with a 20-member group.',
    amount: '₹1,00,000',
    amountShort: '₹1 Lakh',
    monthly: '₹3,750 – ₹5,000',
    members: '20',
    popular: true,
    features: vyaparMitraFeatures('₹1 Lakh', '₹3,750 – ₹5,000'),
  },
  {
    id: 'vyapar-mitra-2l',
    name: 'Vyapar Mitra',
    category: 'Vyapar Mitra',
    tagline: 'Room to plan ahead, at a measured pace.',
    description:
      'A larger Vyapar Mitra scheme suited to business members planning medium-term investments, with a 20-member group.',
    amount: '₹2,00,000',
    amountShort: '₹2 Lakh',
    monthly: '₹7,500 – ₹10,000',
    members: '20',
    features: vyaparMitraFeatures('₹2 Lakh', '₹7,500 – ₹10,000'),
  },
];

export const homePlans = chitPlans.filter((plan) =>
  ['chit-wealth-10l', 'chit-wealth-25l', 'vyapar-mitra-1l'].includes(plan.id)
);
