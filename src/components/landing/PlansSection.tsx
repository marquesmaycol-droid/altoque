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

  const handleSelectPlan = (chosen: 'simbiotico' | 'escala_mixto') => {
    setPlan(chosen);
  };

  return (
    <section id="planes" className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <div className="max-w-[920px] mx-auto">
        <div className="text-center max-w-[680px] mx-auto mb-8 sm:mb-10">
          <h2 className="font-display font-extrabold text-[30px] sm:text-[40px] leading-[1.12] tracking-[-0.025em] text-[#14172B] text-balance mb-5">
            Elige tu plan para empezar
          </h2>

          <div className="grid grid-cols-2 w-full max-w-[360px] mx-auto sm:w-auto sm:max-w-none sm:inline-flex items-center p-1 rounded-full bg-[#ECEAE4] border border-[#E2DFD7]">
            <button
              type="button"
              onClick={() => setSeasonMode('alta')}
              className={`px-3 sm:px-5 py-2 rounded-full text-[12.5px] sm:text-[13.5px] font-semibold transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
                !isLowSeason
                  ? 'bg-white text-[#14172B] shadow-sm'
                  : 'text-[#5B6073] hover:text-[#14172B]'
              }`}
            >
              Temporada alta
            </button>
            <button
              type="button"
              onClick={() => setSeasonMode('baja')}
              className={`px-3 sm:px-5 py-2 rounded-full text-[12.5px] sm:text-[13.5px] font-semibold transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
                isLowSeason
                  ? 'bg-white text-[#14172B] shadow-sm'
                  : 'text-[#5B6073] hover:text-[#14172B]'
              }`}
            >
              <span className="sm:hidden">Baja · S/ 0</span>
              <span className="hidden sm:inline">Temporada baja · S/ 0</span>
            </button>
          </div>
        </div>

        {/* Clean 2-Plan Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1: Simbiótico */}
          <button
            type="button"
            onClick={() => handleSelectPlan('simbiotico')}
            className={`text-left w-full rounded-[22px] p-6 transition-all cursor-pointer border flex flex-col justify-between ${
              isSimbiotico
                ? 'bg-white border-[#4648E5] ring-1 ring-[#4648E5]/20 shadow-[0_12px_30px_rgba(70,72,229,0.08)]'
                : 'bg-white border-[#EAE8E3] hover:border-[#C9C6BE]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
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
                <span className="px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[12px] font-semibold tabular-nums whitespace-nowrap">
                  0–14 ventas / mes
                </span>
              </div>

              <p className="font-display font-extrabold text-[30px] text-[#14172B] tracking-tight leading-none tabular-nums">
                S/ 0 fijo
              </p>
              <p className="text-[13.5px] text-[#5B6073] mt-1.5 mb-5">
                + 20% del beneficio del tour
              </p>

              <ul className="space-y-2.5 text-[13.5px] text-[#2F3347]">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#008F63] shrink-0" />
                  <span>Sin cuota mensual de entrada</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#008F63] shrink-0" />
                  <span>WhatsApp activo 24/7 con tu número</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#008F63] shrink-0" />
                  <span>Cupos y reservas automatizados</span>
                </li>
              </ul>
            </div>
          </button>

          {/* Card 2: Escala Mixto */}
          <button
            type="button"
            onClick={() => handleSelectPlan('escala_mixto')}
            className={`text-left w-full rounded-[22px] p-6 transition-all cursor-pointer border flex flex-col justify-between ${
              !isSimbiotico
                ? 'bg-white border-[#4648E5] ring-1 ring-[#4648E5]/20 shadow-[0_12px_30px_rgba(70,72,229,0.08)]'
                : 'bg-white border-[#EAE8E3] hover:border-[#C9C6BE]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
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
                <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#008F63] text-[12px] font-semibold tabular-nums whitespace-nowrap">
                  {isLowSeason ? 'Pausable S/ 0' : '15+ ventas / mes'}
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <p className="font-display font-extrabold text-[30px] text-[#14172B] tracking-tight leading-none tabular-nums">
                  {isLowSeason ? 'S/ 0 / mes' : 'S/ 199 / mes'}
                </p>
                {isLowSeason && (
                  <span className="text-[12px] font-semibold text-[#008F63]">
                    Pausable sin penalidad
                  </span>
                )}
              </div>
              <p className="text-[13.5px] text-[#5B6073] mt-1.5 mb-5">
                + 5% del beneficio del tour
              </p>

              <ul className="space-y-2.5 text-[13.5px] text-[#2F3347]">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#008F63] shrink-0" />
                  <span>Todo lo del plan Simbiótico</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#008F63] shrink-0" />
                  <span>Bóveda de precios confidenciales</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#008F63] shrink-0" />
                  <span>Cambia o pausa en temporada baja</span>
                </li>
              </ul>
            </div>
          </button>
        </div>

        {/* Single Direct CTA */}
        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('/registro')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[15px] py-3.5 px-8 rounded-full shadow-[0_8px_22px_rgba(70,72,229,0.24)] transition-all cursor-pointer"
          >
            <span>
              {isSimbiotico
                ? 'Empezar con S/ 0 fijo'
                : isLowSeason
                ? 'Empezar con Escala Mixto (S/ 0 temp. baja)'
                : 'Empezar con Escala Mixto'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
