import { CountryInfo, NavItem, Page, Testimonial, TravelPackage } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', page: Page.HOME },
  { label: 'Student Consultancy', page: Page.STUDENT_CONSULTANCY },
  { label: 'Visit Visa', page: Page.VISIT_VISA },
  { label: 'Air Tickets', page: Page.AIR_TICKETS },
  { label: 'Road Tickets', page: Page.ROAD_TICKETS },
  { label: 'Packages', page: Page.PACKAGES },
  { label: 'About', page: Page.ABOUT },
  { label: 'Contact', page: Page.CONTACT },
];

export const NATIONALITIES = [
  'United States', 'United Kingdom', 'Canada', 'Australia', 'India', 
  'Pakistan', 'Bangladesh', 'UAE', 'China', 'Nigeria', 'Philippines', 
  'Germany', 'France', 'Brazil', 'South Africa'
];

export const STUDENT_COUNTRIES: CountryInfo[] = [
  {
    id: 'uk',
    name: 'United Kingdom',
    image: 'https://picsum.photos/800/600?random=1',
    description: 'Home to some of the world’s oldest and most prestigious universities.',
    visaType: 'Student',
    requirements: ['IELTS/TOEFL', 'Bank Statement', 'Academic Transcripts', 'CAS Letter'],
    cost: '£12,000 - £25,000 per year',
    universities: ['Oxford', 'Cambridge', 'Imperial College', 'UCL']
  },
  {
    id: 'canada',
    name: 'Canada',
    image: 'https://picsum.photos/800/600?random=2',
    description: 'High quality of life, post-study work permits, and welcoming culture.',
    visaType: 'Student',
    requirements: ['IELTS (6.0+)', 'GIC ($10,000)', 'Letter of Acceptance', 'Medical Exam'],
    cost: 'CAD 15,000 - CAD 35,000 per year',
    universities: ['Toronto', 'McGill', 'UBC', 'Waterloo']
  },
  {
    id: 'usa',
    name: 'USA',
    image: 'https://picsum.photos/800/600?random=3',
    description: 'The top destination for international students with diverse programs.',
    visaType: 'Student',
    requirements: ['SAT/GRE', 'IELTS/TOEFL', 'I-20 Form', 'Financial Proof'],
    cost: '$20,000 - $60,000 per year',
    universities: ['MIT', 'Stanford', 'Harvard', 'Caltech']
  },
  {
    id: 'australia',
    name: 'Australia',
    image: 'https://picsum.photos/800/600?random=4',
    description: 'Great weather, relaxed lifestyle, and top-tier education system.',
    visaType: 'Student',
    requirements: ['IELTS', 'COE', 'OSHC Insurance', 'GTE Statement'],
    cost: 'AUD 20,000 - AUD 45,000 per year',
    universities: ['Melbourne', 'Sydney', 'ANU', 'Queensland']
  }
];

export const VISIT_COUNTRIES: CountryInfo[] = [
  {
    id: 'uae',
    name: 'UAE / Dubai',
    image: 'https://picsum.photos/800/600?random=5',
    description: 'Experience the luxury and innovation of the Middle East.',
    visaType: 'Visit',
    requirements: ['Passport Copy', 'Photo', 'Confirmed Flight (Recommended)'],
  },
  {
    id: 'schengen',
    name: 'Schengen (Europe)',
    image: 'https://picsum.photos/800/600?random=6',
    description: 'Access to 27 European countries with a single visa.',
    visaType: 'Visit',
    requirements: ['Travel Insurance', 'Hotel Booking', 'Bank Statement', 'Itinerary'],
  },
  {
    id: 'turkey',
    name: 'Turkey',
    image: 'https://picsum.photos/800/600?random=7',
    description: 'Where East meets West. Rich history and beautiful landscapes.',
    visaType: 'Visit',
    requirements: ['Valid Visa/Residence from US/UK/Schengen (for E-Visa)', 'Hotel Booking'],
  },
  {
    id: 'thailand',
    name: 'Thailand',
    image: 'https://picsum.photos/800/600?random=8',
    description: 'Tropical beaches, opulent royal palaces, and ancient ruins.',
    visaType: 'Visit',
    requirements: ['Passport', 'Photo', 'Proof of Funds', 'Return Ticket'],
  }
];

export const PACKAGES: TravelPackage[] = [
  {
    id: 'p1',
    title: 'Maldives Honeymoon Bliss',
    price: '$1,500',
    duration: '5 Days / 4 Nights',
    image: 'https://picsum.photos/800/600?random=10',
    type: 'Honeymoon',
    features: ['Overwater Villa', 'All Inclusive', 'Seaplane Transfer', 'Candlelight Dinner']
  },
  {
    id: 'p2',
    title: 'European Discovery',
    price: '$2,200',
    duration: '10 Days / 9 Nights',
    image: 'https://picsum.photos/800/600?random=11',
    type: 'Holiday',
    features: ['France, Swiss, Italy', 'Breakfast included', 'Guided Tours', 'Train Transfers']
  },
  {
    id: 'p3',
    title: 'Turkey Historical Tour',
    price: '$950',
    duration: '7 Days / 6 Nights',
    image: 'https://picsum.photos/800/600?random=12',
    type: 'Family',
    features: ['Istanbul & Cappadocia', 'Hot Air Balloon', '4-Star Hotels', 'Guide']
  },
  {
    id: 'p4',
    title: 'Dubai Adventure',
    price: '$600',
    duration: '5 Days / 4 Nights',
    image: 'https://picsum.photos/800/600?random=13',
    type: 'Adventure',
    features: ['Desert Safari', 'Burj Khalifa', 'Marina Cruise', 'Theme Parks']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Student (UK)',
    text: 'Emigrate made my dream of studying at Oxford a reality. Their guidance on the visa process was impeccable.',
    image: 'https://picsum.photos/100/100?random=20'
  },
  {
    id: '2',
    name: 'Ahmed Al-Fayed',
    role: 'Business Traveler',
    text: 'I book all my corporate travel through Emigrate. The air ticket prices are unbeatable and service is 24/7.',
    image: 'https://picsum.photos/100/100?random=21'
  },
  {
    id: '3',
    name: 'The Chen Family',
    role: 'Holiday Makers',
    text: 'Our family trip to Turkey was perfectly organized. The hotels, the transport, everything was top notch.',
    image: 'https://picsum.photos/100/100?random=22'
  }
];
