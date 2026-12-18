import React from 'react';
import { ArrowRight, CalendarCheck2, Cpu, Megaphone, Sparkles } from 'lucide-react';

interface HowItWorksSectionProps {
  embedded?: boolean;
}

const STEPS = [
  {
    num: '1',
    label: 'Anuncio',
    icon: Megaphone,
    bg: 'bg-[#EEF2FF] text-[#4648E5]',
  },
  {
    num: '2',
    label: 'Cupos 24/7',
    icon: Cpu,
    bg: 'bg-[#F3F4F6] text-[#14172B]',
  },
  {
    num: '3',
    label: 'Dudas',
    icon: Sparkles,
    bg: 'bg-[#FEF3C7] text-[#B45309]',
  },
  {
    num: '4',
    label: 'Reserva',
    icon: CalendarCheck2,
    bg: 'bg-[#ECFDF5] text-[#008F63]',
  },
];

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ embedded = false }) => {
  const content = (
    <div className="max-w-[1160px] mx-auto">
      <div className="bg-white border border-[#EAE8E3] rounded-2xl px-4 py-3.5 sm:px-6 sm:py-4 grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-3 sm:gap-2 shadow-[0_2px_12px_rgba(20,23,43,0.03)]">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          return (
            <React.Fragment key={step.num}>
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${step.bg}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-display font-bold text-[13.5px] sm:text-[14.5px] text-[#14172B] whitespace-nowrap">
                  {step.num}. {step.label}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <ArrowRight className="hidden sm:block w-4 h-4 text-[#C7C9D3] shrink-0" />
              )}
            </React.Fragment>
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
      className="py-4 sm:py-6 px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      {content}
    </section>
  );
};
