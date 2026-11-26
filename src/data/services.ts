import type {
  Service,
  DocumentService,
  RealEstateService,
  CarService,
  VisaDestination,
} from '@/types';

// ─────────────────────────────────────────────────────────────────────────────
// 1. TRAVEL PACKAGES  (homepage ServiceCard, /services featured section)
// ─────────────────────────────────────────────────────────────────────────────
export const services: Service[] = [
  {
    id: 'international-tours',
    title: 'International Tour Packages',
    description:
      'Explore world-class destinations across continents with our carefully curated international tour packages. We handle flights, visas, accommodation, and more.',
    longDescription:
      'Our international tour packages are designed to give you a seamless, memorable travel experience beyond Ghana\'s borders. We arrange flights, accommodation, guided tours, visas, and travel insurance so you can focus entirely on enjoying your journey. Whether you dream of the beaches of Dubai, the history of Europe, or the wildlife of East Africa, Godus Travel And Tour brings the world to your doorstep.',
    image: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80',
    icon: 'Globe',
    features: [
      'Flight ticket booking',
      'Visa application assistance',
      'Hotel and resort accommodation',
      'Airport transfers',
      'Professional tour guides',
      'Travel insurance coordination',
      'Customisable itineraries',
    ],
  },
  {
    id: 'local-tours-ghana',
    title: 'Local Tours Within Ghana',
    description:
      'Discover the beauty, culture, and history of Ghana with our expertly guided local tour packages. From Accra to Kumasi, the coast to the savannah.',
    longDescription:
      'Ghana is a country rich in history, natural beauty, and vibrant culture. Our local tour packages take you to the most rewarding destinations across the country — from the historic castles along the Cape Coast to the lush Kakum National Park, the colourful markets of Kumasi, the serene Volta Lake, and the beaches of Ada. We provide comfortable transport, knowledgeable guides, and carefully planned itineraries.',
    image: 'https://plus.unsplash.com/premium_photo-1661832611972-b6ee1aba3581?w=800&q=80',
    icon: 'MapPin',
    features: [
      'Comfortable, air-conditioned transport',
      'Knowledgeable local tour guides',
      'Historical and cultural site visits',
      'Nature and wildlife experiences',
      'Flexible group and private tours',
      'Hotel and lodge accommodation',
      'Customisable tour packages',
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// 2. TRAVEL DOCUMENTS & REGISTRATIONS
// ─────────────────────────────────────────────────────────────────────────────
export const documentServices: DocumentService[] = [
  { name: 'Flight Tickets',           description: 'We book and issue flight tickets for all major airlines worldwide.',                    icon: 'Plane'       },
  { name: 'Passport Applications',    description: 'We assist with new passport applications and renewals — fast and stress-free.',          icon: 'BookOpen'    },
  { name: 'Ghana Card',               description: 'We help you apply for and obtain your Ghana Card (National ID).',                        icon: 'CreditCard'  },
  { name: 'Birth Certificates',       description: 'Application and registration services for birth certificates in Ghana.',                 icon: 'FileText'    },
  { name: 'Marriage Certificates',    description: 'We assist with the application and processing of marriage certificates.',                icon: 'Heart'       },
  { name: 'Police Reports',           description: 'We guide you through obtaining official police clearance and reports.',                  icon: 'Shield'      },
  { name: 'Citizenship Applications', description: 'We assist with Ghanaian citizenship applications and related documentation.',           icon: 'Star'        },
  { name: 'Attestations',             description: 'Document attestation and legalisation for use locally and internationally.',            icon: 'CheckCircle' },
  { name: 'Land Registration',        description: 'We assist with the registration and documentation of land and property ownership.',     icon: 'MapPin'      },
];

// ─────────────────────────────────────────────────────────────────────────────
// 3. REAL ESTATE SERVICES
// ─────────────────────────────────────────────────────────────────────────────
export const realEstateServices: RealEstateService[] = [
  {
    id: 'renting-houses',
    title: 'House Rentals',
    description: 'Looking for a house to rent? We help you find the right property at the right price. Contact us on WhatsApp with your requirements and budget.',
    icon: 'Home',
  },
  {
    id: 'selling-houses',
    title: 'House Sales',
    description: 'We list and sell residential properties across Ghana. Whether you are a buyer or seller, we connect you with the right people.',
    icon: 'Building',
  },
  {
    id: 'buying-lands',
    title: 'Land Acquisition',
    description: 'We help you buy land safely and legally. We assist with searches, documentation, and registration to ensure your investment is protected.',
    icon: 'Layers',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// 4. CAR SERVICES
// ─────────────────────────────────────────────────────────────────────────────
export const carServices: CarService[] = [
  {
    id: 'car-import',
    title: 'Car Importation',
    description: 'We handle the full importation process for cars from outside Ghana. You pay two fees: the Clearance Fee (Customs/Port) and our Service Fee. We manage every step.',
    icon: 'Ship',
    details: [
      'Full importation coordination',
      'Customs and port clearance',
      'Documentation and paperwork',
      'Shipping arrangement assistance',
      'Transparent service fee structure',
    ],
  },
  {
    id: 'car-sales',
    title: 'Car Sales',
    description: 'We have cars available for sale. If you are looking to buy a vehicle, contact us on WhatsApp with the type, make, or budget and we will find the right car for you.',
    icon: 'Car',
    details: [
      'Range of vehicles available',
      'New and used cars',
      'Competitive pricing',
      'Inspection and verification',
      'Purchase documentation support',
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// 5. VISA PRICING TABLE
// Add or update visa prices here when rates change.
// ─────────────────────────────────────────────────────────────────────────────
export const visaDestinations: VisaDestination[] = [
  {
    id: 'dubai',
    country: 'Dubai / UAE',
    flag: '🇦🇪',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    currency: 'USD',
    description: 'Travel to the City of Gold. We process all UAE visa types, including employment, visit, and tourism.',
    visas: [
      { type: 'Employment Visa', price: '$2,200',   fee: 'Included',  notes: 'Service charge included' },
      { type: 'Visit Visa',      price: '$3,050',   fee: '$250',      notes: 'Service charge separate' },
      { type: 'Tourism Visa',    price: 'Depends on trip planned', fee: '$250', notes: 'Contact us for a quote' },
    ],
  },
  {
    id: 'germany',
    country: 'Germany',
    flag: '🇩🇪',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80',
    currency: 'USD',
    description: 'Germany and broader European visa processing. One visa also covers travel across EU member states.',
    visas: [
      { type: 'Visit Visa',     price: '$7,000',  fee: '$1,000' },
      { type: 'Tourism Visa',   price: '$7,000',  fee: '$1,000' },
      { type: 'Employment Visa',price: '$10,000', fee: 'Contact us' },
    ],
  },
  {
    id: 'europe',
    country: 'Europe (Schengen)',
    flag: '🇪🇺',
    image: 'https://images.unsplash.com/photo-1491557345352-5929e343eb89?w=800&q=80',
    currency: 'USD',
    description: 'A single Schengen visa covers travel across all participating European countries.',
    visas: [
      { type: 'Visit Visa',      price: '$7,000',  fee: '$1,000' },
      { type: 'Tourism Visa',    price: '$7,000',  fee: '$1,000' },
      { type: 'Employment Visa', price: '$10,000', fee: 'Contact us' },
    ],
    covers: [
      'Germany', 'France', 'Italy', 'Spain', 'Netherlands',
      'Belgium', 'Poland', 'Portugal', 'Sweden', 'Norway',
      'Denmark', 'Finland', 'Austria', 'Switzerland', 'Greece',
    ],
  },
  {
    id: 'canada',
    country: 'Canada',
    flag: '🇨🇦',
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=800&q=80',
    currency: 'CAD',
    description: 'Canadian visa processing for visits and employment. We handle all documentation and submission.',
    visas: [
      { type: 'Visit Visa',      price: 'CAD 8,000',  fee: 'CAD 1,000' },
      { type: 'Employment Visa', price: 'CAD 12,000', fee: 'Contact us' },
    ],
  },
  {
    id: 'usa',
    country: 'United States',
    flag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&q=80',
    currency: 'USD',
    description: 'USA visa processing including visit, tourism, and employment visas with updated pricing.',
    visas: [
      { type: 'Visit Visa',      price: '$5,000', fee: 'Ticket Included', notes: 'Maintained' },
      { type: 'Tourism Visa',    price: '$185',   fee: '\u2014',           notes: 'Updated' },
      { type: 'Employment Visa', price: '$205',   fee: '\u2014',           notes: 'Updated' },
    ],
  },
  {
    id: 'australia',
    country: 'Australia',
    flag: '🇦🇺',
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800&q=80',
    currency: 'AUD',
    description: 'Australian visa options including visit, tourism, and skilled employment pathways.',
    visas: [
      { type: 'Visit Visa',                          price: 'AUD 250',   fee: 'Contact us' },
      { type: 'Tourism Visa',                        price: 'AUD 250',   fee: 'Contact us' },
      { type: 'Employment Visa (Skills in Demand)',   price: 'AUD 4,015', fee: 'Contact us' },
      { type: 'Employment Visa (Skilled Independent)',price: 'AUD 6,135', fee: 'Contact us' },
    ],
  },
];
