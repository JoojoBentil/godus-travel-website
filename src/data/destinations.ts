import type { Destination } from '@/types';

/**
 * Destinations data.
 * To add a destination: copy an object, give it a unique id, fill in all fields.
 * Images: use an Unsplash URL or place your own photo in /public/images/destinations/
 * and reference it as '/images/destinations/your-file.jpg'.
 *
 * Tags: 'Popular' | 'Featured' | 'Local' | 'New'
 */
export const destinations: Destination[] = [

  // ── INTERNATIONAL ────────────────────────────────────────────────────────

  {
    id: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    region: 'Middle East',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    description:
      'Experience the dazzling skyline, world-class shopping, and desert adventures of the City of Gold. Dubai blends ultra-modern luxury with rich Emirati heritage.',
    highlights: [
      'Burj Khalifa and Dubai Mall',
      'Desert Safari',
      'Palm Jumeirah',
      'Gold and Spice Souks',
      'Dubai Creek and Dhow Cruise',
    ],
    tag: 'Popular',
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    region: 'Europe',
    image: 'https://images.unsplash.com/photo-1520986606214-8b456906c813?w=800&q=80',
    description:
      'One of the world\'s most iconic cities — London offers world-class museums, royal landmarks, vibrant markets, theatre, and a multicultural energy like nowhere else.',
    highlights: [
      'Buckingham Palace',
      'Tower of London & Tower Bridge',
      'British Museum',
      'Oxford Street Shopping',
      'The London Eye',
    ],
    tag: 'Popular',
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    region: 'Europe',
    image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&q=80',
    description:
      'The City of Light captivates with the Eiffel Tower, world-renowned cuisine, haute couture fashion, art galleries, and romantic riverbank strolls along the Seine.',
    highlights: [
      'Eiffel Tower',
      'Louvre Museum',
      'Champs-Élysées',
      'Notre-Dame Cathedral',
      'Versailles Palace',
    ],
    tag: 'Popular',
  },
  {
    id: 'istanbul',
    name: 'Istanbul',
    country: 'Turkey',
    region: 'Europe / Asia',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80',
    description:
      'Where East meets West — Istanbul dazzles with its grand mosques, ancient bazaars, Bosphorus views, and world-renowned cuisine that has captivated travellers for centuries.',
    highlights: [
      'Hagia Sophia',
      'Grand Bazaar',
      'Bosphorus Cruise',
      'Topkapi Palace',
      'Blue Mosque',
    ],
    tag: 'Popular',
  },
  {
    id: 'maldives',
    name: 'Maldives',
    country: 'Maldives',
    region: 'Indian Ocean',
    image: 'https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800&q=80',
    description:
      'An archipelago of paradise islands with crystal-clear turquoise waters, overwater bungalows, and spectacular coral reefs — perfect for a dream tropical escape.',
    highlights: [
      'Overwater bungalow resorts',
      'Snorkelling and diving',
      'Whale shark watching',
      'Sunset cruises',
      'White-sand beaches',
    ],
    tag: 'Featured',
  },
  {
    id: 'saudi-arabia',
    name: 'Saudi Arabia',
    country: 'Saudi Arabia',
    region: 'Middle East',
    image: 'https://images.unsplash.com/photo-1588513646744-e94675143d6f?w=800&q=80',
    description:
      'A destination of profound spiritual significance for Muslims worldwide. Perform Umrah or Hajj, visit the Prophet\'s Mosque in Medina, and explore the Kingdom\'s ancient heritage.',
    highlights: [
      'Masjid Al-Haram, Mecca',
      'Al-Masjid an-Nabawi, Medina',
      'Umrah & Hajj packages',
      'Al-Balad Historic District',
      'Riyadh city tours',
    ],
    tag: 'Popular',
  },
  {
    id: 'malaysia',
    name: 'Kuala Lumpur',
    country: 'Malaysia',
    region: 'South-East Asia',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80',
    description:
      'Malaysia\'s cosmopolitan capital dazzles with the iconic Petronas Twin Towers, vibrant street food, lush rainforests, and a rich blend of Malay, Chinese, and Indian cultures.',
    highlights: [
      'Petronas Twin Towers',
      'Batu Caves',
      'Jalan Alor Food Street',
      'KL Bird Park',
      'Genting Highlands',
    ],
    tag: 'Popular',
  },
  {
    id: 'thailand',
    name: 'Bangkok',
    country: 'Thailand',
    region: 'South-East Asia',
    image: 'https://plus.unsplash.com/premium_photo-1661882283038-a3af3337783e?w=800&q=80',
    description:
      'Thailand\'s electric capital offers ornate temples, vibrant night markets, rooftop bars, world-class street food, and easy access to stunning islands and beaches.',
    highlights: [
      'Grand Palace & Wat Phra Kaew',
      'Chao Phraya River Cruise',
      'Chatuchak Weekend Market',
      'Floating Markets',
      'Island hopping to Phuket & Koh Samui',
    ],
    tag: 'Popular',
  },
  {
    id: 'new-york',
    name: 'New York City',
    country: 'United States',
    region: 'North America',
    image: 'https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?w=800&q=80',
    description:
      'The city that never sleeps — New York offers the Statue of Liberty, Times Square, Broadway shows, Central Park, world-class dining, and an unmistakable urban energy.',
    highlights: [
      'Statue of Liberty',
      'Times Square',
      'Central Park',
      'Brooklyn Bridge',
      'Metropolitan Museum of Art',
    ],
    tag: 'Featured',
  },
  {
    id: 'cape-town',
    name: 'Cape Town',
    country: 'South Africa',
    region: 'Southern Africa',
    image: 'https://images.unsplash.com/photo-1553383623-73def2f8b388?w=800&q=80',
    description:
      'Nestled between Table Mountain and the Atlantic Ocean, Cape Town is one of the world\'s most breathtaking cities — with safaris, vineyards, beaches, and history all within reach.',
    highlights: [
      'Table Mountain Cable Car',
      'Cape of Good Hope',
      'Robben Island',
      'Cape Winelands (Stellenbosch)',
      'V&A Waterfront',
    ],
    tag: 'Popular',
  },
  {
    id: 'canada',
    name: 'Toronto / Canada',
    country: 'Canada',
    region: 'North America',
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=800&q=80',
    description:
      'Canada welcomes visitors with Niagara Falls, the multicultural energy of Toronto and Montreal, the Rocky Mountains, and some of the world\'s most stunning natural landscapes.',
    highlights: [
      'Niagara Falls',
      'CN Tower, Toronto',
      'Banff National Park',
      'Old Quebec City',
      'Vancouver Seawall',
    ],
    tag: 'Popular',
  },
  {
    id: 'germany',
    name: 'Germany',
    country: 'Germany',
    region: 'Europe',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80',
    description:
      'From the historic Brandenburg Gate in Berlin to the fairy-tale castles of Bavaria, Germany offers a rich blend of history, culture, engineering, and natural beauty.',
    highlights: [
      'Brandenburg Gate, Berlin',
      'Neuschwanstein Castle',
      'Rhine Valley',
      'Oktoberfest, Munich',
      'Cologne Cathedral',
    ],
    tag: 'Popular',
  },

  // ── LOCAL — GHANA ────────────────────────────────────────────────────────

  {
    id: 'accra',
    name: 'Accra',
    country: 'Ghana',
    region: 'West Africa',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80',
    description:
      'Ghana\'s vibrant capital city offers a unique blend of modern African energy, colourful markets, contemporary art, nightlife, and coastal charm.',
    highlights: [
      'Kwame Nkrumah Memorial Park',
      'Labadi Beach',
      'Makola Market',
      'National Museum of Ghana',
      'Jamestown Lighthouse',
    ],
    tag: 'Local',
  },
  {
    id: 'cape-coast',
    name: 'Cape Coast',
    country: 'Ghana',
    region: 'West Africa',
    image: 'https://plus.unsplash.com/premium_photo-1661832611972-b6ee1aba3581?w=800&q=80',
    description:
      'Walk through history at Cape Coast Castle, explore the canopy walkway of Kakum National Park, and relax on some of Ghana\'s most beautiful beaches.',
    highlights: [
      'Cape Coast Castle (UNESCO)',
      'Kakum National Park canopy walk',
      'Elmina Castle',
      'Hans Cottage Botel',
      'Pristine beaches',
    ],
    tag: 'Local',
  },
  {
    id: 'kumasi',
    name: 'Kumasi',
    country: 'Ghana',
    region: 'West Africa',
    image: 'https://images.unsplash.com/photo-1785670719039-97d931c57436?w=800&q=80',
    description:
      'The cultural heart of Ghana and home of the Ashanti Kingdom. Kumasi captivates with its rich heritage, the world\'s largest open-air market, and traditional Kente weaving villages.',
    highlights: [
      'Kejetia Market',
      'Manhyia Palace Museum',
      'Kumasi Cultural Centre',
      'Bonwire Kente village',
      'Lake Bosumtwi',
    ],
    tag: 'Local',
  },
  {
    id: 'volta-region',
    name: 'Volta Region',
    country: 'Ghana',
    region: 'West Africa',
    image: 'https://images.unsplash.com/photo-1602298674761-700e96568f5f?w=800&q=80',
    description:
      'Ghana\'s Volta Region is a paradise of lush green hills, waterfalls, and the vast Volta Lake. Wli Falls — the highest waterfall in West Africa — is a must-visit.',
    highlights: [
      'Wli Waterfalls (highest in West Africa)',
      'Volta Lake boat trips',
      'Tafi Atome Monkey Sanctuary',
      'Mount Afadjato hike',
      'Ada Foah beach resort',
    ],
    tag: 'Local',
  },

  // ─── ADD MORE DESTINATIONS BELOW ─────────────────────────────────────────
  // {
  //   id: 'kenya',
  //   name: 'Nairobi / Kenya',
  //   country: 'Kenya',
  //   region: 'East Africa',
  //   image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80',
  //   description: '...',
  //   highlights: ['Maasai Mara Safari', '...'],
  //   tag: 'New',
  // },
];
