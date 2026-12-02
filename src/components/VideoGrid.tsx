'use client';

import { useState, useEffect } from 'react';
import { X, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import type { VideoItem } from '@/data/gallery';

interface VideoGridProps {
  videos: VideoItem[];
}

function getEmbedUrl(video: VideoItem): string {
  if (video.youtubeId) {
    return `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&playsinline=1`;
  }
  return '';
}

function getThumbnailUrl(video: VideoItem): string {
  if (video.youtubeId) {
    return `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
  }
  return '';
}

// Detect if a video is a YouTube Short (portrait 9:16)
function isShort(video: VideoItem): boolean {
  if (!video.youtubeId) return false;
  const shortIds = [
    'Zx6_mK_WQhQ',
    'nzBc3z_8ysg',
    'pGq0cgCebW8',
    'tXactJZUPGw',
    '23idl4vTiWg',
    'cjAkn4952Kc',
  ];
  return shortIds.includes(video.youtubeId);
}

export default function VideoGrid({ videos }: VideoGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const open = (i: number) => setLightboxIndex(i);
  const close = () => setLightboxIndex(null);

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((i) => (i === null ? 0 : (i - 1 + videos.length) % videos.length));
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((i) => (i === null ? 0 : (i + 1) % videos.length));
  };

  // Lock body scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxIndex]);

  // Keyboard nav
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i === null ? 0 : (i + 1) % videos.length));
      if (e.key === 'ArrowLeft')  setLightboxIndex((i) => (i === null ? 0 : (i - 1 + videos.length) % videos.length));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxIndex, videos.length]);

  const current = lightboxIndex !== null ? videos[lightboxIndex] : null;

  return (
    <>
      {/* Video grid — Shorts get portrait cards, regular videos get landscape */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {videos.map((video, i) => {
          const short = isShort(video);
          const thumb = getThumbnailUrl(video);

          return (
            <div
              key={video.id}
              onClick={() => open(i)}
              className={`relative rounded-2xl overflow-hidden bg-gray-900 cursor-pointer group shadow-md hover:shadow-xl transition-shadow ${
                short ? 'aspect-[9/16]' : 'aspect-video col-span-2 sm:col-span-1'
              }`}
            >
              {/* Thumbnail */}
              {thumb && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={thumb}
                  alt={video.caption}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:opacity-70 transition-opacity duration-300"
                />
              )}

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              {/* Play button */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="bg-white/25 backdrop-blur-sm border-2 border-white/50 rounded-full p-4 group-hover:bg-[#13B9D5]/80 group-hover:border-[#13B9D5] transition-all duration-300 shadow-xl">
                  <Play size={24} className="text-white fill-white ml-0.5" />
                </div>
              </div>

              {/* YouTube badge */}
              {video.youtubeId && (
                <div className="absolute top-2 right-2 bg-red-600 rounded px-1.5 py-0.5">
                  <span className="text-white text-xs font-bold">YT</span>
                </div>
              )}

              {/* Caption */}
              {video.caption && (
                <div className="absolute bottom-0 left-0 right-0 px-3 pb-3 pt-6 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white font-semibold text-xs text-center truncate">
                    {video.caption}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Lightbox — YouTube embed */}
      {current && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center"
          onClick={close}
        >
          {/* Close */}
          <button
            onClick={close}
            className="absolute top-4 right-4 bg-white/15 hover:bg-white/30 text-white rounded-full p-2.5 transition-colors z-20 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Close"
          >
            <X size={22} />
          </button>

          {/* Counter */}
          <p className="absolute top-5 left-1/2 -translate-x-1/2 text-white/60 text-xs z-20">
            {lightboxIndex + 1} / {videos.length}
          </p>

          {/* Prev */}
          {videos.length > 1 && (
            <button
              onClick={prev}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/15 hover:bg-white/30 text-white rounded-full p-3 transition-colors z-20 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Previous"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {/* Embed container — portrait for Shorts, landscape for regular */}
          <div
            className={`relative z-10 ${
              isShort(current)
                ? 'h-[80vh] w-auto max-w-[calc(80vh*9/16)]'
                : 'w-full max-w-4xl mx-14 sm:mx-20'
            }`}
            style={isShort(current) ? {} : { aspectRatio: '16/9' }}
            onClick={(e) => e.stopPropagation()}
          >
            {current.youtubeId ? (
              <iframe
                key={current.youtubeId}
                src={getEmbedUrl(current)}
                title={current.caption}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full rounded-xl shadow-2xl"
              />
            ) : (
              <video
                key={current.src}
                src={current.src}
                controls
                autoPlay
                playsInline
                className="w-full h-full rounded-xl shadow-2xl"
              />
            )}
          </div>

          {/* Caption */}
          {current.caption && (
            <p className="absolute bottom-5 left-0 right-0 text-white/80 text-sm text-center font-medium z-20 px-4">
              {current.caption}
            </p>
          )}

          {/* Next */}
          {videos.length > 1 && (
            <button
              onClick={next}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/15 hover:bg-white/30 text-white rounded-full p-3 transition-colors z-20 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Next"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>
      )}
    </>
  );
}
