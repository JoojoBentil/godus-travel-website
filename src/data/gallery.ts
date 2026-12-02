import type { GalleryImage } from '@/types';

export const galleryImages: GalleryImage[] = [
  {
    id: 'g1',
    src: '/images/gallery/image_polished_with_watermark.png',
    alt: 'Godus Travel And Tour — travel experience',
    caption: 'Godus Travel And Tour',
    category: 'tour',
  },
  {
    id: 'g2',
    src: '/images/gallery/image2_polished_with_watermark.png',
    alt: 'Godus Travel And Tour — destination highlight',
    caption: 'Journey Begins Here',
    category: 'destination',
  },
  {
    id: 'g3',
    src: '/images/gallery/image3_polished_with_watermark.png',
    alt: 'Godus Travel And Tour — travel moment',
    caption: 'Explore With Us',
    category: 'tour',
  },
  {
    id: 'g4',
    src: '/images/gallery/image4_polished_with_watermark.png',
    alt: 'Godus Travel And Tour — destination',
    caption: 'Dream Destinations',
    category: 'destination',
  },
  {
    id: 'g5',
    src: '/images/gallery/image5_polished_with_watermark.png',
    alt: 'Godus Travel And Tour — tour experience',
    caption: 'Unforgettable Experiences',
    category: 'tour',
  },
  {
    id: 'g6',
    src: '/images/gallery/image6_polished_with_watermark.png',
    alt: 'Godus Travel And Tour — travel highlight',
    caption: 'Travel With Confidence',
    category: 'destination',
  },
  {
    id: 'g7',
    src: '/images/gallery/image7_polished_with_watermark.png',
    alt: 'Godus Travel And Tour — travel moment',
    caption: 'Your Adventure Awaits',
    category: 'nature',
  },
  {
    id: 'g8',
    src: '/images/gallery/image8_polished_with_watermark.png',
    alt: 'Godus Travel And Tour — tour experience',
    caption: 'We Make It Happen',
    category: 'tour',
  },
  // ─── Add more images here ───────────────────────────────────────────────────
  // { id: 'g9', src: '/images/gallery/your-photo.png', alt: '...', caption: '...', category: 'tour' },
];

export interface VideoItem {
  id: string;
  src: string;
  youtubeId?: string;
  poster?: string;
  caption: string;
}

export const galleryVideos: VideoItem[] = [
  {
    id: 'v1',
    src: '/videos/video_polished_with_watermark.mp4',
    youtubeId: '4TduF_k4AM8',
    caption: 'Godus Travel And Tour',
  },
  {
    id: 'v2',
    src: '/videos/video2_polished_with_watermark.mp4',
    youtubeId: 'Zx6_mK_WQhQ',
    caption: 'Travel Experience',
  },
  {
    id: 'v3',
    src: '/videos/video3_polished_with_watermark.mp4',
    youtubeId: 'nzBc3z_8ysg',
    caption: 'Destinations',
  },
  {
    id: 'v4',
    src: '/videos/video4_polished_with_watermark.mp4',
    youtubeId: 'pGq0cgCebW8',
    caption: 'Our Services',
  },
  {
    id: 'v5',
    src: '/videos/video5_polished_with_watermark.mp4',
    youtubeId: 'tXactJZUPGw',
    caption: 'Your Journey Begins Here',
  },
  {
    id: 'v6',
    src: '/videos/video6_polished_with_watermark.mp4',
    youtubeId: '23idl4vTiWg',
    caption: 'Godus Travel Experiences',
  },
  {
    id: 'v7',
    src: '/videos/video7_polished_with_watermark.mp4',
    youtubeId: 'cjAkn4952Kc',
    caption: 'Travel With Confidence',
  },
];

export const galleryCategories = [
  { value: 'all', label: 'All Photos' },
  { value: 'destination', label: 'Destinations' },
  { value: 'beach', label: 'Beaches' },
  { value: 'nature', label: 'Nature' },
  { value: 'culture', label: 'Culture' },
  { value: 'tour', label: 'Tour Experiences' },
] as const;
