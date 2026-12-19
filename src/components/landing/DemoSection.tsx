import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCheck,
  Clock,
  Lock,
  MessageCircle,
  Sparkles,
  TrendingDown,
} from 'lucide-react';

interface DemoSectionProps {
  embedded?: boolean;
}

export const DemoSection: React.FC<DemoSectionProps> = ({ embedded = false }) => {
  const content = (
    <div className="max-w-[1040px] mx-auto space-y-6">
      {/* Compact Header */}
      <div className="text-center max-w-[560px] mx-auto">
        <h2 className="font-display font-extrabold text-[26px] sm:text-[34px] leading-[1.15] tracking-[-0.025em] text-[#14172B]">
          Así responde y vende en WhatsApp
        </h2>
        <p className="text-[14.5px] sm:text-[15.5px] text-[#5B6073] mt-1.5">
          Sin demoras ni errores: del primer mensaje a la reserva confirmada en 3 pasos.
        </p>
      </div>

      {/* Mobile-first 3-Step Visual Sales Flow (Stacks cleanly on phone, 3 columns on desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {/* STEP 1: Tourist asks from Ad */}
        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-[0_4px_16px_rgba(20,23,43,0.03)]">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[11.5px] font-bold">
                1 · Turista escribe
              </span>
              <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#6B7083] tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                11:15 p.m.
              </span>
            </div>

            <div className="bg-[#EFEAE2] rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-[#5B6073]">
                <MessageCircle className="w-3.5 h-3.5 text-[#008F63]" />
                <span>Viene de tu anuncio · Valle Sagrado</span>
              </div>
              <div className="flex justify-end">
                <div className="bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-[13.5px] leading-snug shadow-xs max-w-[92%]">
                  <p className="font-medium">
                    Hola, ¿tienen 2 cupos para Valle Sagrado mañana? ¿Aceptan Yape?
                  </p>
                  <p className="text-[10px] text-[#6B7083] text-right mt-1 inline-flex items-center justify-end gap-1 w-full tabular-nums">
                    23:15 <CheckCheck className="w-3 h-3 text-[#4648E5]" />
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#F1EFEA] text-[12.5px] font-medium text-[#5B6073]">
            <span>Tu equipo descansando</span>
            <span className="text-[#4648E5] font-semibold">altoque activo 24/7</span>
          </div>
        </div>

        {/* Mobile connector */}
        <div className="flex justify-center lg:hidden -my-2">
          <div className="w-7 h-7 rounded-full bg-white border border-[#EAE8E3] flex items-center justify-center text-[#8A8E9E]">
            <ArrowDown className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* STEP 2: Instant Exact Response */}
        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-[0_4px_16px_rgba(20,23,43,0.03)]">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-[11.5px] font-bold">
                <Sparkles className="w-3 h-3" />
                2 · Responde en 8 seg
              </span>
              <span className="text-[11.5px] font-semibold text-[#008F63] tabular-nums">
                Cupo real: 2
              </span>
            </div>

            <div className="bg-[#EFEAE2] rounded-2xl p-3.5">
              <div className="bg-white border border-[#EAE8E3] text-[#14172B] rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-[13px] leading-snug shadow-xs space-y-1.5">
                <p>
                  ¡Sí! Quedan <strong>2 cupos</strong> para mañana (7:30 a.m.). Total 2 pax:{' '}
                  <strong className="text-[#4648E5]">S/ 300</strong>.
                </p>
                <p className="text-[#5B6073] text-[12px]">
                  Incluye recojo, Pisac, buffet y Ollantaytambo. Aceptamos Yape, Plin o tarjeta sin recargo.
                </p>
                <p className="text-[10px] text-[#6B7083] text-right tabular-nums">23:15</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#F1EFEA] text-[12px] font-semibold">
            <span className="inline-flex items-center gap-1 text-[#008F63]">
              <Lock className="w-3.5 h-3.5" /> Costo neto oculto
            </span>
            <span className="text-[#5B6073]">Solo muestra PVP</span>
          </div>
        </div>

        {/* Mobile connector */}
        <div className="flex justify-center lg:hidden -my-2">
          <div className="w-7 h-7 rounded-full bg-white border border-[#EAE8E3] flex items-center justify-center text-[#8A8E9E]">
            <ArrowDown className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* STEP 3: Closed Sale & Stock Updated */}
        <div className="bg-white border border-[#A7F3D0] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-[0_6px_20px_rgba(0,143,99,0.06)]">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#008F63] text-[11.5px] font-bold">
                <Check className="w-3 h-3 stroke-[3]" />
                3 · Reserva cerrada
              </span>
              <span className="text-[11.5px] font-bold text-[#008F63] tabular-nums">
                +S/ 300
              </span>
            </div>

            <div className="bg-[#EFEAE2] rounded-2xl p-3.5 space-y-2.5">
              <div className="flex justify-end">
                <div className="bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-3 py-1.5 text-[12.5px] font-medium shadow-xs">
                  Listo, confirmo los 2 cupos
                </div>
              </div>

              <div className="bg-[#12B981] text-white rounded-xl p-3 shadow-xs">
                <div className="flex items-center gap-1.5 font-bold text-[13px]">
                  <Check className="w-4 h-4 stroke-[2.5] shrink-0" />
                  <span>Reserva confirmada #ATQ-409</span>
                </div>
                <p className="text-[12px] text-white/95 mt-1 leading-snug">
                  Valle Sagrado · 2 pax · Recojo 7:30 a.m.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#ECFDF5] text-[12px] font-semibold">
            <span className="inline-flex items-center gap-1 text-[#B45309]">
              <TrendingDown className="w-3.5 h-3.5" /> Stock: 2 <ArrowRight className="w-3 h-3" /> 0
            </span>
            <span className="text-[#008F63]">Guardada en tu panel</span>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section id="demo" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24">
      {content}
    </section>
  );
};
