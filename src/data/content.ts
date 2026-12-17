/* --------------------------------------------------------------------------
   Site content — mirrors the Meenakshi Groups website copy.
   -------------------------------------------------------------------------- */

export interface Slide {
  title: string;
  subtitle?: string;
  image: string;
  href: string;
  cta: string;
}

export const heroSlides: Slide[] = [
  {
    title: 'Breaking Barriers, Driving Transformation',
    image: '/images/meenakshi/hero-1.jpeg',
    href: '/businesses',
    cta: 'Know More',
  },
  {
    title: 'The Legacy of Proven Performance',
    image: '/images/meenakshi/hero-2.jpg',
    href: '/businesses',
    cta: 'Know More',
  },
  {
    title: 'A Journey Exemplifying Unity in Diversity',
    image: '/images/meenakshi/hero-3.jpeg',
    href: '/businesses',
    cta: 'Know More',
  },
];

/* ---- Home ----------------------------------------------------------------- */

export const home = {
  welcome: {
    heading: 'Welcome to a World of Excellence',
    paragraphs: [
      'Starting out as a dynamic chit-fund company, the Meenakshi Groups is now a successful conglomerate with impressive diversification into verticals such as Financial Services, Fintech, Technology and Consulting, leading-edge Drone Technology, Realty, Solar Energy, Electronic and Print Media, Foods and Beverages, Healthcare, and many more.',
      'With wide-ranging expertise, we provide several top-quality services that inspire supreme trust and faith.',
    ],
    link: { label: 'Know more', href: '/about' },
    apartTitle: 'What Sets Us Apart?',
    apartPoints: [
      'A business approach that always puts the customer first.',
      'Passion to new benchmarks of innovation in technology and service delivery.',
      'The zeal to inspire unwavering trust and faith among our customers and stakeholders.',
      'A steadfast purpose of enabling employee growth and satisfaction.',
    ],
    legacyTitle: 'Our Legacy',
    legacyText:
      'Trust is an asset that is built over time. Through the decades, we have persevered to maintain uncompromising standards of service in every business segment that we have forayed into.\n\nOur exemplary standards of service have helped us create an unmatched legacy of customer service that inspires people to place undying loyalty and trust in us.',
  },
  journey: {
    heading: 'Enriching Lives and Businesses, Since 2016',
    text: 'From a modest chit-fund company in 2016 to a dynamic and impactful corporate powerhouse, the Meenakshi Groups has come a long way in diversifying its presence across a comprehensive range of services with a whopping operational network across several cities and states. Today, our broad-ranging industrial prowess is driving a great transformation of businesses and customer experiences. This accomplishment exemplifies how we yearn for growth as the only constant.',
    link: { label: 'Know More', href: '/businesses' },
    image: '/images/meenakshi/journey-bg.jpg',
  },
  diversity: {
    heading: 'Igniting Excellence with Diversity and Inclusivity',
    paragraphs: [
      'The values of diversity and inclusion are deeply ingrained in the cultural ethos of Meenakshi Groups. We cultivate a profoundly enabling work environment that encourages our workforce to relentlessly innovate and lead by example.',
      'Our organization provides an ideal platform that empowers employees to realize their highest potential. Diversity and inclusiveness are therefore not mere value statements for us, but the mantra by which we thrive.',
    ],
    link: { label: 'Know More', href: '/careers' },
    image: '/images/meenakshi/diversity-bg.jpg',
  },
};

/* ---- About ---------------------------------------------------------------- */

