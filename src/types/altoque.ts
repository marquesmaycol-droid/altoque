export type PlanId = 'simbiotico' | 'escala_mixto';
export type SeasonMode = 'alta' | 'baja';
export type TariffCategory = 'Tarifa general' | 'Nacional / Extranjero' | 'Privado' | 'Temporada';
export type BookingStatus = 'Confirmada' | 'Por pagar';
export type PortalTab = 'hoy' | 'reservas' | 'tours' | 'precios' | 'cupos' | 'cuenta';

export interface ItineraryStop {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface TourFaq {
  id: string;
  question: string;
  answer: string;
}

export interface TourItem {
  id: string;
  name: string;
  subtitle: string;
  status: 'Publicado' | 'Borrador';
  pvp: number;
  netCost: number;
  floorPrice: number;
  image: string;
  heroImage: string;
  description: string;
  duration: string;
  pickupWindow: string;
  stops: ItineraryStop[];
  inclusions: string[];
  exclusions: string[];
  faqs: TourFaq[];
}

export interface BookingItem {
  id: string;
  customerName: string;
  tourId: string;
  tourName: string;
  pax: number;
  dateLabel: string;
  amount: number;
  status: BookingStatus;
  avatar: string;
  phone: string;
  createdAt: string;
}

export interface DayCapacity {
  day: number;
  spots: number;
  total: number;
  blocked: boolean;
  blockReason?: string;
  autoCloseTime: string;
}

export interface TariffRule {
  id: string;
  category: TariffCategory;
  tourId: string;
  tourName: string;
  label: string;
  pvp: number;
  netCost: number;
  floorPrice: number;
}

export interface PriceAuditEntry {
  id: string;
  user: string;
  timestamp: string;
  detail: string;
}

export interface AgencyProfile {
  razonSocial: string;
  ruc: string;
  propietaria: string;
  dni: string;
  whatsapp: string;
  ciudad: string;
  plan: PlanId;
  seasonMode: SeasonMode;
  contractAccepted: boolean;
  signatureText: string;
  signatureDataUrl?: string;
  whatsappConnected: boolean;
}

export interface AltoqueState {
  agency: AgencyProfile;
  tours: TourItem[];
  bookings: BookingItem[];
  calendarDec2026: Record<number, DayCapacity>;
  tariffRules: TariffRule[];
  priceHistory: PriceAuditEntry[];
  privateMode: boolean;
}
