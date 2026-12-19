import React from 'react';
import { ArrowRight, Play, Star } from 'lucide-react';

interface SocialProofSectionProps {
  onNavigate: (path: string) => void;
}

const METRICS = [
  {
    value: '< 8 seg',
    label: 'Tiempo de respuesta en WhatsApp',
    accent: 'text-[#4648E5]',
  },
  {
    value: '0%',
    label: 'Sobreventa con cupos sincronizados',
    accent: 'text-[#008F63]',
  },
  {
    value: '24/7',
    label: 'Reservas cerradas incluso de madrugada',
    accent: 'text-[#14172B]',
  },
];

const TESTIMONIALS = [
  {
    name: 'Carmen Quispe',
    agency: 'Carmen Tours · Cusco',
    avatar: '/images/avatar-carmen.jpg',
    quote:
      'Antes perdíamos reservas de madrugada porque respondíamos recién a las 8 a.m. Ahora altoque confirma cupos por Yape mientras dormimos.',
  },
  {
    name: 'Diego Mendoza',
    agency: 'Andes Expeditions · Valle Sagrado',
    avatar: '/images/avatar-diego.jpg',
    quote:
      'Lo que más tranquilidad me da es que nunca muestra nuestro costo neto al turista y descuenta los cupos al instante.',
  },
  {
    name: 'Lucía Paredes',
    agency: 'Inka Path · Arequipa',
    avatar: '/images/avatar-lucia.jpg',
    quote:
      'Conectamos nuestros 4 tours principales en minutos y dejamos de perder tiempo repitiendo precios e itinerarios por chat.',
  },
];

export const SocialProofSection: React.FC<SocialProofSectionProps> = ({ onNavigate }) => {
  return (
    <section id="testimonios" className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3] scroll-mt-20">
      <div className="max-w-[1160px] mx-auto space-y-10 sm:space-y-14">
        {/* Compact Metrics Strip */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {METRICS.map((item) => (
            <div
              key={item.label}
              className="rounded-[18px] sm:rounded-[22px] bg-white border border-[#EAE8E3] px-2.5 py-3.5 sm:px-6 sm:py-5 text-center shadow-[0_6px_20px_rgba(20,23,43,0.04)]"
            >
              <p
                className={`font-display font-extrabold text-[22px] sm:text-[36px] leading-none tracking-[-0.03em] tabular-nums ${item.accent}`}
              >
                {item.value}
              </p>
              <p className="text-[11px] sm:text-[13.5px] leading-snug font-medium text-[#5B6073] mt-1.5 sm:mt-2">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="space-y-6">
          <div className="text-center max-w-[600px] mx-auto space-y-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] text-[#008F63] text-[12px] font-bold">
              Agencias reales en Perú
            </span>
            <h2 className="font-display font-extrabold text-[26px] sm:text-[36px] leading-[1.12] tracking-[-0.025em] text-[#14172B]">
              Lo que dicen quienes ya venden al instante
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="rounded-[24px] bg-white border border-[#EAE8E3] p-5 sm:p-6 shadow-[0_10px_28px_rgba(20,23,43,0.04)] flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#F59E0B]" aria-label="5 estrellas">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-[14.5px] leading-[1.6] text-[#14172B]">“{item.quote}”</p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#F1EFEA]">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    loading="lazy"
                    className="w-10 h-10 rounded-full object-cover border border-[#EAE8E3] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-display font-bold text-[14px] text-[#14172B] truncate">
                      {item.name}
                    </p>
                    <p className="text-[12.5px] text-[#5B6073] truncate">{item.agency}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Closing Conversion CTA */}
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[#14172B] text-white px-6 py-10 sm:px-12 sm:py-12 shadow-[0_24px_60px_rgba(20,23,43,0.18)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 w-72 h-72 rounded-full opacity-35 blur-3xl bg-[#4648E5]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -bottom-24 w-64 h-64 rounded-full opacity-25 blur-3xl bg-[#10B981]"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-[580px] space-y-2.5">
              <h2 className="font-display font-extrabold text-[26px] sm:text-[34px] leading-[1.12] tracking-[-0.025em]">
                Empieza a vender tus tours 24/7 hoy mismo
              </h2>
              <p className="text-[15.5px] sm:text-[17px] leading-[1.5] text-[#C7D2FE]">
                Sin pagos fijos ni instalaciones complicadas. Activa tu agencia en minutos y mira
                cómo funciona en vivo.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/registro')}
                className="inline-flex items-center gap-2 bg-[#4648E5] hover:bg-[#5759F2] text-white font-semibold text-[15px] px-6 py-3.5 rounded-full shadow-[0_10px_24px_rgba(70,72,229,0.35)] transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <span>Empezar gratis</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/demo')}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/16 border border-white/15 text-white font-semibold text-[15px] px-5 py-3.5 rounded-full transition-colors whitespace-nowrap cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Ver demo</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/planes')}
                className="inline-flex items-center gap-1.5 text-[#C7D2FE] hover:text-white font-semibold text-[14.5px] px-3 py-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Ver planes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
