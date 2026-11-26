import Image from 'next/image';
import Link from 'next/link';
import { Globe, MapPin, Heart, Briefcase, Plane, Star } from 'lucide-react';
import type { Service } from '@/types';
import WhatsAppButton from './WhatsAppButton';
import { getServiceWhatsAppUrl } from '@/lib/whatsapp';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Globe,
  MapPin,
  Heart,
  Briefcase,
  Plane,
  Star,
};

interface ServiceCardProps {
  service: Service;
  variant?: 'card' | 'featured';
}

export default function ServiceCard({ service, variant = 'card' }: ServiceCardProps) {
  const IconComponent = iconMap[service.icon] || Globe;
  const whatsappMessage = getServiceWhatsAppUrl(service.title);

  if (variant === 'featured') {
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover border border-gray-100">
        <div className="relative h-56 img-zoom">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4">
            <div className="bg-[#13B9D5] rounded-xl p-2 inline-flex">
              <IconComponent size={20} className="text-white" />
            </div>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.description}</p>
          <ul className="space-y-1.5 mb-5">
            {service.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 rounded-full bg-[#13B9D5] flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-2">
            <Link
              href="/services"
              className="btn-primary flex-1 py-2.5 rounded-xl text-sm font-semibold text-center transition-all"
            >
              Learn More
            </Link>
            <WhatsAppButton
              message={whatsappMessage}
              label="Enquire"
              size="sm"
              className="flex-1 justify-center rounded-xl"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden card-hover border border-gray-100">
      <div className="relative h-48 img-zoom">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-[#13B9D5]/10 rounded-lg p-2">
            <IconComponent size={18} className="text-[#13B9D5]" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">{service.title}</h3>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.description}</p>
        <div className="flex gap-2">
          <Link
            href="/services"
            className="btn-primary flex-1 py-2 rounded-lg text-sm font-medium text-center"
          >
            Learn More
          </Link>
          <WhatsAppButton
            message={whatsappMessage}
            label="Enquire"
            size="sm"
            className="flex-1 justify-center rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
