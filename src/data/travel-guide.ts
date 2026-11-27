export interface TravelTip {
  icon: string;
  title: string;
  tips: string[];
}

export interface CountryGuide {
  id: string;
  country: string;
  flag: string;
  currency: string;
  language: string;
  timezone: string;
  visaRequired: boolean;
  visaNote: string;
  bestTime: string;
  tips: string[];
}

export interface DocumentChecklist {
  category: string;
  icon: string;
  items: string[];
}

export const travelTips: TravelTip[] = [
  {
    icon: 'Plane',
    title: 'Before You Fly',
    tips: [
      'Check your passport has at least 6 months validity beyond your travel date',
      'Confirm your visa is valid and matches your travel dates',
      'Make photocopies of all important documents and store them separately',
      'Inform your bank of your travel dates to avoid card blocks',
      'Download offline maps for your destination',
      'Check baggage allowances for your airline in advance',
    ],
  },
  {
    icon: 'FileText',
    title: 'Essential Documents',
    tips: [
      'Valid passport with at least 6 months remaining',
      'Approved visa (if required for your destination)',
      'Return flight ticket confirmation',
      'Hotel booking confirmation',
      'Travel insurance certificate',
      'Proof of sufficient funds (bank statement)',
      'Yellow fever vaccination card (required for many countries)',
    ],
  },
  {
    icon: 'Shield',
    title: 'Travel Safety',
    tips: [
      'Register with your country\'s embassy at your destination',
      'Keep emergency contacts saved offline on your phone',
      'Use a money belt or hidden pouch for valuables',
      'Avoid displaying expensive jewellery or electronics in public',
      'Research local emergency numbers before you arrive',
      'Keep a small amount of local cash for emergencies',
    ],
  },
  {
    icon: 'Heart',
    title: 'Health & Wellness',
    tips: [
      'Visit a travel clinic at least 4–6 weeks before departure',
      'Carry a basic first aid kit and any prescription medications',
      'Get travel insurance that covers medical emergencies',
      'Stay hydrated, especially on long flights',
      'Know your blood type and any allergies in writing',
      'Carry proof of vaccinations — yellow fever card is essential from Ghana',
    ],
  },
  {
    icon: 'CreditCard',
    title: 'Money & Finance',
    tips: [
      'Notify your bank before travelling internationally',
      'Carry a mix of cash and cards',
      'Exchange currency at banks or official bureaux de change',
      'Keep small denominations for tips and local transport',
      'Avoid exchanging money with street vendors',
      'Know the approximate exchange rate before you travel',
    ],
  },
  {
    icon: 'Globe',
    title: 'At the Airport',
    tips: [
      'Arrive at least 3 hours before international flights',
      'Check in online 24 hours before departure when available',
      'Keep your boarding pass and passport accessible at all times',
      'Remove electronics and liquids before security screening',
      'Stay hydrated — airport air is very dry',
      'Confirm your connecting flight gate as soon as you land',
    ],
  },
];

export const documentChecklists: DocumentChecklist[] = [
  {
    category: 'All International Travel',
    icon: 'Globe',
    items: [
      'Valid passport (6+ months validity)',
      'Visa (if required)',
      'Return or onward flight ticket',
      'Hotel / accommodation confirmation',
      'Travel insurance certificate',
      'Bank statement (3–6 months)',
      'Yellow fever vaccination card',
      'Passport-sized photographs (spare)',
    ],
  },
  {
    category: 'Visa Application Documents',
    icon: 'FileText',
    items: [
      'Completed visa application form',
      'Valid passport + copies of data page',
      'Passport-sized photographs (white background)',
      'Bank statement (3–6 months, stamped)',
      'Employment / business letter',
      'Proof of accommodation',
      'Return flight booking (or itinerary)',
      'Travel insurance',
      'Proof of ties to Ghana (property, family, employment)',
    ],
  },
  {
    category: 'Business Travel',
    icon: 'Briefcase',
    items: [
      'Business invitation letter from host company',
      'Company registration documents',
      'Letter from your employer',
      'Business bank statements',
      'Proof of business relationship',
      'All standard visa documents above',
    ],
  },
];

