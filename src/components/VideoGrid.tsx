'use client';

import { useState, useRef } from 'react';
import { Play, X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { VideoItem } from '@/data/gallery';

interface VideoGridProps {
  videos: VideoItem[];
}

export default function VideoGrid({ videos }: VideoGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const open = (i: number) => setLightboxIndex(i);
  const close = () => { setLightboxIndex(null); };
  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((i) => (i === null ? 0 : (i - 1 + videos.length) % videos.length));
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((i) => (i === null ? 0 : (i + 1) % videos.length));
  };

  const current = lightboxIndex !== null ? videos[lightboxIndex] : null;

  return (
    <>
      {/* Video grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.map((video, i) => (
          <div
            key={video.id}
            className="relative rounded-2xl overflow-hidden bg-gray-900 cursor-pointer group aspect-video shadow-md hover:shadow-xl transition-shadow"
            onClick={() => open(i)}
          >
            {/* Native video element as thumbnail — muted, no controls */}
            <video
              src={video.src}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
              muted
              playsInline
              preload="metadata"
            />

            {/* Play button overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full p-4 group-hover:bg-[#13B9D5]/80 group-hover:border-[#13B9D5] transition-all duration-300">
                <Play size={24} className="text-white fill-white ml-0.5" />
              </div>
              {video.caption && (
                <p className="text-white font-semibold text-sm drop-shadow-lg px-4 text-center">
                  {video.caption}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Video lightbox */}
      {current && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={close}
        >
          {/* Close */}
          <button
            onClick={close}
            className="absolute top-4 right-4 bg-white/10 hover:bg-white/25 text-white rounded-full p-2.5 transition-colors z-10 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          {/* Prev */}
          {videos.length > 1 && (
            <button
              onClick={prev}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 text-white rounded-full p-2.5 transition-colors z-10 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Previous video"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {/* Video player */}
          <div
            className="relative w-full max-w-4xl max-h-[80vh] mx-10 sm:mx-16"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              key={current.src}
              ref={videoRef}
              src={current.src}
              controls
              autoPlay
              className="w-full rounded-xl shadow-2xl"
              style={{ maxHeight: '80vh' }}
            />
            {current.caption && (
              <p className="text-white/80 text-sm text-center mt-3 font-medium">
                {current.caption}
              </p>
            )}
            <p className="text-white/40 text-xs text-center mt-1">
              {lightboxIndex + 1} / {videos.length}
            </p>
          </div>

          {/* Next */}
          {videos.length > 1 && (
            <button
              onClick={next}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 text-white rounded-full p-2.5 transition-colors z-10 min-w-[44px] min-h-[44px] flex items-center justify-center"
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
