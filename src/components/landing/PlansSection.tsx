import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useAltoque } from '../../store/altoqueStore';

interface PlansSectionProps {
  onNavigate: (path: string) => void;
}

export const PlansSection: React.FC<PlansSectionProps> = ({ onNavigate }) => {
  const { state, setPlan, setSeasonMode } = useAltoque();
  const { plan, seasonMode } = state.agency;

  const isLowSeason = seasonMode === 'baja';
  const isSimbiotico = plan === 'simbiotico';

  return (
    <section id="planes" className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <div className="max-w-[820px] mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-display font-extrabold text-[30px] sm:text-[38px] leading-[1.12] tracking-[-0.025em] text-[#14172B] mb-5">
            Planes
          </h2>

          <div className="grid grid-cols-2 w-full max-w-[320px] mx-auto sm:w-auto sm:max-w-none sm:inline-flex items-center p-1 rounded-full bg-[#ECEAE4] border border-[#E2DFD7]">
            <button
              type="button"
              onClick={() => setSeasonMode('alta')}
              className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
                !isLowSeason
                  ? 'bg-white text-[#14172B] shadow-sm'
                  : 'text-[#5B6073] hover:text-[#14172B]'
              }`}
            >
              Temp. alta
            </button>
            <button
              type="button"
              onClick={() => setSeasonMode('baja')}
              className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
                isLowSeason
                  ? 'bg-white text-[#14172B] shadow-sm'
                  : 'text-[#5B6073] hover:text-[#14172B]'
              }`}
            >
              Temp. baja · S/ 0
            </button>
          </div>
        </div>

        {/* 2 Compact Visual Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setPlan('simbiotico')}
            className={`text-left w-full rounded-[22px] p-6 transition-all cursor-pointer border ${
              isSimbiotico
                ? 'bg-white border-[#4648E5] ring-1 ring-[#4648E5]/20 shadow-[0_12px_30px_rgba(70,72,229,0.08)]'
                : 'bg-white border-[#EAE8E3] hover:border-[#C9C6BE]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                    isSimbiotico
                      ? 'bg-[#4648E5] border-[#4648E5] text-white'
                      : 'border-[#C7C9D3] bg-white'
                  }`}
                >
                  {isSimbiotico && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span className="font-display font-bold text-[18px] text-[#14172B]">
                  Simbiótico
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[12px] font-semibold tabular-nums">
                0–14 ventas/mes
              </span>
            </div>

            <p className="font-display font-extrabold text-[32px] text-[#14172B] tracking-tight leading-none tabular-nums">
              S/ 0 / mes
            </p>
            <p className="text-[13.5px] font-medium text-[#5B6073] mt-1.5 mb-4">
              + 20% por reserva cerrada
            </p>

            <div className="flex flex-wrap gap-2 text-[12.5px] font-medium text-[#2F3347]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-[#EAE8E3]">
                <Check className="w-3.5 h-3.5 text-[#008F63]" /> Sin pago fijo
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-[#EAE8E3]">
                <Check className="w-3.5 h-3.5 text-[#008F63]" /> WhatsApp 24/7
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setPlan('escala_mixto')}
            className={`text-left w-full rounded-[22px] p-6 transition-all cursor-pointer border ${
              !isSimbiotico
                ? 'bg-white border-[#4648E5] ring-1 ring-[#4648E5]/20 shadow-[0_12px_30px_rgba(70,72,229,0.08)]'
                : 'bg-white border-[#EAE8E3] hover:border-[#C9C6BE]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                    !isSimbiotico
                      ? 'bg-[#4648E5] border-[#4648E5] text-white'
                      : 'border-[#C7C9D3] bg-white'
                  }`}
                >
                  {!isSimbiotico && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span className="font-display font-bold text-[18px] text-[#14172B]">
                  Escala Mixto
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#008F63] text-[12px] font-semibold tabular-nums">
                {isLowSeason ? 'Pausado S/ 0' : '15+ ventas/mes'}
              </span>
            </div>

            <p className="font-display font-extrabold text-[32px] text-[#14172B] tracking-tight leading-none tabular-nums">
              {isLowSeason ? 'S/ 0 / mes' : 'S/ 199 / mes'}
            </p>
            <p className="text-[13.5px] font-medium text-[#5B6073] mt-1.5 mb-4">
              + 5% por reserva cerrada
            </p>

            <div className="flex flex-wrap gap-2 text-[12.5px] font-medium text-[#2F3347]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-[#EAE8E3]">
                <Check className="w-3.5 h-3.5 text-[#008F63]" /> Menor comisión
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-[#EAE8E3]">
                <Check className="w-3.5 h-3.5 text-[#008F63]" /> Pausable en baja
              </span>
            </div>
          </button>
        </div>

        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('/registro')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[15px] py-3.5 px-8 rounded-full shadow-[0_8px_22px_rgba(70,72,229,0.24)] transition-all cursor-pointer"
          >
            <span>Empezar ahora</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
