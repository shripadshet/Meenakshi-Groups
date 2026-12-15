export interface Testimonial {
  quote: string;
  name: string;
  initials: string;
  location: string;
}

// Illustrative sample feedback — not real customer statements.
export const testimonials: Testimonial[] = [
  {
    quote:
      'What stood out was how clearly everything was explained. I could ask questions without feeling rushed, and every step of the plan was written down.',
    name: 'Ramesh K.',
    initials: 'RK',
    location: 'Hyderabad',
  },
  {
    quote:
      'The team helped me choose a monthly commitment that actually fits my budget. It feels less like a financial product and more like a well-guided habit.',
    name: 'Priya S.',
    initials: 'PS',
    location: 'Bengaluru',
  },
  {
    quote:
      'Whenever I had a question about my schedule, someone followed up promptly. That kind of care makes a real difference over a long plan cycle.',
    name: 'Anil M.',
    initials: 'AM',
    location: 'Chennai',
  },
];

export const principles = [
  { title: 'Transparency', description: 'Clear terms, documented milestones and no vague fine print.' },
  { title: 'Trust', description: 'Conversations built on honesty, consistency and mutual respect.' },
  { title: 'Togetherness', description: 'Financial progress feels better when it is shared.' },
  { title: 'Stewardship', description: 'Careful processes and thoughtful guidance at every step.' },
];

export const whyChooseUs = [
  {
    icon: 'shield',
    title: 'Trusted Financial Services',
    description:
      'A considered approach to chit planning, with clear processes and a focus on long-term relationships.',
  },
  {
    icon: 'eye',
    title: 'Transparent Transactions',
    description:
      'Every contribution, schedule and milestone is documented so members know exactly where they stand.',
  },
  {
    icon: 'sliders',
    title: 'Flexible Chit Plans',
    description:
      'Multiple tenures and contribution levels designed to fit different savings goals and budgets.',
  },
  {
    icon: 'heart',
    title: 'Customer-Centric Approach',
    description:
      'We listen first, explain clearly and shape the conversation around what matters to each member.',
  },
  {
    icon: 'headset',
    title: 'Professional Support',
    description:
      'Responsive coordinators help with plan questions, documentation and important lifecycle moments.',
  },
  {
    icon: 'refresh',
    title: 'Reliable Service',
    description:
      'Consistent follow-through, scheduled communication and a process built for peace of mind.',
  },
];

export const values = [
  {
    icon: 'compass',
    title: 'Our vision',
    description:
      'To make community-based savings feel simple, dignified and dependable for every family we serve.',
  },
  {
    icon: 'target',
    title: 'Our mission',
    description:
      'To offer thoughtfully structured chit plans, transparent communication and service that treats every member as a partner.',
  },
];

export const commitments = [
  {
    number: '01',
    title: 'We explain before we enrol',
    description:
      'Plan structure, contribution schedule and key terms are walked through before a member makes any decision.',
  },
  {
    number: '02',
    title: 'We document the details',
    description:
      'Schedules, receipts and plan milestones are kept accessible so nothing important rests on memory alone.',
  },
  {
    number: '03',
    title: 'We stay reachable',
    description:
      'Dedicated coordinators support members with questions, documentation and lifecycle updates.',
  },
  {
    number: '04',
    title: 'We keep it human',
    description:
      'Behind every plan is a real household goal. Our conversations are designed to respect that.',
  },
];

export const planSteps = [
  {
    icon: 'users',
    title: 'Choose a group',
    description:
      'Select an illustrative chit plan and tenure that aligns with your monthly comfort and savings goal.',
  },
  {
    icon: 'calendar',
    title: 'Contribute monthly',
    description:
      'Make scheduled contributions through the documented payment process for your plan cycle.',
  },
  {
    icon: 'gavel',
    title: 'Participate in auctions',
    description:
      'Eligible members can participate in periodic auctions as outlined in the plan schedule and agreement.',
  },
  {
    icon: 'file',
    title: 'Track and continue',
    description:
      'Review your digital records, stay updated on milestones and continue through the plan cycle.',
  },
];

export const faqs = [
  {
    question: 'What is a chit fund?',
    answer:
      'A chit fund is a community-based savings arrangement in which a group of members contributes a fixed amount each month. Over the plan cycle, members can participate in scheduled auctions to access the pooled amount, subject to the plan terms and applicable regulations.',
  },
  {
    question: 'How is the monthly contribution decided?',
    answer:
      'The monthly contribution is based on the chit value, the number of members and the plan tenure. The values shown on this website are illustrative; the final contribution and schedule are confirmed in the plan documents before enrolment.',
  },
  {
    question: 'Can I choose a different tenure?',
    answer:
      'The plans shown here represent sample structures. Depending on availability, the team may be able to discuss alternative tenure and contribution combinations. Any change is confirmed in writing before you commit.',
  },
  {
    question: 'What documents will I receive?',
    answer:
      'Members typically receive the plan agreement, contribution schedule, payment receipts and access to their plan records. Exact documentation depends on the plan and is shared during onboarding.',
  },
  {
    question: 'Are the plans on this website final?',
    answer:
      'No. This is a demonstration website and all plans, figures and branch details are sample content. Final terms are always provided separately in the official plan documents and agreement.',
  },
];

export const contactSubjects = [
  'General enquiry',
  'Chit plan enquiry',
  'Existing member support',
  'Branch visit',
  'Partnership enquiry',
  'Other',
];
