export interface Review {
  id: string;
  name: string;
  location: string;
  destination: string;
  rating: number;
  date: string;
  text: string;
  image?: string;
  verified: boolean;
}

/**
 * Customer reviews — only add REAL reviews from actual clients.
 * Do not invent names, text, or ratings.
 * Leave this array empty until genuine reviews are collected.
 *
 * To add a review:
 * {
 *   id: 'unique-id',
 *   name: 'Client Full Name',
 *   location: 'City, Country',
 *   destination: 'Where they travelled',
 *   rating: 5,           // 1–5
 *   date: 'Month Year',
 *   text: 'Their actual review text',
 *   image: '/images/gallery/their-photo.jpg',  // optional
 *   verified: true,
 * }
 */
export const reviews: Review[] = [
  // ─── Add real client reviews here ────────────────────────────────────────
];

export const reviewStats = {
  total: reviews.length,
  average: reviews.length > 0
    ? Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10
    : 0,
};
