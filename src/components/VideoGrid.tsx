'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { VideoItem } from '@/data/gallery';

interface VideoGridProps {
  videos: VideoItem[];
}

export default function VideoGrid({ videos }: VideoGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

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

  // Keyboard navigation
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
      {/* ── Video grid ──────────────────────────────────────────────────────
          Single column on phones, 2 on tablet, 3 on desktop.
          Each card uses a 9/16 (portrait) aspect ratio to match phone-recorded videos.
      ─────────────────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {videos.map((video, i) => (
          <div
            key={video.id}
            className="relative rounded-2xl overflow-hidden bg-gray-900 cursor-pointer group shadow-lg hover:shadow-2xl transition-shadow"
            style={{ aspectRatio: '9/16' }}
            onClick={() => open(i)}
          >
            {/* Video thumbnail frame */}
            <video
              src={`${video.src}#t=0.5`}
              className="absolute inset-0 w-full h-full object-cover object-top opacity-90 group-hover:opacity-70 transition-opacity duration-300"
              muted
              playsInline
              preload="metadata"
            />

            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            {/* Play button — centred */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div className="bg-white/25 backdrop-blur-sm border-2 border-white/50 rounded-full p-5 group-hover:bg-[#13B9D5]/80 group-hover:border-[#13B9D5] transition-all duration-300 shadow-xl">
                <Play size={28} className="text-white fill-white ml-1" />
              </div>
            </div>

            {/* Caption pinned to bottom */}
            {video.caption && (
              <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 pt-8 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-semibold text-sm text-center drop-shadow">
                  {video.caption}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ── Lightbox ────────────────────────────────────────────────────────
          Full-screen on mobile, constrained on desktop.
          Portrait videos fill the screen height; landscape videos fill the width.
      ─────────────────────────────────────────────────────────────────────── */}
      {current && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center"
          onClick={close}
        >
          {/* Close button */}
          <button
            onClick={close}
            className="absolute top-4 right-4 bg-white/15 hover:bg-white/30 text-white rounded-full p-2.5 transition-colors z-20 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Close video"
          >
            <X size={22} />
          </button>

          {/* Counter */}
          <p className="absolute top-4 left-1/2 -translate-x-1/2 text-white/60 text-xs z-20">
            {lightboxIndex + 1} / {videos.length}
          </p>

          {/* Prev button */}
          {videos.length > 1 && (
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/15 hover:bg-white/30 text-white rounded-full p-3 transition-colors z-20 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Previous video"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {/* Video player — full height on mobile, constrained on desktop */}
          <div
            className="relative z-10 w-full h-full flex items-center justify-center px-12 sm:px-16 py-14"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              key={current.src}
              ref={videoRef}
              src={current.src}
              controls
              autoPlay
              playsInline
              className="max-h-full max-w-full rounded-xl shadow-2xl"
              style={{ maxHeight: 'calc(100vh - 7rem)' }}
            />
          </div>

          {/* Caption */}
          {current.caption && (
            <p className="absolute bottom-5 left-0 right-0 text-white/80 text-sm text-center font-medium z-20 px-4">
              {current.caption}
            </p>
          )}

          {/* Next button */}
          {videos.length > 1 && (
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/15 hover:bg-white/30 text-white rounded-full p-3 transition-colors z-20 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Next video"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>
      )}
    </>
  );
}
