export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  title: string;
  icon: string;
  items: FaqItem[];
}

/**
 * FAQ data â€” add, remove or edit questions here as needed.
 * Keep answers honest and direct. Avoid promising specific outcomes.
 */
export const faqCategories: FaqCategory[] = [
  {
    id: 'booking',
    title: 'Booking & Payment',
    icon: 'MessageCircle',
    items: [
      {
        question: 'How do I book a trip with Godus Travel And Tour?',
        answer:
          'The easiest way is to message us directly on WhatsApp at +233 59 325 3001. Tell us your destination, preferred travel dates, and number of travellers. We will prepare options and guide you through the rest.',
      },
      {
        question: 'Do I need to pay a deposit to confirm my booking?',
        answer:
          'Yes, a deposit is typically required to secure your booking. The exact amount depends on the service â€” contact us on WhatsApp for details specific to your trip.',
      },
      {
        question: 'What payment methods do you accept?',
        answer:
          'We accept mobile money (MTN, Vodafone, AirtelTigo), bank transfers, and cash payments at our office in Kenyasi Bosore. Contact us on WhatsApp to confirm the best option for your transaction.',
      },
      {
        question: 'Can I book for a group?',
        answer:
          'Absolutely. We handle group travel of all sizes â€” family trips, corporate travel, school excursions, and large group tours. Message us on WhatsApp with your group size and we will prepare a tailored package.',
      },
      {
        question: 'How far in advance should I book?',
        answer:
          'We recommend booking at least 4â€“6 weeks before your travel date for international trips, especially if a visa is required. For popular destinations during peak seasons, booking 2â€“3 months ahead is advisable. We can sometimes accommodate last-minute bookings, so it is always worth asking.',
      },
    ],
  },
  {
    id: 'visa',
    title: 'Visa & Travel Documents',
    icon: 'FileText',
    items: [
      {
        question: 'Can you help me get a visa?',
        answer:
          'Yes. We assist with visa applications for Dubai, Germany, Europe (Schengen), Canada, USA, Australia, and more. See our Services page for current pricing. Contact us on WhatsApp to start your application.',
      },
      {
        question: 'How long does visa processing take?',
        answer:
          'Processing times vary by country and visa type. For example, Schengen visas can take 2â€“4 weeks, while some UAE visas are processed within days. We will give you a realistic timeline when you contact us.',
      },
      {
        question: 'Is visa approval guaranteed?',
        answer:
          'No. Visa approval is at the sole discretion of the embassy or consulate. We prepare your application to the highest standard to maximise your chances, but we cannot guarantee approval. Our service fee covers the preparation and submission â€” it is not refunded if the visa is declined.',
      },
      {
        question: 'What documents do I need for a visa application?',
        answer:
          'Requirements vary by destination. Generally you will need a valid Ghanaian passport, completed application form, passport photos, proof of funds, travel itinerary, and accommodation details. We will give you a full checklist once you contact us for your specific destination.',
      },
      {
        question: 'Can you help me get a passport or Ghana Card?',
        answer:
          'Yes. We assist with new passport applications, passport renewals, Ghana Card applications, birth certificates, and other official documents. Contact us on WhatsApp to get started.',
      },
    ],
  },
  {
    id: 'travel',
    title: 'Travel Packages & Trips',
    icon: 'Globe',
    items: [
      {
        question: 'What is included in your international tour packages?',
        answer:
          'Our packages typically include flight ticket booking, visa assistance, hotel accommodation, airport transfers, and guided tours. The exact inclusions depend on the destination and package selected. Contact us for a full breakdown.',
      },
      {
        question: 'Can you customise a trip to my specific requirements?',
        answer:
          'Yes â€” every trip we plan is personalised. Tell us your destination, budget, travel style, and any special requirements, and we will build an itinerary around you.',
      },
      {
        question: 'Do you offer honeymoon or couples packages?',
        answer:
          'Yes. We can arrange romantic getaways to destinations like the Maldives, Dubai, Bali, and more â€” including special touches like hotel upgrades and romantic dinners. Message us on WhatsApp to discuss.',
      },
      {
        question: 'Do your packages include travel insurance?',
        answer:
          'Travel insurance is not automatically included but we strongly recommend it and can coordinate coverage for you. Ask us when booking.',
      },
      {
        question: 'What are your most popular destinations?',
        answer:
          'Currently our most enquired destinations are Dubai, the UK, Germany, Canada, the USA, Malaysia, Thailand, South Africa, and local Ghana tours. See our Destinations page for the full list.',
      },
    ],
  },
  {
    id: 'realestate-cars',
    title: 'Real Estate & Car Services',
    icon: 'Home',
    items: [
      {
        question: 'How do I rent or buy a house through Godus?',
        answer:
          'Simply contact us on WhatsApp with your requirements â€” location, budget, number of bedrooms, and any preferences. We will find suitable options and guide you through the process.',
      },
      {
        question: 'How does car importation work?',
        answer:
          'You pay two fees: the Clearance Fee (set by Customs/the Port based on the vehicle value) and our Service Fee for managing the entire importation on your behalf. We handle shipping coordination, documentation, and port clearance. Contact us for a full breakdown.',
      },
      {
        question: 'Do you have cars available for sale right now?',
        answer:
          'Yes, we have cars available. Contact us on WhatsApp and tell us your budget and vehicle preference â€” make, model, fuel type, or any other requirements â€” and we will show you what is available.',
      },
      {
        question: 'Can you help with land registration?',
        answer:
          'Yes. We assist with land searches, documentation, and the official registration process to ensure your land purchase is legally protected. Contact us on WhatsApp to get started.',
      },
    ],
  },
  {
    id: 'general',
    title: 'General Questions',
    icon: 'HelpCircle',
    items: [
      {
        question: 'Where is Godus Travel And Tour located?',
        answer:
          'We are based in Kenyasi Bosore, Ashanti Region, Ghana. GPS address: 287-7460. You can also reach us remotely via WhatsApp â€” most of our clients book entirely through WhatsApp without needing to visit the office.',
      },
      {
        question: 'What are your business hours?',
        answer:
          'Monday to Friday: 8:00 AM â€“ 6:00 PM. Saturday: 9:00 AM â€“ 4:00 PM. Sunday: WhatsApp only. We aim to respond to all WhatsApp messages as quickly as possible, even outside business hours.',
      },
      {
        question: 'What if I have a problem during my trip?',
        answer:
          'You can reach us on WhatsApp at any time. We will do our best to assist you remotely or coordinate with local contacts at your destination to resolve any issues.',
      },
      {
        question: 'Do you serve clients outside Kenyasi Bosore?',
        answer:
          'Yes. We serve clients from all over Ghana and even Ghanaians living abroad who want to book trips from outside the country. Everything can be handled remotely via WhatsApp.',
      },
    ],
  },
];