export const about = {
  eyebrow: 'Happy Customers',
  title: 'Harnessing Ideas, Elevating Customer Experiences',
  intro:
    'At Meenakshi Groups, we are building a diverse business ecosystem focused on financial growth, technology, and customer value. From our roots in chit funds, we have expanded into multiple business verticals, offering integrated solutions across Chit Funds, Chit Fund Management Software, Gold Savings Schemes, Digital Gold, Plantation & Nursery, Information Technology, Gold Retail, and Jewellery. Through our ventures, including MyChits, ChitXpert, Suvarna Bhagya, Kuberangold, Meenakshi Plantation, Meenakshi IT Solutions, MGP Gold, and Kuberangold Palace, we strive to deliver trusted services, innovative solutions, and lasting value to our customers.',
  image: '/images/meenakshi/about-hero.jpg',
  stats: [
    { value: '10', label: 'Locations' },
    { value: '500+ ', label: 'Lacks Turnover' },
    { value: '50,', label: 'Gainfully Employed' },
    { value: '2,000', label: 'Happy Customers' },
  ],
  message: {
    heading: 'Promoters Message',
    greeting: 'Dear Stakeholders of Meenakshi Groups,',
before: [
  'As Meenakshi Groups completes over four decades of its journey, I would like to share my thoughts with all our stakeholders about our journey so far and the road ahead.',
  
  'With the vision of steering fresh graduates away from extremist influences in northern Telangana, Meenakshi Groups was established on 1st May 2016 in Bengaluru District, in the erstwhile State of Karnataka, India.',
  
  'Fresh graduates from local colleges across various districts were recruited and empowered to independently manage business operations. They were entrusted with responsibilities such as onboarding customers and providing the best possible service through complete transparency, fulfilling every commitment, and adhering to all applicable laws.',
  
  'With this vision in mind, the Group expanded its business activities every year, either by entering entirely new sectors or by expanding its existing operations.'
],
    valuesTitle: 'Our Core Values:',
    values: [
      'To be transparent and equitable in all dealings with stakeholders by fulfilling all promises made, whether in pandemic or otherwise.',
      'Empower all staff members to fulfill the commitments made to the customers, come rain or shine.',
      'Contribute back to society by keeping aside fair amount of share in the profits.',
    ],
    after: [
      'These values have led ‘Meenakshi Groups’ to serve several lakhs of customers in the fields of financial services, hospitality, information technology, real estate, agriculture, media, green energy, drones and what not.',
      'While Group has prospered over four decades of journey, as any other corporate, we have our share of ups and downs. Over the period we have learnt the importance of nurturing sustainable businesses, both in terms of addressing the need of providing best customer services and at the same time, need of achieving optimal profitability, which are very important to serve the interests of all stakeholders involved in the ecosystem.',
      'Since all commitments made can be fulfilled only by the staff working in the company, all staff members are appropriately incentivized, when the core values are met.',
      'I take this opportunity to thank thousands of our staff members, serving several lakhs of customers for decades.',
      'I also take this opportunity to reassure all our customers that the core values of Meenakshi Groups are strongly imbibed in our people to fulfill all commitments made in the times to come.',
    ],
    regards: 'Warm regards,',
    name: 'Chandrashekar shekar',
    role: 'Chairman- Meenakshi IT Solutions Pvt. Ltd.',
    photo: '/images/meenakshi/chairmanphoto.png',
  },
  mission: {
    heading: 'Our Mission',
    text: 'Meenakshi Groups’ mission is to transform the services ecosystem with the purpose of enabling superior customer experiences. In doing so, we aim to harness cutting-edge technology and further innovate upon it to drive inspirational business growth for clients and help them sustain it. Our mission enables us to profoundly enrich the experiences of our customers and make a difference in the standards of service delivery.',
    image: '/images/meenakshi/mission-bg.jpg',
  },
  vision: {
    heading: 'Our Vision',
    title: 'Inspiring a Trust-based Relationship with our Customers and Stakeholders',
    text: 'At Meenakshi Groups, we strongly believe in the need to earn invaluable goodwill by making a tremendously positive difference in our stakeholders’ experiences with us. We are constantly in pursuit of our vision by ensuring extraordinary and unrivaled quality of services to our clients. This significantly drives our employee capabilities and positively influences our organizational standing, helping us build a truly worthwhile relationship of faith and trust with our customers, stakeholders, and the wider society.',
    image: '/images/meenakshi/vision-bg.jpg',
  },
  philosophy: {
    heading: 'Synergy. Ethics. Sustainability.',
    text: 'Our philosophical foundations are strongly rooted in synergy, ethics, and sustainability. We always stand by those principles while being impactful for our customers, employees, stakeholders, and society at large. The above values always reflect in our business environment, shaping remarkable outcomes and inspiring a great overall outlook for the organization.',
  },
};

/* ---- Community ------------------------------------------------------------ */

export const community = {
  eyebrow: 'Community',
  title: 'Helping Society to Be a Better Place to Grow and Learn',
  image: '/images/meenakshi/community-hero.jpg',
  education: {
    heading: 'Education',
    title: 'Education Made Accessible for the Underprivileged',
    paragraphs: [
      'Many bright minds in India are unable to receive their education due to adverse life circumstances. Through its charitable trust ‘Sankshema’, Meenakshi Groups helps students from underprivileged backgrounds to complete their higher education through worthwhile scholarship schemes.',
      'With Sankshema’s support, thousands of underprivileged students have been making great strides in their careers. Today, they are also contributing to Sankshema and helping several students of their kind to rise in life, thus giving back to society.',
    ],
    image: '/images/meenakshi/community-education.jpg',
  },
  orphanage: {
    heading: 'Orphanage for Children',
    title: 'Orphanage for Children',
    text: 'The Group runs a children’s orphanage with the name Meenakshi Balakuteer which houses girls and boys of school-going age. The orphanage provides them shelter with several facilities for their sustenance, well-being, development, and safety.',
    highlightsTitle: 'Highlights',
    highlights: [
      'Spacious orphanage facility spread over a sprawling 816 sq. yards of land.',
      '5 floors with fire safety equipment installed.',
      'Dedicated spaces for 33 beds, kitchen, dining hall, resting room/sick room, indoor games, restroom/washroom, wash area, and parking.',
      'Security personnel and CCTV cameras for security.',
    ],
    buildingImage: '/images/meenakshi/orphanage-building.jpg',
    boysImage: '/images/meenakshi/orphanage-boys.jpg',
    handsImage: '/images/meenakshi/hands.jpg',
  },
  cancer: {
    heading: 'Cancer Care',
    title: 'World-class Cancer Treatment for the Underprivileged',
    paragraphs: [
      'We care for the community and we believe in the well-being of everyone. With that in mind, under its charitable trust Sankshema, the Meenakshi Groups ran a not-for-profit, 150-bed state-of-the-art Cancer hospital named Sushruta from 1995 to 2019 in Karimnagar. Its name Sushruta is inspired by the ancient renowned Indian surgeon of the same name.',
      'This Cancer hospital catered to the cancer treatment and nutritional needs of underprivileged sections of people free of cost, saving their lives with world-class treatment and helping them lead better lives. The Sushruta Cancer Hospital was instrumental in looking after the cancer treatment of populations in rural areas.',
    ],
  },
};

