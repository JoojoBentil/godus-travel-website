import type { GalleryImage } from '@/types';

/**
 * Gallery images data — replace placeholder Unsplash URLs with real
 * company photographs once available.
 * For production, copy your images to /public/images/gallery/
 * and reference them as '/images/gallery/your-image.jpg'
 *
 * Unsplash URLs below are used as high-quality placeholders only.
 */
export const galleryImages: GalleryImage[] = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
    alt: 'Travellers enjoying a scenic mountain landscape',
    caption: 'Alpine Adventure',
    category: 'nature',
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=800&q=80',
    alt: 'Crystal clear tropical water and white sand beach',
    caption: 'Tropical Paradise',
    category: 'beach',
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    alt: 'Dubai skyline with Burj Khalifa at sunset',
    caption: 'Dubai City of Gold',
    category: 'destination',
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    alt: 'Group tour experience at a cultural landmark',
    caption: 'Cultural Discovery',
    category: 'culture',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1565073182887-6bcefbe225b1?w=800&q=80',
    alt: 'Maldives overwater bungalow resort',
    caption: 'Maldives Luxury',
    category: 'beach',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80',
    alt: 'The iconic Taj Mahal at sunrise',
    caption: 'India Tour',
    category: 'destination',
  },
  {
    id: '7',
    src: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80',
    alt: 'Safari experience with African wildlife',
    caption: 'African Safari',
    category: 'nature',
  },
  {
    id: '8',
    src: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&q=80',
    alt: 'Istanbul Grand Bazaar market',
    caption: 'Istanbul Bazaar',
    category: 'culture',
  },
  {
    id: '9',
    src: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80',
    alt: 'Group of tourists on a guided tour',
    caption: 'Group Tour Experience',
    category: 'tour',
  },
  {
    id: '10',
    src: 'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?w=800&q=80',
    alt: 'Cape Coast Castle in Ghana',
    caption: 'Cape Coast, Ghana',
    category: 'destination',
  },
  {
    id: '11',
    src: 'https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?w=800&q=80',
    alt: 'Tropical island beach at golden hour',
    caption: 'Island Escape',
    category: 'beach',
  },
  {
    id: '12',
    src: 'https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=800&q=80',
    alt: 'Traveller with suitcase at airport',
    caption: 'Begin Your Journey',
    category: 'tour',
  },
  // ─── ADD MORE GALLERY IMAGES BELOW ───────────────────────────────────────
  // { id: '13', src: '/images/gallery/your-photo.jpg', alt: '...', caption: '...', category: 'tour' },
];

export const galleryCategories = [
  { value: 'all', label: 'All Photos' },
  { value: 'destination', label: 'Destinations' },
  { value: 'beach', label: 'Beaches' },
  { value: 'nature', label: 'Nature' },
  { value: 'culture', label: 'Culture' },
  { value: 'tour', label: 'Tour Experiences' },
] as const;
