const WHATSAPP_NUMBER = '233593253001';

/**
 * Generates a WhatsApp URL with an optional pre-filled message.
 * Opens in a new browser tab.
 */
export function getWhatsAppUrl(message?: string): string {
  const encoded = message
    ? `?text=${encodeURIComponent(message)}`
    : '';
  return `https://wa.me/${WHATSAPP_NUMBER}${encoded}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Godus Travel And Tour, I am interested in your travel services. Please provide more information.';

export function getServiceWhatsAppUrl(serviceName: string): string {
  const message = `Hello Godus Travel And Tour, I am interested in your *${serviceName}* service. Please provide more information and pricing.`;
  return getWhatsAppUrl(message);
}

export function getDestinationWhatsAppUrl(destinationName: string): string {
  const message = `Hello Godus Travel And Tour, I am interested in a trip to *${destinationName}*. Please provide more information, available packages, and pricing.`;
  return getWhatsAppUrl(message);
}

export function getContactFormWhatsAppUrl(data: {
  fullName: string;
  email: string;
  phone: string;
  destination: string;
  travelDate: string;
  travellers: string;
  message: string;
}): string {
  const lines = [
    `Hello Godus Travel And Tour! I would like to enquire about a trip.`,
    ``,
    `*Name:* ${data.fullName}`,
    `*Email:* ${data.email}`,
    `*Phone:* ${data.phone}`,
    data.destination ? `*Destination:* ${data.destination}` : null,
    data.travelDate ? `*Travel Date:* ${data.travelDate}` : null,
    data.travellers ? `*Number of Travellers:* ${data.travellers}` : null,
    data.message ? `*Message:* ${data.message}` : null,
  ].filter(Boolean);

  return getWhatsAppUrl(lines.join('\n'));
}