/* ---- Careers -------------------------------------------------------------- */

export const careers = {
  eyebrow: 'Extraordinary Opportunities for Extraordinary People',
  title: 'Celebrating Diversity, Fostering Innovation',
  image: '/images/meenakshi/careers-hero.jpg',
  ecosystem: {
    heading: 'An Ecosystem for Everyone',
    paragraphs: [
      'Diversity is a way of life that is celebrated at Meenakshi Groups where an ecosystem of innovation driven by skilled individuals from immensely diverse backgrounds is constantly nurtured.',
      'We offer a highly conducive environment for employees with multitudinous competencies to apply their professional skills and enrich them further. In celebrating diversity, we also foster a culture of equality that empowers every employee to innovate and be successful.',
    ],
    image: '/images/meenakshi/careers-ecosystem.jpg',
  },
  opportunities: {
    heading: 'Embrace Opportunities that Nurture and Reward Your Talent',
    text: 'Joining the prestigious Meenakshi Groups is about more than just securing a good job. Our organization nurtures a vibrant work ecosystem that inspires truly fulfilling careers. We welcome you to join our corporate family and put yourself on a gratifying journey of phenomenal growth where the sky’s the limit.',
    listTitle: 'We are your most desirable workplace if you:',
    list: [
      'Enjoy challenges and thrive amidst them.',
      'Aim for relentless learning and growth.',
      'Seek unlimited growth avenues that strike a healthy work-life balance.',
      'Love to innovate and be ahead of the curve.',
    ],
    image: '/images/meenakshi/careers-opportunities.jpg',
  },
  form: {
    heading: 'Script Your Success Story with Us',
    image: '/images/meenakshi/careers-form.jpg',
  },
};

/* ---- Contact -------------------------------------------------------------- */

export const contact = {
  eyebrow: 'Contact Us Today!',
  title: 'Let’s Make Great Strides for You.',
  image: '/images/meenakshi/contact-hero.jpg',
  introHeading: 'Connect with Us',
  intro:
    'Thank you for your interest in Meenakshi Groups. Contacting us is very easy. Whether you’re a client, job seeker, analyst, or journalist, you can find the most convenient way to contact us below.',
  corporate: {
    heading: 'Corporate Office',
    name: 'Meenakshi Groups',
    address: '11/36-25, 3rd Floor, 2nd Main, Kathriguppe Main Road, Banashankari Stage 3, Bengaluru, Karnataka 560085.',
    email: 'support.meenakshigroups@gmail.com',
    phone: '+91 94839 00777',
    hours: 'Monday – Saturday, 9:30 AM – 6:30 PM',
  },
  mapImage: '/images/meenakshi/contact-map.jpg',
};

/* ---- Businesses ----------------------------------------------------------- */

export interface JourneyEntry {
  year: string;
  title: string;
  paragraphs: string[];
}

