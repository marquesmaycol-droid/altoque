import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AltoqueState,
  BookingItem,
  DayCapacity,
  ItineraryStop,
  PlanId,
  SeasonMode,
  TariffCategory,
  TariffRule,
  TourItem,
} from '../types/altoque';

const STORAGE_KEY = 'altoque_state_v1';

const createInitialCalendar = (): Record<number, DayCapacity> => {
  const spotsMap: Record<number, number> = {
    1: 12,
    2: 10,
    3: 8,
    4: 12,
    5: 14,
    6: 12,
    7: 12,
    8: 10,
    9: 8,
    10: 12,
    11: 14,
    12: 10,
    13: 12,
    14: 10,
    15: 12,
    16: 8,
    17: 10,
    18: 2,
    19: 10,
    20: 0,
    21: 12,
    22: 10,
    23: 8,
    24: 0,
    25: 12,
    26: 14,
    27: 12,
    28: 10,
    29: 12,
    30: 8,
    31: 10,
  };

  const result: Record<number, DayCapacity> = {};
  for (let day = 1; day <= 31; day++) {
    result[day] = {
      day,
      spots: spotsMap[day] ?? 10,
      total: 14,
      blocked: day === 20,
      blockReason: day === 20 ? 'Lluvias' : undefined,
      autoCloseTime: '9:00 p.m.',
    };
  }
  return result;
};

