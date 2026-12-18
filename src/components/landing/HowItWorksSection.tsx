import React from 'react';
import { CalendarCheck2, Cpu, Megaphone, Sparkles } from 'lucide-react';

interface HowItWorksSectionProps {
  embedded?: boolean;
}

const STEPS = [
  {
    num: '1',
    title: 'Tocan tu anuncio',
    tag: 'Mismo WhatsApp',
    icon: Megaphone,
    color: 'bg-[#EEF2FF] text-[#4648E5]',
  },
  {
    num: '2',
    title: 'Ven cupo y precio',
    tag: 'Stock real 24/7',
    icon: Cpu,
    color: 'bg-[#ECFDF5] text-[#008F63]',
  },
  {
    num: '3',
    title: 'Resuelve dudas',
    tag: 'Clima, recojo, pagos',
    icon: Sparkles,
    color: 'bg-[#FEF3C7] text-[#B45309]',
  },
  {
    num: '4',
    title: 'Reserva cerrada',
    tag: 'Cupo descontado',
    icon: CalendarCheck2,
    color: 'bg-[#4648E5] text-white',
  },
];

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ embedded = false }) => {
  const content = (
    <div className="max-w-[1160px] mx-auto space-y-5">
      <h2 className="font-display font-extrabold text-[24px] sm:text-[28px] tracking-[-0.02em] text-[#14172B]">
        Así funciona
      </h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="bg-white border border-[#EAE8E3] rounded-2xl p-4 sm:p-5 flex items-start gap-3.5"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${step.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#8A8E9E] uppercase tracking-wider">
                  Paso {step.num}
                </p>
                <h3 className="font-display font-bold text-[15px] sm:text-[16px] text-[#14172B] leading-snug mt-0.5">
                  {step.title}
                </h3>
                <p className="text-[12.5px] text-[#5B6073] mt-0.5">{step.tag}</p>
              </div>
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
      className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24"
    >
      {content}
    </section>
  );
};
