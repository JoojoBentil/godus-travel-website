const WHATSAPP_NUMBER = '233593253001';

export function getWhatsAppUrl(message?: string): string {
  const encoded = message ? `?text=${encodeURIComponent(message)}` : '';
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

export interface TripEnquiryData {
  // Personal
  fullName: string;
  phone: string;
  email: string;
  // Trip
  departureCountry: string;
  destination: string;
  travelDate: string;
  returnDate: string;
  travellers: string;
  // Budget
  budget: string;
  currency: string;
  budgetType: 'per-person' | 'entire-trip' | '';
  // Purpose
  purpose: string;
  // Extra
  message: string;
}

export function getTripEnquiryWhatsAppUrl(data: TripEnquiryData): string {
  const purposeLabels: Record<string, string> = {
    holiday:   'Holiday / Vacation',
    business:  'Business Travel',
    family:    'Family Visit',
    study:     'Study / Education',
    religious: 'Religious Travel (Umrah/Hajj)',
    medical:   'Medical Travel',
    other:     'Other',
  };

  const budgetLine = data.budget
    ? `${data.currency} ${data.budget}${data.budgetType === 'per-person' ? ' per person' : data.budgetType === 'entire-trip' ? ' (entire trip)' : ''}`
    : 'Not specified';

  const lines = [
    `Hello Godus Travel And Tour,`,
    ``,
    `I would like to request a travel quotation.`,
    ``,
    `*━━ Customer Details ━━*`,
    `*Full Name:* ${data.fullName}`,
    `*Phone:* ${data.phone}`,
    data.email ? `*Email:* ${data.email}` : null,
    ``,
    `*━━ Trip Details ━━*`,
    `*Departure Country:* ${data.departureCountry}`,
    `*Destination:* ${data.destination}`,
    `*Travel Date:* ${data.travelDate}`,
    data.returnDate ? `*Return Date:* ${data.returnDate}` : null,
    `*Number of Travellers:* ${data.travellers}`,
    `*Travel Purpose:* ${purposeLabels[data.purpose] ?? data.purpose}`,
    ``,
    `*━━ Budget ━━*`,
    `*Estimated Budget:* ${budgetLine}`,
    ``,
    data.message ? `*━━ Additional Message ━━*\n${data.message}` : null,
    ``,
    `Please contact me with available travel packages and costs.`,
    ``,
    `Thank you.`,
  ].filter((l) => l !== null);

  return getWhatsAppUrl(lines.join('\n'));
}