export const INITIAL_STATE: AltoqueState = {
  agency: {
    razonSocial: 'Carmen Tours Cusco',
    ruc: '20601234567',
    propietaria: 'Carmen Rojas',
    dni: '45891234',
    whatsapp: '+51 984 312 450',
    ciudad: 'Cusco, PE',
    plan: 'simbiotico',
    seasonMode: 'alta',
    contractAccepted: true,
    signatureText: 'Carmen Rojas',
    whatsappConnected: true,
  },
  tours: [
    {
      id: 'valle-sagrado',
      name: 'Valle Sagrado Full Day',
      subtitle: 'Full Day · Cusco',
      status: 'Publicado',
      pvp: 300,
      netCost: 210,
      floorPrice: 270,
      image: '/images/tour-valle.jpg',
      heroImage: '/images/valle-sagrado-hero.jpg',
      description:
        'Recorrido clásico por Pisac, Urubamba y la fortaleza de Ollantaytambo con recojo en hotel del centro histórico.',
      duration: '07:30 a.m. – 06:30 p.m. (11 horas)',
      pickupWindow: '07:15 – 07:45 a.m. en hotel centro histórico',
      stops: [
        {
          id: 'stop-1',
          time: '07:30',
          title: 'Recojo en hotel',
          subtitle: 'Centro histórico y San Blas',
          image: '/images/stop-recojo.jpg',
        },
        {
          id: 'stop-2',
          time: '09:00',
          title: 'Pisac y mirador',
          subtitle: 'Mirador de Taray y mercado',
          image: '/images/stop-pisac.jpg',
        },
        {
          id: 'stop-3',
          time: '13:00',
          title: 'Almuerzo Urubamba',
          subtitle: 'Buffet turístico incluido',
          image: '/images/stop-urubamba.jpg',
        },
        {
          id: 'stop-4',
          time: '16:30',
          title: 'Ollantaytambo',
          subtitle: 'Fortaleza y plaza principal',
          image: '/images/stop-ollantaytambo.jpg',
        },
      ],
      inclusions: [
        'Transporte turístico ida y vuelta',
        'Guía oficial bilingüe (ES / EN)',
        'Almuerzo buffet en Urubamba',
        'Recojo en hotel centro histórico y San Blas',
      ],
      exclusions: [
        'Boleto Turístico del Cusco (BTC)',
        'Propinas y bebidas adicionales',
      ],
      faqs: [
        {
          id: 'faq-1',
          question: '¿Llueve mucho en la mañana?',
          answer:
            'Entre diciembre y marzo suele haber lloviznas ligeras por la tarde. Recomendamos casaca impermeable y calzado antideslizante; la ruta opera normal.',
        },
        {
          id: 'faq-2',
          question: '¿Es pesado por la altura?',
          answer:
            'No, el Valle Sagrado está a menor altitud (2,800 m) que la ciudad de Cusco (3,399 m), ideal para el primer día de aclimatación.',
        },
        {
          id: 'faq-3',
          question: '¿Aceptan Yape o tarjeta?',
          answer:
            'Sí, aceptamos Yape, Plin, transferencia BCP/BBVA y tarjeta Visa/Mastercard con enlace de pago seguro.',
        },
      ],
    },
    {
      id: 'vinicunca',
      name: 'Montaña 7 Colores',
      subtitle: 'Full Day · Vinicunca',
      status: 'Publicado',
      pvp: 120,
      netCost: 75,
      floorPrice: 105,
      image: '/images/tour-vinicunca.jpg',
      heroImage: '/images/tour-vinicunca.jpg',
      description:
        'Expedición temprana hacia Vinicunca (5,036 m s. n. m.) con desayuno y almuerzo incluidos en Cusipata.',
      duration: '04:30 a.m. – 05:00 p.m.',
      pickupWindow: '04:15 – 04:45 a.m. en centro histórico',
      stops: [
        {
          id: 'v-1',
          time: '04:30',
          title: 'Recojo en Cusco',
          subtitle: 'Plaza de Armas y centro histórico',
          image: '/images/stop-recojo.jpg',
        },
        {
          id: 'v-2',
          time: '07:15',
          title: 'Desayuno en Cusipata',
          subtitle: 'Mate de coca y buffet andino',
          image: '/images/stop-urubamba.jpg',
        },
        {
          id: 'v-3',
          time: '09:30',
          title: 'Cumbre Vinicunca',
          subtitle: 'Mirador 5,036 m y Valle Rojo opcional',
          image: '/images/tour-vinicunca.jpg',
        },
      ],
      inclusions: [
        'Transporte turístico',
        'Desayuno y almuerzo en Cusipata',
        'Guía profesional y balón de oxígeno',
      ],
      exclusions: ['Ingreso comunidad (S/ 25 nacional / S/ 30 extranjero)', 'Caballo opcional'],
      faqs: [
        {
          id: 'v-faq-1',
          question: '¿Qué nivel físico requiere?',
          answer: 'Caminata moderada-alta de 1h 30m por tramo sobre los 4,600 m. Llevamos oxígeno y botiquín.',
        },
      ],
    },
    {
      id: 'humantay',
      name: 'Laguna Humantay',
      subtitle: 'Full Day · Soraypampa',
      status: 'Publicado',
      pvp: 130,
      netCost: 85,
      floorPrice: 115,
      image: '/images/tour-humantay.jpg',
      heroImage: '/images/tour-humantay.jpg',
      description:
        'Ruta panorámica hacia el nevado Salkantay y la laguna turquesa de Humantay con comidas incluidas.',
      duration: '04:45 a.m. – 05:30 p.m.',
      pickupWindow: '04:30 – 05:00 a.m.',
      stops: [
        {
          id: 'h-1',
          time: '04:45',
          title: 'Salida desde Cusco',
          subtitle: 'Recojo en hotel centro histórico',
          image: '/images/stop-recojo.jpg',
        },
        {
          id: 'h-2',
          time: '08:00',
          title: 'Desayuno en Mollepata',
          subtitle: 'Parada de aclimatación',
          image: '/images/stop-urubamba.jpg',
        },
        {
          id: 'h-3',
          time: '10:30',
          title: 'Laguna Humantay',
          subtitle: 'Mirador glaciar a 4,200 m',
          image: '/images/tour-humantay.jpg',
        },
      ],
      inclusions: ['Transporte', 'Desayuno y almuerzo', 'Bastones y guía'],
      exclusions: ['Ingreso municipal (S/ 20)'],
      faqs: [
        {
          id: 'h-faq-1',
          question: '¿Se puede alquilar caballo?',
          answer: 'Sí, en Soraypampa la comunidad ofrece caballos desde S/ 80 por subida.',
        },
      ],
    },
    {
      id: 'machu-picchu',
      name: 'Machu Picchu 2D/1N',
      subtitle: '2 Días / 1 Noche',
      status: 'Publicado',
      pvp: 1250,
      netCost: 920,
      floorPrice: 1150,
      image: '/images/tour-machupicchu.jpg',
      heroImage: '/images/tour-machupicchu.jpg',
      description:
        'Experiencia completa con tren Expedition, noche en Aguas Calientes, bus Consettur y circuito oficial en Machu Picchu.',
      duration: '2 días / 1 noche',
      pickupWindow: '08:00 a.m. día 1',
      stops: [
        {
          id: 'm-1',
          time: '08:00',
          title: 'Traslado a Ollantaytambo',
          subtitle: 'Conexión tren Expedition',
          image: '/images/stop-ollantaytambo.jpg',
        },
        {
          id: 'm-2',
          time: '07:00',
          title: 'Ciudadela Machu Picchu',
          subtitle: 'Circuito 2 clásico con guía privado',
          image: '/images/tour-machupicchu.jpg',
        },
      ],
      inclusions: ['Tren ida y vuelta', 'Hotel 3★ en Aguas Calientes', 'Bus Consettur y entrada oficial'],
      exclusions: ['Almuerzos'],
      faqs: [
        {
          id: 'm-faq-1',
          question: '¿Incluye entrada al Circuito 2?',
          answer: 'Confirmamos disponibilidad en tiempo real antes de emitir el enlace de pago.',
        },
      ],
    },
  ],
  bookings: [
    {
      id: '#ATQ-409',
      customerName: 'Lucía M.',
      tourId: 'valle-sagrado',
      tourName: 'Valle Sagrado',
      pax: 2,
      dateLabel: '19 Dic',
      amount: 300,
      status: 'Confirmada',
      avatar: '/images/avatar-lucia.jpg',
      phone: '+51 945 812 309',
      createdAt: 'Hoy 09:42 a.m.',
    },
    {
      id: '#ATQ-408',
      customerName: 'Mateo R.',
      tourId: 'vinicunca',
      tourName: 'Montaña 7 Colores',
      pax: 1,
      dateLabel: '19 Dic',
      amount: 120,
      status: 'Confirmada',
      avatar: '/images/avatar-mateo.jpg',
      phone: '+51 971 204 881',
      createdAt: 'Hoy 08:15 a.m.',
    },
    {
      id: '#ATQ-407',
      customerName: 'Sofía P.',
      tourId: 'humantay',
      tourName: 'Laguna Humantay',
      pax: 2,
      dateLabel: '20 Dic',
      amount: 260,
      status: 'Por pagar',
      avatar: '/images/avatar-sofia.jpg',
      phone: '+56 9 8412 5502',
      createdAt: 'Ayer 11:18 p.m.',
    },
    {
      id: '#ATQ-406',
      customerName: 'Diego V.',
      tourId: 'machu-picchu',
      tourName: 'Machu Picchu 2D/1N',
      pax: 2,
      dateLabel: '21 Dic',
      amount: 2500,
      status: 'Por pagar',
      avatar: '/images/avatar-diego.jpg',
      phone: '+54 9 11 4902 1831',
      createdAt: 'Ayer 10:45 p.m.',
    },
    {
      id: '#ATQ-405',
      customerName: 'Valeria C.',
      tourId: 'valle-sagrado',
      tourName: 'Valle Sagrado',
      pax: 3,
      dateLabel: '22 Dic',
      amount: 450,
      status: 'Por pagar',
      avatar: '/images/avatar-lucia.jpg',
      phone: '+51 992 118 404',
      createdAt: 'Ayer 07:30 p.m.',
    },
    {
      id: '#ATQ-404',
      customerName: 'Andrés G.',
      tourId: 'vinicunca',
      tourName: 'Montaña 7 Colores',
      pax: 2,
      dateLabel: '18 Dic',
      amount: 240,
      status: 'Confirmada',
      avatar: '/images/avatar-mateo.jpg',
      phone: '+57 311 890 4421',
      createdAt: '16 Dic 06:12 p.m.',
    },
  ],
  calendarDec2026: createInitialCalendar(),
  tariffRules: [
    {
      id: 'rule-1',
      category: 'Nacional / Extranjero',
      tourId: 'valle-sagrado',
      tourName: 'Valle Sagrado Full Day',
      label: 'Turista nacional (DNI)',
      pvp: 240,
      netCost: 175,
      floorPrice: 215,
    },
    {
      id: 'rule-2',
      category: 'Nacional / Extranjero',
      tourId: 'machu-picchu',
      tourName: 'Machu Picchu 2D/1N',
      label: 'Turista extranjero (Pasaporte)',
      pvp: 1380,
      netCost: 1010,
      floorPrice: 1260,
    },
    {
      id: 'rule-3',
      category: 'Privado',
      tourId: 'valle-sagrado',
      tourName: 'Valle Sagrado Full Day',
      label: 'Servicio privado (2 pax · Sprinter)',
      pvp: 680,
      netCost: 480,
      floorPrice: 600,
    },
    {
      id: 'rule-4',
      category: 'Temporada',
      tourId: 'vinicunca',
      tourName: 'Montaña 7 Colores',
      label: 'Temporada lluvias (15% desc. piso)',
      pvp: 105,
      netCost: 70,
      floorPrice: 95,
    },
  ],
  priceHistory: [
    {
      id: 'hist-1',
      user: 'Carmen Rojas',
      timestamp: 'Hoy 10:14 a.m.',
      detail: 'Actualizó piso mínimo de Valle Sagrado Full Day a S/ 270',
    },
    {
      id: 'hist-2',
      user: 'Carmen Rojas',
      timestamp: '16 Dic 04:20 p.m.',
      detail: 'Activó Modo privado activo (Ley 29733) para tarifa neta',
    },
    {
      id: 'hist-3',
      user: 'Carmen Rojas',
      timestamp: '14 Dic 11:05 a.m.',
      detail: 'Creó regla Privado para Valle Sagrado Full Day',
    },
  ],
  privateMode: true,
};