export const journey: JourneyEntry[] = [
  {
    year: '1981',
    title: 'Chit Funds',
    paragraphs: [
      'Meenakshi Groups predominantly started off as a leading chit-funds company that inspired people and households to build sizeable savings for life through noteworthy chit-fund schemes.',
      'With the name Meenakshi Chits, our chit-fund business thrives to this day, encouraging the thrift culture among the people of today’s generation (including youth) and empowering them financially to fulfill their dreams and goals.',
    ],
  },
  {
    year: '1982',
    title: 'Real Estate',
    paragraphs: [
      'Real Estate has been continuously evolving as an investment option for people. To capitalize on this opportunity and provide people with quality and secure properties, the Group forayed into this industry to engage in the purchase of plots of land with clear titles and develop them as worthwhile properties for buyers. We also facilitate ownership of residential apartments under this segment.',
    ],
  },
  {
    year: '1992',
    title: 'Financial Services',
    paragraphs: [
      'The Group has developed a major foothold in the financial services market by serving even the uncovered sections of the populace with services that enable financial inclusion.',
      'Extending finances/credit to enterprising and ambitious people and empowering them on the path of entrepreneurship and financial upliftment has been a core part of our Group’s financial services. We operate our financial services unit with the name Bijay Finance which is an NBFC (Non Banking Financial Services Company) and is a popular name in the state of Telangana.',
    ],
  },
  {
    year: '2004',
    title: 'Solar Power',
    paragraphs: [
      'Clean and sustainable energy sources will drive the future. Solar Energy is the foremost of those energy sources and the Group has also forayed into this sector to provide clean, reliable, and affordable solar power to households and industries with the brand name Meenakshi Power and Infra Pvt. Ltd.',
      'Through our solar power business, we aim to help people reduce their carbon footprint and contribute to the betterment of the environment.',
    ],
  },
  {
    year: '2004',
    title: 'Healthcare',
    paragraphs: [
      'We care for your health. Medical needs and related expenses have shot up exponentially in today’s times. In view of this, we have set up a dedicated unit that empowers people to pick the best health insurance products at the best prices which helps them stay equipped to handle healthcare concerns without putting a burden on their lifetime savings.',
      'This dedicated unit that looks after our healthcare business operates with the name Meenakshi Health Club Pvt. Ltd.',
      'Apart from comprehensive insurance services, Meenakshi Health Club also runs Ayurvedic Hospitals for those who want to avail Ayurvedic treatment for their health conditions.',
    ],
  },
  {
    year: '2006',
    title: 'Electronic Media',
    paragraphs: [
      'Meenakshi Groups has an impressive presence in the electronic media industry. Our electronic media channel HMTV is doing a splendid job of delivering the latest, authentic, and unbiased news to people of the two Telugu states of Telangana and Andhra Pradesh on a daily basis.',
    ],
  },
  {
    year: '2007',
    title: 'Agriculture',
    paragraphs: [
      'The Meenakshi Groups entered the field of agriculture with its subsidiary unit of Meenakshi Agro. This unit of the Group engages in sustainable farming practices to produce 100% organic fruits and vegetables to promote better health among people. To achieve the best results, the unit has derived enormous horticultural know-how on productive and sustainable farming practices through extensive collaborations with counterparts in Israel.',
    ],
  },
  {
    year: '2008',
    title: 'IT & Consulting',
    paragraphs: [
      'IT & Consulting has become one of Meenakshi Groups’ forte over the years. To tap into the huge potential of the IT services markets, the Group has also successfully diversified its business to provide excellent IT & Consulting services to clients in India and abroad.',
      'The Group’s IT & Consulting divisions are a feather in the cap of its exhaustive list of accomplishments and they operate with the brand names of Meenakshi IT and KCS Technologies.',
    ],
  },
  {
    year: '2008',
    title: 'Construction and Allied Services',
    paragraphs: [
      'With the aim to build world-class infrastructure and contribute to the vibrant transformation of urban landscapes, the Group forayed into the development of avant-garde commercial buildings and top-quality residential spaces.',
      'With several successful high-class commercial and residential construction projects across cities and states under its belt, the Meenakshi Groups is now a major force and a prestigious name to reckon with in the construction industry.',
    ],
  },
  {
    year: '2010',
    title: 'Property Management Services',
    paragraphs: [
      'To complement its construction services, the Group has also set up a property management services unit named Meenakshi Property Management Pvt. Ltd. that looks after the comprehensive maintenance of a building/property post its construction.',
      'The unit renders top-quality maintenance services for buildings and other occupied properties.',
    ],
  },
  {
    year: '2011',
    title: 'Print Media',
    paragraphs: [
      'Adding on to its electronic media wing, the Group launched its print media product - The Hans India newspaper in 2011. This daily newspaper delivers high-quality English news to people in Telangana, Andhra Pradesh, and New Delhi. It is poised to be a national daily newspaper in the years to come.',
    ],
  },
  {
    year: '2013',
    title: 'Precast Technology',
    paragraphs: [
      'With the idea of keeping up with the latest technology/concepts in the construction industry, the Group has set up a dedicated unit for precast technology to enable the quick and cost-effective construction of commercial high-rises and residential buildings.',
      'Our dedicated unit that administers the services related to precast technology is named Meenakshi Precast.',
    ],
  },
  {
    year: '2014',
    title: 'Business Center Facility',
    paragraphs: [
      'To enable entrepreneurs and business owners to carry out their business ideas efficiently, the Group launched the Meenakshi Business Center. The center allows a dedicated working space for entrepreneurs and business owners from where they can go about and streamline their business operations effortlessly.',
    ],
  },
  {
    year: '2014',
    title: 'Distribution Channels',
    paragraphs: [
      'Meenakshi Groups has also established itself in the segment of distribution services for sale/supply of electronic goods. With respect to this segment, the Group has incorporated a division named Ace Tech Products Pvt. Ltd. that engages in the sale/supply of branded electronic goods in the markets of the two Telugu states of Telangana and Andhra Pradesh.',
    ],
  },
  {
    year: '2014',
    title: 'Hotels and Restaurants',
    paragraphs: [
      'To tap into the potential of the tourism and hospitality industry, the Meenakshi Groups ventured into the business of running hotels and restaurant chains across locations. As of today, the Group has been making significant strides in the business through profitable expansions and is contributing significantly to the hospitality industry.',
    ],
  },
  {
    year: '2018',
    title: 'EdTech',
    paragraphs: [
      'To enable easy learning and mastering of skills for people of all ages and backgrounds, the Group launched its EdTech business in 2018. Launched with the brand name Meenakshi Knowledge Hub Pvt. Ltd., this business unit focuses on providing the most effective e-learning solutions to aspiring people of diverse profiles at highly affordable pricing. In essence, this business makes effective e-learning accessible to all.',
    ],
  },
  {
    year: '2018',
    title: 'Corporate Services',
    paragraphs: [
      'Recognizing the aspirations of ambitious entrepreneurs and business owners to operate with a clear and registered identity, adequate documentation, compliances, and requisite licensing, the Group has also set up its corporate services unit.',
      'This unit helps entrepreneurs and business owners to register their businesses, prepare the required documentation/paperwork, fulfill compliance requirements, obtain the requisite licenses, and register a trademark for their products and services.',
    ],
  },
  {
    year: '2020',
    title: 'Marketing Services',
    paragraphs: [
      'Meenakshi Groups Marketing Services, a specialized unit of the Meenakshi Groups was incorporated to undertake dedicated marketing and branding activities for businesses and services looking to enhance their market outreach. In this segment, we are especially leveraging the new age Digital Marketing concepts to help our clientele reach far into new market horizons and capture a greater market share that transcends several demographics.',
      'Using our digital marketing expertise, we have marketed the products and services of a multitude of organizations that includes prestigious names such as the World Trade Center Shamshabad (WTC Shamshabad).',
    ],
  },
  {
    year: '2022',
    title: 'Aviation/Drone Technology',
    paragraphs: [
      'Pavaman Aviation Pvt. Ltd., a constituent of Meenakshi Groups launched in 2022, is a new-age drone manufacturing company with the goal of contributing to an inspirational modernization of agriculture. The company envisions to achieve this through the following components:',
    ],
  },
];

