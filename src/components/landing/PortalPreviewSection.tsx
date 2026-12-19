import React from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  EyeOff,
  Home,
  Lock,
  Ticket,
} from 'lucide-react';

interface PortalPreviewSectionProps {
  onNavigate: (path: string) => void;
  embedded?: boolean;
}

export const PortalPreviewSection: React.FC<PortalPreviewSectionProps> = ({
  onNavigate,
  embedded = false,
}) => {
  const content = (
    <div className="max-w-[1040px] mx-auto space-y-6">
      <div className="text-center max-w-[560px] mx-auto">
        <h2 className="font-display font-extrabold text-[26px] sm:text-[34px] leading-[1.15] tracking-[-0.025em] text-[#14172B]">
          Tu panel de agencia, sin enredos
        </h2>
        <p className="text-[14.5px] sm:text-[15.5px] text-[#5B6073] mt-1.5">
          Todo lo que pasa en WhatsApp se ordena aquí automáticamente, pensado para revisarlo desde el celular.
        </p>
      </div>

      {/* Mobile-First 2x2 Visual Showcase of Panel Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 1. Resumen Hoy */}
        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-[0_4px_16px_rgba(20,23,43,0.03)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#4648E5] flex items-center justify-center shrink-0">
                <Home className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display font-bold text-[15.5px] text-[#14172B]">
                  1 · Resumen de hoy
                </h3>
                <p className="text-[12.5px] text-[#5B6073]">Ventas y ganancia al instante</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#008F63] text-[11.5px] font-bold">
              Bot activo
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-[#FAF9F6] border border-[#EAE8E3] p-3">
              <p className="text-[11.5px] text-[#5B6073]">Reservas cerradas</p>
              <p className="font-display font-extrabold text-[22px] text-[#14172B] tabular-nums mt-0.5">
                24 <span className="text-[12px] font-bold text-[#008F63]">+18%</span>
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF9F6] border border-[#EAE8E3] p-3">
              <p className="text-[11.5px] text-[#5B6073]">Ganancia neta</p>
              <p className="font-display font-extrabold text-[22px] text-[#14172B] tabular-nums mt-0.5">
                S/ 1,728
              </p>
            </div>
          </div>
        </div>

        {/* 2. Reservas en vivo */}
        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-[0_4px_16px_rgba(20,23,43,0.03)]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#008F63] flex items-center justify-center shrink-0">
              <Ticket className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-bold text-[15.5px] text-[#14172B]">
                2 · Reservas automáticas
              </h3>
              <p className="text-[12.5px] text-[#5B6073]">Cada chat cerrado entra con su código</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF9F6] border border-[#EAE8E3] px-3 py-2.5">
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#14172B] truncate">
                  #ATQ-409 · Valle Sagrado
                </p>
                <p className="text-[11.5px] text-[#5B6073] tabular-nums">2 pax · Mañana 7:30 a.m.</p>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#008F63] text-[11.5px] font-bold shrink-0">
                <CheckCircle2 className="w-3 h-3" /> S/ 300
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF9F6] border border-[#EAE8E3] px-3 py-2.5">
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#14172B] truncate">
                  #ATQ-408 · Laguna Humantay
                </p>
                <p className="text-[11.5px] text-[#5B6073] tabular-nums">2 pax · Sáb 19 Dic</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-[11.5px] font-bold shrink-0">
                Por pagar
              </span>
            </div>
          </div>
        </div>

        {/* 3. Cupos sin sobreventa */}
        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-[0_4px_16px_rgba(20,23,43,0.03)]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-bold text-[15.5px] text-[#14172B]">
                3 · Cupos en tiempo real
              </h3>
              <p className="text-[12.5px] text-[#5B6073]">Se descuentan solos y evitan sobreventa</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-[#FEF3C7]/60 border border-[#FDE68A] p-2.5">
              <p className="text-[11px] font-semibold text-[#92400E]">Vie 18</p>
              <p className="font-display font-extrabold text-[17px] text-[#B45309] tabular-nums">
                2 cupos
              </p>
            </div>
            <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-2.5">
              <p className="text-[11px] font-semibold text-[#065F46]">Sáb 19</p>
              <p className="font-display font-extrabold text-[17px] text-[#008F63] tabular-nums">
                6 cupos
              </p>
            </div>
            <div className="rounded-xl bg-[#F5F4F0] border border-[#EAE8E3] p-2.5">
              <p className="text-[11px] font-semibold text-[#5B6073]">Dom 20</p>
              <p className="font-display font-bold text-[14px] text-[#5B6073] mt-0.5">
                Pausado
              </p>
            </div>
          </div>
        </div>

        {/* 4. Bóveda de precios privados */}
        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-[0_4px_16px_rgba(20,23,43,0.03)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#F3F4F6] text-[#14172B] flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display font-bold text-[15.5px] text-[#14172B]">
                  4 · Precios confidenciales
                </h3>
                <p className="text-[12.5px] text-[#5B6073]">Tu costo neto nunca sale al chat</p>
              </div>
            </div>
            <EyeOff className="w-4 h-4 text-[#6B7083] shrink-0" />
          </div>

          <div className="rounded-xl bg-[#FAF9F6] border border-[#EAE8E3] p-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold text-[#5B6073]">Ve el turista (PVP)</p>
              <p className="font-display font-extrabold text-[18px] text-[#4648E5] tabular-nums">
                S/ 150 / pax
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-semibold text-[#5B6073]">Solo ves tú (Neto)</p>
              <p className="font-display font-bold text-[16px] text-[#14172B] tracking-widest">
                S/ •••
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Single Clean Action to Open Full Portal */}
      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={() => onNavigate('/app')}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#4648E5] hover:bg-[#3739C8] text-white text-[14.5px] font-semibold shadow-[0_8px_22px_rgba(70,72,229,0.22)] transition-colors cursor-pointer"
        >
          <span>Abrir panel interactivo completo</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section id="portal" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24">
      {content}
    </section>
  );
};