export function calculateMargin(pvp: number, netCost: number, plan: PlanId) {
  const benefit = Math.max(0, pvp - netCost);
  const rate = plan === 'simbiotico' ? 0.2 : 0.05;
  const altoqueFee = Math.round(benefit * rate * 100) / 100;
  const agencyGain = Math.round((benefit - altoqueFee) * 100) / 100;
  return { benefit, altoqueFee, agencyGain, rate };
}

interface AltoqueContextValue {
  state: AltoqueState;
  setPlan: (plan: PlanId) => void;
  setSeasonMode: (mode: SeasonMode) => void;
  updateAgency: (patch: Partial<AltoqueState['agency']>) => void;
  togglePrivateMode: () => void;
  updateTourStops: (tourId: string, stops: ItineraryStop[]) => void;
  updateTour: (tourId: string, patch: Partial<TourItem>) => void;
  addTour: (tour: TourItem) => void;
  updateDayCapacity: (day: number, patch: Partial<DayCapacity>) => void;
  applyCapacityToMonth: (spots: number) => void;
  updateTourPricing: (tourId: string, pvp: number, netCost: number, floorPrice: number) => void;
  addTariffRule: (rule: Omit<TariffRule, 'id'>) => void;
  toggleBookingStatus: (bookingId: string) => void;
  addDemoBooking: (pax?: number, amount?: number) => BookingItem;
  resetDemoState: () => void;
}

