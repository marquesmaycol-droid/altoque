import React from 'react';
import { ArrowRight, CalendarCheck2, Cpu, Megaphone, Sparkles } from 'lucide-react';

interface HowItWorksSectionProps {
  embedded?: boolean;
}

const PIPELINE = [
  {
    num: '1',
    title: 'Anuncio Meta / TikTok',
    tag: 'El turista toca WhatsApp con tu mismo número',
    icon: Megaphone,
    color: 'bg-[#EEF2FF] text-[#4648E5]',
  },
  {
    num: '2',
    title: 'Cupos y precios exactos',
    tag: 'Lee disponibilidad real y PVP sin errores',
    icon: Cpu,
    color: 'bg-[#ECFDF5] text-[#008F63]',
  },
  {
    num: '3',
    title: 'Respuestas de viaje',
    tag: 'Resuelve dudas de clima, altura y recojo',
    icon: Sparkles,
    color: 'bg-[#FEF3C7] text-[#B45309]',
  },
  {
    num: '4',
    title: 'Reserva confirmada',
    tag: 'Emite código y descuenta cupos al instante',
    icon: CalendarCheck2,
    color: 'bg-[#4648E5] text-white',
  },
];

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ embedded = false }) => {
  const content = (
    <div className="max-w-[1160px] mx-auto space-y-6">
      <div>
        <h2 className="font-display font-extrabold text-[26px] sm:text-[32px] leading-[1.15] tracking-[-0.025em] text-[#14172B] text-balance">
          Cómo funciona en 4 pasos
        </h2>
        <p className="text-[15px] text-[#5B6073] mt-1">
          Conecta tu WhatsApp y automatiza respuestas y reservas manteniendo tus costos netos privados.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        {PIPELINE.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="relative bg-white border border-[#EAE8E3] rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-[0_4px_16px_rgba(20,23,43,0.03)] flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${step.color}`}>
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-[11.5px] font-bold text-[#8A8E9E] tabular-nums">
                  Paso {step.num}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-[14.5px] sm:text-[16px] text-[#14172B] leading-snug">
                  {step.title}
                </h3>
                <p className="text-[12.5px] sm:text-[13.5px] text-[#5B6073] mt-1 leading-snug">
                  {step.tag}
                </p>
              </div>

              {idx < PIPELINE.length - 1 && (
                <div className="hidden lg:flex justify-end pt-1">
                  <ArrowRight className="w-4 h-4 text-[#C7C9D3]" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section
      id="como-funciona"
      className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24"
    >
      {content}
    </section>
  );
};
