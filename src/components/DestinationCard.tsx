import Image from 'next/image';
import { MapPin, ArrowRight } from 'lucide-react';
import type { Destination } from '@/types';
import WhatsAppButton from './WhatsAppButton';
import { getDestinationWhatsAppUrl } from '@/lib/whatsapp';

interface DestinationCardProps {
  destination: Destination;
  variant?: 'standard' | 'compact';
}

const tagColors: Record<string, string> = {
  Popular: 'bg-[#F5D51B] text-gray-900',
  Featured: 'bg-[#13B9D5] text-white',
  Local: 'bg-[#64218F] text-white',
};

export default function DestinationCard({
  destination,
  variant = 'standard',
}: DestinationCardProps) {
  const whatsappMessage = getDestinationWhatsAppUrl(destination.name);

  if (variant === 'compact') {
    return (
      <div className="relative rounded-2xl overflow-hidden shadow-md card-hover img-zoom cursor-pointer group h-48">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-bold text-base">{destination.name}</h3>
          <p className="text-gray-300 text-xs flex items-center gap-1 mt-1">
            <MapPin size={11} />
            {destination.country}
          </p>
        </div>
        {destination.tag && (
          <div className="absolute top-3 right-3">
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                tagColors[destination.tag] || 'bg-gray-800 text-white'
              }`}
            >
              {destination.tag}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden card-hover border border-gray-100">
      <div className="relative h-52 img-zoom">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        {destination.tag && (
          <div className="absolute top-4 right-4">
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                tagColors[destination.tag] || 'bg-gray-800 text-white'
              }`}
            >
              {destination.tag}
            </span>
          </div>
        )}
        <div className="absolute bottom-3 left-4">
          <p className="text-white/80 text-xs flex items-center gap-1">
            <MapPin size={12} />
            {destination.country}
          </p>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{destination.name}</h3>
        <p className="text-xs text-[#13B9D5] font-medium mb-2">{destination.region}</p>
        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
          {destination.description}
        </p>

        {destination.highlights.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1.5">
              {destination.highlights.slice(0, 3).map((h) => (
                <span
                  key={h}
                  className="text-xs bg-gray-50 text-gray-600 border border-gray-200 rounded-full px-2.5 py-0.5"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <a
            href={whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold"
          >
            Explore
            <ArrowRight size={14} />
          </a>
          <WhatsAppButton
            message={getDestinationWhatsAppUrl(destination.name)}
            label="Enquire"
            size="sm"
            className="flex-1 justify-center rounded-xl"
          />
        </div>
      </div>
    </div>
  );
}
