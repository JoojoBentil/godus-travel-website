import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/whatsapp';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'primary' | 'outline' | 'icon-only';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function WhatsAppButton({
  message,
  label = 'Chat on WhatsApp',
  variant = 'primary',
  size = 'md',
  className = '',
}: WhatsAppButtonProps) {
  const url = getWhatsAppUrl(message);

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-6 py-3.5 text-base gap-2.5',
  };

  const iconSize = { sm: 15, md: 17, lg: 20 };

  const variantClasses = {
    primary: 'btn-whatsapp rounded-full font-semibold shadow-md',
    outline:
      'border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white rounded-full font-semibold transition-all duration-200',
    'icon-only':
      'bg-[#25D366] text-white rounded-full p-3 shadow-lg hover:bg-[#1ebe5b] transition-colors',
  };

  if (variant === 'icon-only') {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className={`inline-flex items-center justify-center ${variantClasses['icon-only']} ${className}`}
      >
        <MessageCircle size={22} />
      </a>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      <MessageCircle size={iconSize[size]} />
      {label}
    </a>
  );
}
