'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

interface PromoVideoProps {
  src: string;
  title?: string;
}

export default function PromoVideo({ src, title = 'Godus Travel And Tour' }: PromoVideoProps) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    setPlaying(true);
    // Small delay so the video element is visible before calling play()
    setTimeout(() => {
      videoRef.current?.play();
    }, 50);
  };

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10"
      style={{ aspectRatio: '16/9' }}
    >
      {/* ── Branded poster cover ── */}
      {!playing && (
        <button
          onClick={handlePlay}
          aria-label="Play promotional video"
          className="absolute inset-0 w-full h-full flex flex-col items-center justify-center group cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #050d1f 0%, #0d1f3c 50%, #0a1628 100%)',
          }}
        >
          {/* Subtle radial glow */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: 'radial-gradient(ellipse at center, #13B9D5 0%, transparent 70%)',
            }}
          />

          {/* Logo — centered, transparent, no white box */}
          <div className="relative z-10 flex flex-col items-center gap-4 sm:gap-6">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 drop-shadow-2xl">
              <Image
                src="/images/gallery/trans Logo.png"
                alt="Godus Travel And Tour"
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Company name */}
            <div className="text-center">
              <p className="text-white font-extrabold text-lg sm:text-xl md:text-2xl tracking-wide drop-shadow">
                Godus Travel And Tour
              </p>
              <p className="text-[#13B9D5] text-xs sm:text-sm font-medium mt-1">
                Your Journey Begins Here
              </p>
            </div>

            {/* Play button */}
            <div className="mt-2 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#13B9D5] group-hover:bg-[#F5D51B] group-hover:scale-110 transition-all duration-300 shadow-xl shadow-[#13B9D5]/40">
              <Play size={24} className="text-white fill-white ml-1" />
            </div>

            <p className="text-white/50 text-xs sm:text-sm">Click to play</p>
          </div>
        </button>
      )}

      {/* ── Actual video ── */}
      <video
        ref={videoRef}
        src={src}
        controls
        playsInline
        preload="metadata"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
          playing ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        Your browser does not support video playback.
      </video>
    </div>
  );
}
