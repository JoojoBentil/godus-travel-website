export interface TravelPackage {
  id: string;
  name: string;
  destination: string;
  country: string;
  image: string;
  duration: string;
  price: string | null;        // null = "Request a Quote"
  currency: string;
  tag?: 'Popular' | 'Featured' | 'New' | 'Special Offer';
  included: string[];
  excluded: string[];
  description: string;
  highlights: string[];
}

/**
 * Travel packages data.
 * Set price to null when the price is not confirmed — the UI will show "Request a Quote".
 * Add real prices here when confirmed by the company.
 */
export const travelPackages: TravelPackage[] = [
  {
    id: 'dubai-visit',
    name: 'Dubai Visit Visa Package',
    destination: 'Dubai',
    country: 'United Arab Emirates',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    duration: 'Flexible',
    price: '3050',
    currency: 'USD',
    tag: 'Popular',
    description: 'Explore the City of Gold with our complete Dubai visit package including visa processing, flight assistance, and accommodation options.',
    highlights: ['Burj Khalifa', 'Desert Safari', 'Dubai Mall', 'Palm Jumeirah', 'Gold Souk'],
    included: ['Visit Visa processing', 'Flight booking assistance', 'Hotel recommendations', 'Airport transfer assistance', 'Travel guidance'],
    excluded: ['Personal shopping', 'Optional excursions', 'Travel insurance (can be arranged)'],
  },
  {
    id: 'dubai-employment',
    name: 'Dubai Employment Visa Package',
    destination: 'Dubai',
    country: 'United Arab Emirates',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    duration: 'Processing: 2–4 weeks',
    price: '2200',
    currency: 'USD',
    tag: 'Popular',
    description: 'Complete employment visa processing for Dubai. Service charge included in the price.',
    highlights: ['Full visa processing', 'Document preparation', 'Application submission', 'Status tracking'],
    included: ['Employment visa processing', 'Document checklist guidance', 'Application submission', 'Service charge included'],
    excluded: ['Government fees (variable)', 'Medical examination fees', 'Translation costs if applicable'],
  },
  {
    id: 'uk-visit',
    name: 'United Kingdom Visit Package',
    destination: 'London',
    country: 'United Kingdom',
    image: 'https://images.unsplash.com/photo-1520986606214-8b456906c813?w=800&q=80',
    duration: 'Flexible',
    price: null,
    currency: 'USD',
    tag: 'Popular',
    description: 'Experience London and the United Kingdom with our comprehensive visa and travel assistance package.',
    highlights: ['Buckingham Palace', 'Tower of London', 'Big Ben', 'Oxford Street', 'British Museum'],
    included: ['Visa application assistance', 'Document checklist', 'Flight booking guidance', 'Travel preparation advice'],
    excluded: ['Visa application fee (paid to embassy)', 'Flight costs', 'Accommodation', 'Travel insurance'],
  },
  {
    id: 'europe-schengen',
    name: 'Europe Schengen Package',
    destination: 'Europe',
    country: 'Multiple Countries',
    image: 'https://images.unsplash.com/photo-1491557345352-5929e343eb89?w=800&q=80',
    duration: 'Flexible',
    price: '7000',
    currency: 'USD',
    tag: 'Featured',
    description: 'One Schengen visa covers 26 European countries. Explore Germany, France, Italy, Spain, Netherlands and more.',
    highlights: ['Eiffel Tower, Paris', 'Colosseum, Rome', 'Amsterdam Canals', 'Berlin Wall', 'Barcelona'],
    included: ['Schengen visa processing', 'Processing fee: $1,000', 'Document preparation guidance', 'Application submission'],
    excluded: ['Embassy application fee', 'Flights', 'Hotel accommodation', 'Travel insurance'],
  },
  {
    id: 'canada-visit',
    name: 'Canada Visit Package',
    destination: 'Toronto / Canada',
    country: 'Canada',
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=800&q=80',
    duration: 'Processing: 4–8 weeks',
    price: '8000',
    currency: 'CAD',
    tag: 'Popular',
    description: 'Visit Canada with our complete visa processing package. Processing fee: CAD 1,000.',
    highlights: ['Niagara Falls', 'CN Tower Toronto', 'Banff National Park', 'Old Quebec City', 'Vancouver'],
    included: ['Visit visa processing', 'CAD 1,000 processing fee included', 'Document checklist', 'Application guidance'],
    excluded: ['Embassy fees', 'Return flights', 'Accommodation', 'Travel insurance'],
  },
  {
    id: 'usa-visit',
    name: 'USA Visit Package',
    destination: 'New York / United States',
    country: 'United States',
    image: 'https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?w=800&q=80',
    duration: 'Flexible',
    price: '5000',
    currency: 'USD',
    tag: 'Featured',
    description: 'Complete USA visit visa package with flight ticket included. Experience New York, Los Angeles, and more.',
    highlights: ['Statue of Liberty', 'Times Square', 'Central Park', 'Golden Gate Bridge', 'Grand Canyon'],
    included: ['Visit visa processing', 'Flight ticket included', 'Document preparation', 'Application guidance'],
    excluded: ['Personal expenses', 'Hotel accommodation', 'Travel insurance', 'Internal US transport'],
  },
  {
    id: 'australia-visit',
    name: 'Australia Visit Package',
    destination: 'Australia',
    country: 'Australia',
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800&q=80',
    duration: 'Processing: 4–8 weeks',
    price: '250',
    currency: 'AUD',
    tag: 'New',
    description: 'Visit the Land Down Under with our Australia visa processing package.',
    highlights: ['Sydney Opera House', 'Great Barrier Reef', 'Uluru', 'Melbourne CBD', 'Bondi Beach'],
    included: ['Visit visa processing', 'Document checklist', 'Application guidance', 'Status updates'],
    excluded: ['Embassy fees', 'Return flights', 'Accommodation', 'Travel insurance'],
  },
  {
    id: 'local-ghana-tour',
    name: 'Ghana Heritage Tour',
    destination: 'Ghana',
    country: 'Ghana',
    image: '/images/gallery/image_polished_with_watermark.png',
    duration: '3–7 days',
    price: null,
    currency: 'GHS',
    tag: 'Popular',
    description: 'Discover the best of Ghana — from Cape Coast Castle to Kakum National Park, Kumasi, and the Volta Region.',
    highlights: ['Cape Coast Castle', 'Kakum Canopy Walk', 'Manhyia Palace', 'Kejetia Market', 'Wli Falls'],
    included: ['Comfortable transport', 'Knowledgeable guide', 'Site entrance fees', 'Hotel recommendations'],
    excluded: ['Personal meals', 'Souvenirs', 'Optional activities'],
  },
];

export interface SpecialOffer {
  id: string;
  title: string;
  description: string;
  badge: string;
  color: string;
}

export const specialOffers: SpecialOffer[] = [
  {
    id: 'group-discount',
    title: 'Group Travel Discount',
    description: 'Travelling with 5 or more people? Contact us on WhatsApp for a special group rate on any package.',
    badge: 'Groups',
    color: 'bg-[#13B9D5]',
  },
  {
    id: 'custom-package',
    title: 'Build Your Own Package',
    description: 'Don\'t see exactly what you need? We build fully custom travel packages around your budget and schedule.',
    badge: 'Custom',
    color: 'bg-[#64218F]',
  },
  {
    id: 'umrah-package',
    title: 'Umrah & Hajj Packages',
    description: 'Special spiritual journey packages to Mecca and Medina. Contact us for current pricing and availability.',
    badge: 'Religious',
    color: 'bg-[#F5D51B] text-gray-900',
  },
];
