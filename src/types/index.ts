export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  icon: string;
  features: string[];
}

// ── Travel & Document services ────────────────────────────────────────────────
export interface DocumentService {
  name: string;
  description: string;
  icon: string;
}

// ── Real Estate ───────────────────────────────────────────────────────────────
export interface RealEstateService {
  id: string;
  title: string;
  description: string;
  icon: string;
}

// ── Car services ──────────────────────────────────────────────────────────────
export interface CarService {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

// ── Visa pricing ──────────────────────────────────────────────────────────────
export interface VisaRow {
  type: string;
  price: string;
  fee: string;
  notes?: string;
}

export interface VisaDestination {
  id: string;
  country: string;
  flag: string;
  image: string;
  currency: string;
  description: string;
  visas: VisaRow[];
  covers?: string[]; // e.g. Europe countries list
}

// ── Shared ────────────────────────────────────────────────────────────────────
export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  image: string;
  description: string;
  highlights: string[];
  tag?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  category: 'destination' | 'tour' | 'culture' | 'nature' | 'beach';
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  destination: string;
  travelDate: string;
  travellers: string;
  message: string;
}

export interface NavItem {
  label: string;
  href: string;
}