export interface VerticalBlock {
  title: string;
  text: string;
  link?: { label: string; href: string };
}

export interface VerticalGroup {
  title: string;
  items: string[];
}

export interface Vertical {
  id: string;
  label: string;
  icon: string;
  image: string;
  paragraphs?: string[];
  bullets?: string[];
  blocks?: VerticalBlock[];
  features?: { title: string; text: string }[];
  companies?: string[];
  groups?: VerticalGroup[];
  links?: { label: string; href: string }[];
}

export const verticals: Vertical[] = [
  {
    id: 'chit-funds',
    label: 'Chit Funds',
    icon: 'coins',
    image: '/images/meenakshi/v-chit-funds.jpg',
    paragraphs: [
      'Established in 1981,  Meenakshi IT Solutions Pvt. Ltd. (Formerly Meenakshi Chit Funds Pvt. Ltd.) is the esteemed flagship company of the renowned Meenakshi Groups. With a rich history and unwavering commitment to excellence, it has emerged as a trusted leader in the Chits business. Through strategic expansion, it now operates six subsidiaries in diverse regions, reflecting visionary leadership and solidifying its position as an industry pioneer.',
    ],
    companies: [
      'Meenakshi IT Solutions Pvt. Ltd.',
      'Meenakshi Chits(Karnataka) Pvt. Ltd.',
      'Meenakshi Chits(Hyderabad) Pvt. Ltd.',
      'Meenakshi Chits(Kakatiya) Pvt. Ltd.',
      'Meenakshi Chits(Kosta) Pvt. Ltd.',
      'Meenakshi Chits(Rayalaseema) Pvt. Ltd.',
      'Meenakshi Chits(Telangana) Pvt. Ltd.',
      'BVM Chit Funds Pvt. Ltd.',
      'Kadapa Chit Funds Pvt. Ltd.',
    ],
  },
  {
    id: 'real-estate',
    label: 'Real Estate',
    icon: 'building',
    image: '/images/meenakshi/v-real-estate.jpg',
    paragraphs: [
      'Meenakshi Groups’ real estate business enables ownership of commercial properties, open plots, villas, and residential apartments for interested buyers. To complement this business, we also go the extra mile to facilitate the leasing of commercial properties to suitable tenant(s) and provide their owners with a decent avenue for a great second income. Meenakshi Towers and Meenakshi Kavuri Hub in the financial district of Hyderabad and Meenakshi Business Park hosting India’s largest World Trade Center in Shamshabad are some of the hallmark examples of our commercial real estate projects.',
    ],
    groups: [
      { title: 'Commercial', items: ['Meenakshi towers'] },
      {
        title: 'Others',
        items: [
          'Kausalya Avenues Pvt. Ltd.',
          'Ujwala Developers Pvt. Ltd.',
          'Kausalya Infra Projects Pvt. Ltd.',
          'Preethi Villas Pvt. Ltd.',
          'Meenakshi Infra Avenues Pvt. Ltd.',
          'Kausalya Management Services & Structures Pvt. Ltd.',
          'Ramya Constructions limited',
          'Meenakshi Foods and Structures Pvt. Ltd.',
          'Nalgonda Realtors Pvt. Ltd.',
          'Indur Developers and Agencies Pvt. Ltd.',
          'Indur Avenues Pvt. Ltd.',
          'Meenakshi Property Developers limited',
          'Kausalya Agro Farms & Developers Pvt. Ltd.',
          'Dakshin Infrastructures Pvt. Ltd.',
          'Meenakshi Infra Projects Pvt. Ltd.',
          'BVM Energy and residency Pvt. Ltd.',
          'Meenakshi Realty Consultants Pvt. Ltd.',
        ],
      },
    ],
  },
  {
    id: 'nbfc',
    label: 'NBFC',
    icon: 'rupee',
    image: '/images/meenakshi/v-nbfc.jpg',
    paragraphs: [
      'Our NBFC operates under the name Bijay Finance and Investment Pvt. Ltd. in Telangana and makes finance easily available to all sections of society. By getting hassle-free access to credit/finance from our NBFC, several ambitious and entrepreneurial people have made it big in their lives. We have made finance available even to the unserved sections of the populace and take pride in helping transform their lives through fulfillment of their goals.',
    ],
    links: [{ label: 'bijayfinance.com', href: 'http://bijayfinance.com/' }],
  },
  {
    id: 'solar-power',
    label: 'Solar Power',
    icon: 'sun',
    image: '/images/meenakshi/v-solar-power.jpg',
    paragraphs: [
      'Meenakshi Power and Infra Pvt. Ltd., launched in 2004, is an exceptional force in Engineering, Procurement, and Construction (EPC) services. With a highly experienced team of engineers possessing over 20 years of expertise in the Solar Energy Sector, we deliver outstanding solar power solutions to clients. Adapting to evolving policies and guidelines from the Government of India and State Governments, they navigate the ever-changing landscape of solar projects with finesse. We consistently demonstrate dedication and competence, providing top-notch solutions for both internal and external clients.',
    ],
    links: [{ label: 'www.meenakshipower.com', href: 'https://www.meenakshipower.com' }],
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    icon: 'heart',
    image: '/images/meenakshi/v-healthcare.jpg',
    paragraphs: [
      'Meenakshi Health Club Pvt. Ltd., part of the prestigious Meenakshi Groups, excels in providing comprehensive healthcare and financial security solutions. With competitively designed Health Insurance, General Insurance, and Life Insurance products, they have earned a stellar reputation in the insurance industry. Partnering with renowned insurers such as Star Health Insurance, Care Health Insurance, Reliance, Tata AIG, IFFCO-Tokio, Life Insurance Corporation of India, and ICICI Prudential, Meenakshi Health Club ensures top-notch coverage for the insured. Their dedicated claims settlement department ensures efficient and reliable processing, offering convenience and peace of mind to policyholders.',
      'Apart from comprehensive insurance services, Meenakshi Health Club also runs Ayurvedic Hospitals for those who want to avail Ayurvedic treatment for their health conditions.',
      'Its subscribers/members get the following benefits with respect to Ayurvedic treatment:',
    ],
    bullets: [
      'Discounted prices for Ayurvedic treatment at Meenakshi Ayurveda’s branches in KPHB, Champapet, and Warangal for patients of both the In-Patient and Out-Patient Departments.',
      '12 consultations free of cost at Meenakshi Ayurveda Centers.',
    ],
  },
  {
    id: 'media',
    label: 'Media',
    icon: 'megaphone',
    image: '/images/meenakshi/v-media.jpg',
    blocks: [
      {
        title: 'Television',
        text: 'Established in 2006, HMTV News Channel is a beacon of unbiased Telugu news coverage in Andhra Pradesh and Telangana. With a commitment to journalistic integrity, it delivers pro-people content rooted in objectivity, fairness, and constructiveness. HMTV has earned trust and admiration, solidifying its position as a respected source in the media landscape.',
      },
      {
        title: 'Newspaper',
        text: 'Launched on July 15th, 2011, The Hans India is an exceptional English Daily newspaper that has achieved remarkable growth, securing the 4th rank in circulation among Telugu-speaking states. With a team of seasoned journalists, it is poised to become a leading English Newspaper nationally. Its outstanding performance is evident with a phenomenal 102% increase in print orders, a remarkable 205% growth in circulation revenue, and an astonishing surge of 1308% in advertisement revenue.',
      },
      {
        title: 'Digital',
        text: 'The Hans India Digital is an exceptional online extension of the renowned English Daily that was established on July 15th, 2011, offering readers instant access to credible and insightful news. With a dynamic, user-friendly platform, it caters to the evolving presence of a digital audience by delivering real-time updates, multimedia content, and in-depth reporting. As it continues to expand its digital footprint among tech-savvy readers, the strong online presence expands The Hans India’s reach and guarantees that high-quality journalism is available on all platforms and in all regions.',
        link: { label: 'www.thehansindia.com', href: 'https://www.thehansindia.com' },
      },
      {
        title: 'Marketing',
        text: 'BVM Digital Media, the powerhouse of digital innovation, is creating noise and reshaping the future of marketing. With forward-thinking digital expertise, we elevate brands to new heights. Fueled by creativity and cutting-edge tech, our expert team stays ahead of trends to drive results that fuel your growth. From content production and social media posts to performance marketing and video marketing, BVM Digital Media enables brands to attain significant expansion and high visibility.',
        link: { label: 'www.bvmdigitalmedia.com', href: 'https://www.bvmdigitalmedia.com' },
      },
    ],
  },
  {
    id: 'agriculture',
    label: 'Agriculture',
    icon: 'leaf',
    image: '/images/meenakshi/v-agriculture.jpg',
    paragraphs: [
      'Established in 2007, Meenakshi Agro Farms India Pvt. Ltd. excels in large-scale horticulture production, specializing in 11 fruit varieties including mango. With a commitment to sustainability, the company operates a nursery that produces thousands of saplings. It also engages in vegetable cultivation and plans to establish a fruit processing unit. Impressively, the company operates a dairy yielding 300 liters of milk daily, along with sheep rearing and piggery activities. Meenakshi Agro Farms’ dedication to excellence, sustainable practices, and diversification positions it as a leader in the agricultural industry, contributing to its robust growth.',
    ],
    companies: ['Deccan Fruit Growers Association', 'GGR Farms Pvt. Ltd.'],
  },
  {
    id: 'information-technology',
    label: 'Information Technology',
    icon: 'monitor',
    image: '/images/meenakshi/v-information-technology.jpg',
    paragraphs: [
      'Meenakshi IT offers comprehensive services in Software Development, Custom Applications, ERP, Fintech, Database Administration, and Mobile Applications, providing a wide range of solutions. With a commitment to cost-effective and high-end solutions, the company ensures innovative offerings and a seamless user experience. With its outstanding reputation as a provider of cutting-edge tech solutions, Meenakshi IT has scaled the peaks of customer satisfaction in service delivery.',
      'On the other hand, KCS Technologies is our group company that provides expert consulting services on new-age technologies to clients across the globe. With broad-ranging prowess in cutting-edge software technologies, the company has earned a great reputation for fulfilling niche technology deployments for several companies.',
    ],
    links: [{ label: 'www.meenakshiit.com', href: 'https://www.meenakshiit.com' }],
    companies: ['Knowledge Matrix (india) Pvt. Ltd.'],
  },
  {
    id: 'construction-services',
    label: 'Construction Services',
    icon: 'layers',
    image: '/images/meenakshi/v-construction-services.jpg',
    paragraphs: [
      'Meenakshi Groups’ construction services segment engages in the development of world-class commercial and residential buildings. We have made our mark in both construction categories with reputable projects under our belt. Meenakshi Towers and Meenakshi Kavuri Hub in Hyderabad’s financial district, and Meenakshi Business Park in Shamshabad are among some of our monumental commercial construction projects, while Meenakshi Gulmohar in Warangal, Vishwas Residency in Nuzvid, Kaushalya Apartments in Sangareddy, and Kaushalya Heights in Kurnool are our most remarkable residential construction projects.',
    ],
    companies: [
      'Meenakshi MEP Services Pvt. Ltd.',
      'Meenakshi Design Consultants Pvt. Ltd.',
      'Meenakshi Project Management Consultants Pvt. Ltd.',
    ],
  },
  {
    id: 'property-management',
    label: 'Property Management',
    icon: 'key',
    image: '/images/meenakshi/v-property-management.jpg',
    paragraphs: [
      'Meenakshi Property Management Pvt. Ltd. looks after the comprehensive management of properties post their construction. We cater to the comprehensive maintenance and security aspects (including electronic surveillance) of properties in the most professional manner. Customers trust us with the efficient management of their properties and we have always delivered exceptional results on that front.',
    ],
    links: [{ label: 'www.kapitalifm.com', href: 'https://www.kapitalifm.com' }],
  },
  {
    id: 'precast',
    label: 'Precast',
    icon: 'grid',
    image: '/images/meenakshi/v-precast.jpg',
    paragraphs: [
      'Meenakshi Precast, a proud member of the esteemed Meenakshi Groups, is a leading manufacturer and seller of Precast walls. With our rich industrial experience and unwavering commitment to quality, we offer a flawless range of Concrete Products to clients nationwide. Our privilege lies in partnering with business giants and providing top-notch products and veteran services in the construction of Pre-stressed Pre-cast Compound walls.',
    ],
  },
  {
    id: 'business-center',
    label: 'Business Center',
    icon: 'briefcase',
    image: '/images/meenakshi/v-business-center.jpg',
    paragraphs: [
      'Started in 2014, Growork is a business center brand launched by Meenakshi Business Center Pvt. Ltd. It offers flexible workplace solutions to startups and established companies of all sizes. With a blend of communal and glassed-in office spaces, Growork provides an ideal work-play environment for today’s generation. Whether building apps, shaping the new economy, or exploring next-generation business ideas, Growork offers entrepreneurs the convenience of monthly leases and the camaraderie of like-minded individuals. Clients can choose from private offices, co-working spaces, virtual offices, and meeting rooms.',
    ],
    companies: ['Bvm Property Leasing Pvt. Ltd.'],
  },
  {
    id: 'distribution-channel',
    label: 'Distribution & Channel',
    icon: 'truck',
    image: '/images/meenakshi/v-distribution-channel.jpg',
    paragraphs: [
      'Under this vertical, Ace Tech India Pvt. Ltd. is a unit of Meenakshi Groups that facilitates sale/supply of branded electronic goods such as copiers, printers, computers, CCTV cameras, UPS systems, water purifiers, and more. Its unwavering commitment to delivering cutting-edge solutions and sourcing top-notch products in the realm of high-quality electronic goods sets it apart as a trusted provider in the industry.',
    ],
    links: [{ label: 'www.acetechproducts.com', href: 'https://www.acetechproducts.com' }],
  },
  {
    id: 'hotels-restaurants',
    label: 'Hotels & Restaurants',
    icon: 'bed',
    image: '/images/meenakshi/v-hotels-restaurants.jpg',
    paragraphs: [
      'Oakwood Residence Meenakshi Hyderabad is a highly acclaimed five-star serviced apartment hotel in Gachibowli, Hyderabad, with 20 floors and 158 meticulously designed rooms featuring inbuilt kitchens. The property offers a 24-hour restaurant, bar, private dining facilities, and spacious banquet halls, ensuring a comfortable stay. Hotel Sinduri, a reputable three-star establishment in Warangal District, offers 23 well-appointed rooms, an attached restaurant serving delectable meals, and flexible banqueting facilities.',
    ],
    companies: ['Meenakshi Foods And Beverages Pvt. Ltd.', 'Meenakshi Resorts Pvt. Ltd.'],
  },
  {
    id: 'edtech',
    label: 'EdTech',
    icon: 'book-open',
    image: '/images/meenakshi/v-edtech.jpg',
    paragraphs: [
      'Through our EdTech segment launched in 2018, we connect and empower students and trainers worldwide for knowledge sharing. With a live online management system, this platform benefits individuals, teaching institutes, and students alike. Its skill-centric and market-based solutions cater to diverse career needs globally, prioritizing successful outcomes for the communities of both students and trainers.',
    ],
  },
  {
    id: 'corporate-services',
    label: 'Corporate Services',
    icon: 'clipboard',
    image: '/images/meenakshi/v-corporate-services.jpg',
    paragraphs: [
      'BVM Corporate Services is a unit of Meenakshi Groups that provides a host of corporate services such as company registration, GST enrolment, compliance fulfillment, professional tax advisory, accounting services, trademark registrations, and many more. Businesses can benefit enormously from BVM’s broad-ranging expertise on corporate matters and fulfill all compliance requirements.',
    ],
  },
  {
    id: 'marketing-services',
    label: 'Marketing Services',
    icon: 'trending-up',
    image: '/images/meenakshi/v-marketing-services.jpg',
    paragraphs: [
      'Through our marketing segment, we provide marketing and branding services for businesses looking to enhance their market outreach. It involves the use of new-age digital marketing concepts to help our clientele reach far into new market horizons and capture a greater market share that transcends several demographics. Several big businesses/organizations have benefited from our digital marketing expertise which includes prestigious names such as Word Trade Center Shamshabad (WTC Shamshabad).',
    ],
    companies: ['Meenakshi Groups Marketing Services Pvt. Ltd.', 'WTC - Forum for Economic Development'],
  },
  {
    id: 'aviation-drone-technology',
    label: 'Aviation/Drone Technology',
    icon: 'plane',
    image: '/images/meenakshi/v-aviation-drone-technology.jpg',
    paragraphs: [
      'Pavaman Aviation Pvt. Ltd., a constituent of Meenakshi Groups launched in 2022, is a new-age drone manufacturing company contributing to an inspirational modernization of agriculture. The company envisions to achieve this through the following components:',
    ],
    features: [
      {
        title: 'Precision-based Inputs for Productivity',
        text: 'Involves delivering precise advisories and inputs to diagnose cultivation-related problems and provide impactful solutions to address them and enhance crop yield.',
      },
      {
        title: 'Replacing Manual Effort with Smart Technology',
        text: 'Incorporates use of smart technology to replace conventional manual methods of farming to make agriculture convenient, sustainable, and motivating for the next generations to continue.',
      },
      {
        title: 'Combining Robust Experiences and Technological Proficiency',
        text: 'Envisages the right combination of rich experiences of farming experts with the adept use of technological solutions to help agriculture constantly evolve for the best outcomes.',
      },
    ],
  },
];

