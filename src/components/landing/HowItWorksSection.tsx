import React from 'react';
import { ArrowRight, CalendarCheck2, Cpu, Lock, Megaphone, Sparkles, TrendingUp } from 'lucide-react';

interface HowItWorksSectionProps {
  embedded?: boolean;
}

const PIPELINE = [
  {
    num: '1',
    title: 'Anuncio Meta / TikTok',
    tag: 'El turista toca WhatsApp',
    pill: 'Mismo número',
    icon: Megaphone,
    color: 'bg-[#EEF2FF] text-[#4648E5]',
  },
  {
    num: '2',
    title: 'Reglas exactas (85%)',
    tag: 'Lee cupos reales y PVP',
    pill: '0 errores de precio',
    icon: Cpu,
    color: 'bg-[#ECFDF5] text-[#008F63]',
  },
  {
    num: '3',
    title: 'IA táctica (15%)',
    tag: 'Responde clima, altura y recojo',
    pill: 'Tono de tu agencia',
    icon: Sparkles,
    color: 'bg-[#FEF3C7] text-[#B45309]',
  },
  {
    num: '4',
    title: 'Cierre en 8 seg',
    tag: 'Emite #ATQ-409 y descuenta stock',
    pill: 'Listo 24/7',
    icon: CalendarCheck2,
    color: 'bg-[#4648E5] text-white',
  },
];

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ embedded = false }) => {
  const content = (
    <div className="max-w-[1160px] mx-auto space-y-6">
      <div>
        <h2 className="font-display font-extrabold text-[26px] sm:text-[34px] leading-[1.12] tracking-[-0.025em] text-[#14172B] text-balance">
          Precios y cupos exactos en código; dudas humanas con IA.
        </h2>
        <p className="text-[15px] text-[#5B6073] mt-1.5">
          Así convierte altoque un clic de tu anuncio en una reserva cerrada sin exponer tus costos netos.
        </p>
      </div>

      {/* Visual 4-Step Pipeline (2x2 compact grid on mobile) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        {PIPELINE.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="relative bg-white border border-[#EAE8E3] rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-[0_6px_20px_rgba(20,23,43,0.03)] flex flex-col justify-between gap-3 sm:gap-4"
            >
              <div className="flex items-center justify-between">
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center ${step.color}`}>
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-[11px] sm:text-[12px] font-bold text-[#8A8E9E] tabular-nums">
                  Paso {step.num}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-[14px] sm:text-[16px] text-[#14172B] leading-snug">
                  {step.title}
                </h3>
                <p className="text-[12px] sm:text-[13.5px] text-[#5B6073] mt-1 leading-snug">
                  {step.tag}
                </p>
              </div>

              <div className="pt-2 border-t border-[#F1EFEA] flex items-center justify-between">
                <span className="text-[11px] sm:text-[11.5px] font-semibold text-[#4648E5]">
                  {step.pill}
                </span>
                {idx < PIPELINE.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-[#C7C9D3]" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Visual Split: 85/15 Guardrail + Conversion Impact */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* 85 / 15 Visual Bar */}
        <div className="lg:col-span-7 bg-white border border-[#EAE8E3] rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display font-bold text-[16px] text-[#14172B]">
              Motor híbrido 85 / 15
            </p>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF9F6] border border-[#EAE8E3] text-[12px] font-semibold text-[#14172B]">
              <Lock className="w-3.5 h-3.5 text-[#008F63]" />
              Tu costo neto nunca sale
            </span>
          </div>

          <div className="space-y-2.5">
            <div className="h-4 w-full rounded-full overflow-hidden flex gap-1 bg-[#F1EFEA]">
              <div className="h-full bg-[#10B981] rounded-l-full" style={{ width: '85%' }} />
              <div className="h-full bg-[#4648E5] rounded-r-full" style={{ width: '15%' }} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-semibold tabular-nums">
              <span className="text-[#008F63]">85% Código exacto (cupos, horarios y PVP)</span>
              <span className="text-[#4648E5]">15% IA (clima, altura, equipaje)</span>
            </div>
          </div>
        </div>

        {/* Visual Conversion Comparison */}
        <div className="lg:col-span-5 bg-white border border-[#EAE8E3] rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <p className="font-display font-bold text-[16px] text-[#14172B]">
              Cierre chat → reserva
            </p>
            <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#008F63] bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-0.5 rounded-full">
              <TrendingUp className="w-3.5 h-3.5" />
              2x–3x más
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-[12.5px] mb-1">
                <span className="text-[#5B6073] font-medium">Bots genéricos</span>
                <span className="font-bold text-[#14172B] tabular-nums">2.5% – 5%</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#F1EFEA] overflow-hidden">
                <div className="h-full rounded-full bg-[#94A3B8]" style={{ width: '32%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[12.5px] mb-1">
                <span className="text-[#14172B] font-semibold">altoque 24/7</span>
                <span className="font-bold text-[#008F63] tabular-nums">10% – 15%</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#ECFDF5] overflow-hidden">
                <div className="h-full rounded-full bg-[#10B981]" style={{ width: '88%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section id="como-funciona" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24">
      {content}
    </section>
  );
};
