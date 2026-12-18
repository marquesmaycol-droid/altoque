import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Moon, Sun, XCircle, Zap } from 'lucide-react';

interface ProblemSectionProps {
  embedded?: boolean;
}

export const ProblemSection: React.FC<ProblemSectionProps> = ({ embedded = false }) => {
  const [scenario, setScenario] = useState<'afternoon' | 'night'>('afternoon');
  const isAfternoon = scenario === 'afternoon';

  const content = (
    <div className="max-w-[1160px] mx-auto space-y-6">
      {/* Compact Header + Scenario Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-[26px] sm:text-[34px] leading-[1.12] tracking-[-0.025em] text-[#14172B] text-balance">
            El turista reserva con quien responde primero.
          </h2>
          <p className="text-[15px] text-[#5B6073] mt-1.5">
            Compara qué pasa hoy en tu WhatsApp frente a altoque en dos momentos críticos.
          </p>
        </div>

        <div className="grid grid-cols-2 w-full sm:w-auto sm:inline-flex items-center p-1 rounded-full bg-[#ECEAE4] border border-[#E2DFD7]">
          <button
            type="button"
            onClick={() => setScenario('afternoon')}
            className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-full text-[12px] sm:text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
              isAfternoon
                ? 'bg-white text-[#14172B] shadow-sm'
                : 'text-[#5B6073] hover:text-[#14172B]'
            }`}
          >
            <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D97706] shrink-0" />
            <span className="sm:hidden">3:00 p.m.</span>
            <span className="hidden sm:inline">3:00 p.m. · Hora pico</span>
          </button>
          <button
            type="button"
            onClick={() => setScenario('night')}
            className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-full text-[12px] sm:text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
              !isAfternoon
                ? 'bg-white text-[#14172B] shadow-sm'
                : 'text-[#5B6073] hover:text-[#14172B]'
            }`}
          >
            <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#4648E5] shrink-0" />
            <span className="sm:hidden">11:15 p.m.</span>
            <span className="hidden sm:inline">11:15 p.m. · De noche</span>
          </button>
        </div>
      </div>

      {/* Visual Before vs After Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left: Sin altoque */}
        <div className="bg-white border border-[#FECACA]/80 rounded-3xl p-6 shadow-[0_8px_24px_rgba(242,63,94,0.04)] flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF2F2] text-[#DC2626] text-[12px] font-bold">
              <XCircle className="w-3.5 h-3.5" />
              Sin altoque
            </span>
            <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#DC2626] tabular-nums">
              <Clock className="w-4 h-4" />
              {isAfternoon ? 'Demora: 18 min (20 chats)' : 'Respuesta: 8:00 a.m.'}
            </span>
          </div>

          {/* Visual Timeline */}
          <div className="bg-[#FAF9F6] border border-[#EAE8E3] rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-3 bg-white border border-[#EAE8E3] rounded-xl px-3.5 py-2.5">
              <span className="text-[13px] font-medium text-[#14172B]">
                “¿2 cupos Valle Sagrado mañana?”
              </span>
              <span className="text-[11px] font-semibold text-[#6B7083] shrink-0 tabular-nums">
                {isAfternoon ? '3:00 p.m.' : '11:15 p.m.'}
              </span>
            </div>

            <div className="flex items-center justify-center text-[#9CA0B0]">
              <ArrowRight className="w-4 h-4 rotate-90" />
            </div>

            <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-bold text-[#991B1B]">
                  {isAfternoon ? 'Chat enfriado en hora pico' : 'Cliente perdido mientras duermes'}
                </p>
                <p className="text-[12px] text-[#B91C1C]">
                  {isAfternoon
                    ? 'El turista escribió a 3 agencias y separó con otra.'
                    : 'Reservó en una OTA pagando 30% de comisión.'}
                </p>
              </div>
              <span className="font-display font-extrabold text-[20px] text-[#DC2626] tabular-nums shrink-0">
                S/ 0
              </span>
            </div>
          </div>
        </div>

        {/* Right: Con altoque */}
        <div className="bg-white border border-[#A7F3D0] rounded-3xl p-6 shadow-[0_8px_28px_rgba(0,143,99,0.07)] flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#008F63] text-[12px] font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Con altoque 24/7
            </span>
            <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#008F63] tabular-nums">
              <Zap className="w-4 h-4" />
              Responde en 8 seg
            </span>
          </div>

          {/* Visual Timeline */}
          <div className="bg-[#FAF9F6] border border-[#EAE8E3] rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-3 bg-white border border-[#EAE8E3] rounded-xl px-3.5 py-2.5">
              <span className="text-[13px] font-medium text-[#14172B]">
                “¡Sí! Quedan 2 cupos · S/ 300 total. ¿Confirmamos?”
              </span>
              <span className="text-[11px] font-semibold text-[#008F63] shrink-0 tabular-nums">
                {isAfternoon ? '3:00 p.m.' : '11:15 p.m.'}
              </span>
            </div>

            <div className="flex items-center justify-center text-[#10B981]">
              <ArrowRight className="w-4 h-4 rotate-90" />
            </div>

            <div className="rounded-xl bg-[#12B981] text-white px-3.5 py-3 flex items-center justify-between gap-3 shadow-xs">
              <div>
                <p className="text-[13px] font-bold">
                  Reserva #ATQ-409 confirmada
                </p>
                <p className="text-[12px] text-white/90">
                  Cupos descontados al instante · 0% comisión OTA
                </p>
              </div>
              <span className="font-display font-extrabold text-[20px] tabular-nums shrink-0">
                +S/ 300
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Visual Key Metrics */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-3 sm:px-4 sm:py-3 flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-3">
          <span className="font-display font-extrabold text-[20px] sm:text-[24px] text-[#4648E5] tabular-nums shrink-0 leading-none">
            78%
          </span>
          <span className="text-[11px] sm:text-[12.5px] text-[#5B6073] leading-snug">
            compra al primero que responde
          </span>
        </div>
        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-3 sm:px-4 sm:py-3 flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-3">
          <span className="font-display font-extrabold text-[20px] sm:text-[24px] text-[#F23F5E] tabular-nums shrink-0 leading-none">
            +70%
          </span>
          <span className="text-[11px] sm:text-[12.5px] text-[#5B6073] leading-snug">
            agencias en Cusco pierde chats
          </span>
        </div>
        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-3 sm:px-4 sm:py-3 flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-3">
          <span className="font-display font-extrabold text-[20px] sm:text-[24px] text-[#008F63] tabular-nums shrink-0 leading-none">
            81%
          </span>
          <span className="text-[11px] sm:text-[12.5px] text-[#5B6073] leading-snug">
            turistas coordina por WhatsApp
          </span>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section id="problema" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24">
      {content}
    </section>
  );
};