export const brands = [
  {
    icon: 'rupee',
    category: 'Chit Funds',
    name: 'MyChits',
    description:
      'A digital chit fund platform for exploring plans, auctions, joining groups and keeping instalments, receipts and scheme progress in one clear place.',
    href: 'https://mychits.co.in',
    domain: 'mychits.co.in',
  },
  {
    icon: 'sliders',
    category: 'Software',
    name: 'ChitXpert',
    description:
      'Chit fund management software that brings auctions, member records, collections and reporting into a single connected workspace.',
    href: 'https://chitxpert.com',
    domain: 'chitxpert.com',
  },
  {
    icon: 'sparkle',
    category: 'Gold Savings',
    name: 'Suvarna Bhagya',
    description:
      'A gold purchase savings scheme for building towards jewellery and celebrations with flexible monthly instalments and clear benefits.',
    href: 'https://suvarnabhagya.com',
    domain: 'suvarnabhagya.com',
  },
  {
    icon: 'chart',
    category: 'Digital Gold',
    name: 'Kuberangold',
    description:
      'Buy, hold and sell digital gold and silver by the gram, with live rates and a simple, traceable record of every transaction.',
    href: 'https://kuberangold.com',
    domain: 'kuberangold.com',
  },
  {
    icon: 'leaf',
    category: 'Plantation & Nursery',
    name: 'Meenakshi Plantation',
    description:
      "A plantation and nursery venture rooted in patient, long-term growth and a closer connection to the land.",
    href: 'https://meenakshiplantation.com',
    domain: 'meenakshiplantation.com',
  },
  {
    icon: 'briefcase',
    category: 'Technology',
    name: 'Meenakshi IT Solutions',
    description:
      "The in-house technology team supporting the group's digital platforms, products and the people who run them day to day.",
    href: null,
    domain: null,
  },
  {
    icon: 'award',
    category: 'Gold Retail',
    name: 'MGP Gold',
    description:
      "A gold retail venture connected to the group's wider gold and savings ecosystem, built around trust and transparency.",
    href: 'https://mgpgold.com',
    domain: 'mgpgold.com',
  },
  {
    icon: 'star',
    category: 'Jewellery',
    name: 'Kuberangold Palace',
    description:
      'A BIS-hallmarked gold jewellery house for everyday pieces, bridal collections and the celebrations in between.',
    href: 'https://kuberangoldpalace.com',
    domain: 'kuberangoldpalace.com',
  },
];

export const businesses = {
  eyebrow: 'Businesses',
  title: 'From a Startup in 2016 To a Conglomerate Today',
  subtitle: 'Accompany Us Down the Memory Lane.',
  intro:
    'What is today a conglomerate of successful ventures was once a startup. The journey of Meenakshi Groups can be best described as “unstoppable” as year after year, it expanded and branched out to become one of the most elite business groups in India.',
  image: '/images/meenakshi/businesses-hero.png',
};