const AltoqueContext = createContext<AltoqueContextValue | null>(null);

export const AltoqueProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AltoqueState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AltoqueState;
        if (parsed && parsed.agency && parsed.tours && parsed.calendarDec2026) {
          return parsed;
        }
      }
    } catch {
      // ignore invalid storage
    }
    return INITIAL_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const setPlan = (plan: PlanId) =>
    setState((prev) => ({ ...prev, agency: { ...prev.agency, plan } }));

  const setSeasonMode = (seasonMode: SeasonMode) =>
    setState((prev) => ({ ...prev, agency: { ...prev.agency, seasonMode } }));

  const updateAgency = (patch: Partial<AltoqueState['agency']>) =>
    setState((prev) => ({ ...prev, agency: { ...prev.agency, ...patch } }));

  const togglePrivateMode = () =>
    setState((prev) => ({ ...prev, privateMode: !prev.privateMode }));

  const updateTourStops = (tourId: string, stops: ItineraryStop[]) =>
    setState((prev) => ({
      ...prev,
      tours: prev.tours.map((t) => (t.id === tourId ? { ...t, stops } : t)),
    }));

  const updateTour = (tourId: string, patch: Partial<TourItem>) =>
    setState((prev) => ({
      ...prev,
      tours: prev.tours.map((t) => (t.id === tourId ? { ...t, ...patch } : t)),
    }));

  const addTour = (tour: TourItem) =>
    setState((prev) => ({ ...prev, tours: [...prev.tours, tour] }));

  const updateDayCapacity = (day: number, patch: Partial<DayCapacity>) =>
    setState((prev) => {
      const existing = prev.calendarDec2026[day];
      if (!existing) return prev;
      return {
        ...prev,
        calendarDec2026: {
          ...prev.calendarDec2026,
          [day]: { ...existing, ...patch },
        },
      };
    });

  const applyCapacityToMonth = (spots: number) =>
    setState((prev) => {
      const next = { ...prev.calendarDec2026 };
      Object.keys(next).forEach((k) => {
        const day = Number(k);
        if (!next[day].blocked) {
          next[day] = { ...next[day], spots: Math.max(0, Math.min(next[day].total, spots)) };
        }
      });
      return { ...prev, calendarDec2026: next };
    });

  const updateTourPricing = (tourId: string, pvp: number, netCost: number, floorPrice: number) =>
    setState((prev) => {
      const tour = prev.tours.find((t) => t.id === tourId);
      const entry = {
        id: `hist-${Date.now()}`,
        user: prev.agency.propietaria || 'Carmen Rojas',
        timestamp: 'Hace un momento',
        detail: `Actualizó ${tour?.name ?? 'tour'}: PVP S/ ${pvp}, Neto S/ ${netCost}, Piso S/ ${floorPrice}`,
      };
      return {
        ...prev,
        tours: prev.tours.map((t) =>
          t.id === tourId ? { ...t, pvp, netCost, floorPrice } : t
        ),
        priceHistory: [entry, ...prev.priceHistory].slice(0, 10),
      };
    });

  const addTariffRule = (rule: Omit<TariffRule, 'id'>) =>
    setState((prev) => ({
      ...prev,
      tariffRules: [
        { ...rule, id: `rule-${Date.now()}` },
        ...prev.tariffRules,
      ],
      priceHistory: [
        {
          id: `hist-${Date.now()}`,
          user: prev.agency.propietaria || 'Carmen Rojas',
          timestamp: 'Hace un momento',
          detail: `Creó regla ${rule.category} para ${rule.tourName}`,
        },
        ...prev.priceHistory,
      ].slice(0, 10),
    }));

  const toggleBookingStatus = (bookingId: string) =>
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.id === bookingId
          ? { ...b, status: b.status === 'Confirmada' ? 'Por pagar' : 'Confirmada' }
          : b
      ),
    }));

  const addDemoBooking = (pax = 2, amount = 300): BookingItem => {
    const num = 410 + state.bookings.length;
    const newBooking: BookingItem = {
      id: `#ATQ-${num}`,
      customerName: 'Turista Demo',
      tourId: 'valle-sagrado',
      tourName: 'Valle Sagrado',
      pax,
      dateLabel: '19 Dic',
      amount,
      status: 'Confirmada',
      avatar: '/images/avatar-lucia.jpg',
      phone: '+51 984 550 112',
      createdAt: 'Justo ahora',
    };
    setState((prev) => {
      const day18 = prev.calendarDec2026[18];
      return {
        ...prev,
        bookings: [newBooking, ...prev.bookings],
        calendarDec2026: {
          ...prev.calendarDec2026,
          18: {
            ...day18,
            spots: Math.max(0, day18.spots - pax),
          },
        },
      };
    });
    return newBooking;
  };

  const resetDemoState = () => {
    setState(INITIAL_STATE);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STATE));
    } catch {
      // ignore
    }
  };

  return (
    <AltoqueContext.Provider
      value={{
        state,
        setPlan,
        setSeasonMode,
        updateAgency,
        togglePrivateMode,
        updateTourStops,
        updateTour,
        addTour,
        updateDayCapacity,
        applyCapacityToMonth,
        updateTourPricing,
        addTariffRule,
        toggleBookingStatus,
        addDemoBooking,
        resetDemoState,
      }}
    >
      {children}
    </AltoqueContext.Provider>
  );
};

export function useAltoque() {
  const ctx = useContext(AltoqueContext);
  if (!ctx) throw new Error('useAltoque must be used inside AltoqueProvider');
  return ctx;
}