export const countryGuides: CountryGuide[] = [
  {
    id: 'uae',
    country: 'United Arab Emirates (Dubai)',
    flag: '🇦🇪',
    currency: 'UAE Dirham (AED)',
    language: 'Arabic (English widely spoken)',
    timezone: 'GST (GMT+4)',
    visaRequired: true,
    visaNote: 'Ghanaian passport holders require a visa. Godus Travel And Tour processes UAE visit, tourism and employment visas.',
    bestTime: 'November to March (cooler weather)',
    tips: [
      'Dress modestly in public places and malls',
      'Alcohol is available but strictly regulated',
      'Ramadan affects business hours significantly',
      'Dubai Metro is affordable and very efficient',
      'Bargaining is accepted in traditional souks',
    ],
  },
  {
    id: 'uk',
    country: 'United Kingdom',
    flag: '🇬🇧',
    currency: 'British Pound (GBP)',
    language: 'English',
    timezone: 'GMT / BST (GMT+1 in summer)',
    visaRequired: true,
    visaNote: 'Ghanaian passport holders require a UK Standard Visitor Visa. Applications are submitted to the UK Visas and Immigration authority.',
    bestTime: 'June to September',
    tips: [
      'The weather is unpredictable — always carry a light jacket',
      'Oyster card is the cheapest way to use London transport',
      'Tipping 10–15% is customary in restaurants',
      'Many museums in London are free to enter',
      'Plug adaptors needed — UK uses Type G plugs',
    ],
  },
  {
    id: 'usa',
    country: 'United States of America',
    flag: '🇺🇸',
    currency: 'US Dollar (USD)',
    language: 'English',
    timezone: 'Multiple (EST, CST, PST etc.)',
    visaRequired: true,
    visaNote: 'Ghanaian passport holders require a B1/B2 visitor visa or other appropriate US visa category. Apply at the US Embassy in Accra.',
    bestTime: 'September to November / March to May',
    tips: [
      'Tipping 15–20% is expected in restaurants and taxis',
      'Healthcare is expensive — travel insurance is essential',
      'Uber and Lyft are widely available in cities',
      'Sales tax is added at the till, not shown on price tags',
      'Confirm voltage compatibility for electronics (110V)',
    ],
  },
  {
    id: 'canada',
    country: 'Canada',
    flag: '🇨🇦',
    currency: 'Canadian Dollar (CAD)',
    language: 'English and French',
    timezone: 'Multiple (EST, CST, MST, PST)',
    visaRequired: true,
    visaNote: 'Ghanaian passport holders require a Temporary Resident Visa (TRV) to visit Canada. Processing times can be 4–8 weeks.',
    bestTime: 'June to August for warm weather; December to February for winter activities',
    tips: [
      'Winters are extremely cold — pack accordingly',
      'Canada has two official languages: English and French',
      'Public transport is excellent in major cities',
      'Tipping 15–20% is customary',
      'Health insurance is mandatory for visitors',
    ],
  },
  {
    id: 'australia',
    country: 'Australia',
    flag: '🇦🇺',
    currency: 'Australian Dollar (AUD)',
    language: 'English',
    timezone: 'AEST (GMT+10)',
    visaRequired: true,
    visaNote: 'Ghanaian passport holders require an Australian visa. Visitor visa fee: AUD 250. Skills in Demand visa: AUD 4,015.',
    bestTime: 'September to November (spring) or March to May (autumn)',
    tips: [
      'UV radiation is extremely high — always wear sunscreen',
      'Wildlife can be dangerous — follow local safety advice',
      'Distances between cities are vast — consider flying',
      'Tipping is not mandatory but appreciated',
      'EFTPOS (card payment) is used almost everywhere',
    ],
  },
  {
    id: 'turkey',
    country: 'Turkey',
    flag: '🇹🇷',
    currency: 'Turkish Lira (TRY)',
    language: 'Turkish',
    timezone: 'TRT (GMT+3)',
    visaRequired: true,
    visaNote: 'Ghanaian passport holders require a Turkish e-Visa or sticker visa. Check current requirements before applying.',
    bestTime: 'April to June and September to November',
    tips: [
      'Haggling is common in bazaars',
      'Carry cash — not all places accept cards',
      'Tea (cay) is the national drink and offered everywhere',
      'Dress modestly when visiting mosques',
      'Istanbul spans two continents — Europe and Asia',
    ],
  },
];

export const disclaimer = 'The travel information above is provided as general guidance only. Visa requirements, fees, and travel regulations change frequently. Always verify current requirements with the relevant embassy or consulate before making travel plans. Godus Travel And Tour does not guarantee visa approval.';
