import React from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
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

  const handleStart = () => {
    onNavigate('/registro');
  };

  return (
    <section id="planes" className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <div className="max-w-[1160px] mx-auto">
        {/* Mobile Quick Jump Strip */}
        <div className="md:hidden flex items-center justify-center gap-1.5 mb-5">
          {[
            { id: 'planes', label: 'Planes' },
            { id: 'comparativa', label: 'Comparativa' },
            { id: 'faq', label: 'Preguntas frecuentes' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="px-3 py-1.5 rounded-full bg-white border border-[#EAE8E3] text-[12px] font-semibold text-[#373B4E] active:bg-[#EEF2FF] active:text-[#4648E5] cursor-pointer touch-manipulation"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Heading + Season Toggle matching Image 3 */}
        <div className="text-center max-w-[760px] mx-auto mb-10">
          <h2 className="font-display font-extrabold text-[32px] sm:text-[42px] leading-[1.12] tracking-[-0.025em] text-[#14172B] text-balance mb-6">
            Solo pagas cuando cierras una reserva.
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

        {/* 2-Column Layout matching Image 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column Stacked */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Card 1: Simbiótico */}
            <button
              type="button"
              onClick={() => handleSelectPlan('simbiotico')}
              className={`text-left w-full rounded-[22px] p-6 transition-all cursor-pointer border ${
                isSimbiotico
                  ? 'bg-white border-[#4648E5] ring-1 ring-[#4648E5]/20 shadow-[0_12px_30px_rgba(70,72,229,0.08)]'
                  : 'bg-white border-[#EAE8E3] hover:border-[#C9C6BE]'
              }`}
            >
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
              <p className="text-[13.5px] text-[#5B6073] mt-1.5 mb-4">
                + 20% del beneficio del tour
              </p>

              <ul className="space-y-2 text-[13.5px] text-[#2F3347]">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#14172B] shrink-0" />
                  <span>Sin cuota de entrada</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#14172B] shrink-0" />
                  <span>WhatsApp activo 24/7</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#14172B] shrink-0" />
                  <span>Cupos y reservas automatizados</span>
                </li>
              </ul>
            </button>

            {/* Card 2: Escala Mixto */}
            <button
              type="button"
              onClick={() => handleSelectPlan('escala_mixto')}
              className={`text-left w-full rounded-[22px] p-6 transition-all cursor-pointer border ${
                !isSimbiotico
                  ? 'bg-white border-[#4648E5] ring-1 ring-[#4648E5]/20 shadow-[0_12px_30px_rgba(70,72,229,0.08)]'
                  : 'bg-white border-[#EAE8E3] hover:border-[#C9C6BE]'
              }`}
            >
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
                  {isLowSeason ? 'Pausable S/ 0' : '15+ ventas · -79%'}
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
              <p className="text-[13.5px] text-[#5B6073] mt-1.5 mb-4">
                + 5% del beneficio del tour
              </p>

              <ul className="space-y-2 text-[13.5px] text-[#2F3347]">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#14172B] shrink-0" />
                  <span>Ideal para agencias en crecimiento</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#14172B] shrink-0" />
                  <span>Bóveda de precios confidenciales</span>
                </li>
              </ul>
            </button>

            {/* Micro-Card: Motor híbrido 85 / 15 */}
            <div className="bg-white border border-[#EAE8E3] rounded-[20px] p-5 shadow-[0_6px_18px_rgba(20,23,43,0.03)]">
              <p className="font-display font-bold text-[14.5px] text-[#14172B] mb-3">
                Motor híbrido 85 / 15
              </p>
              <div className="h-2.5 w-full rounded-full overflow-hidden flex gap-1 bg-[#F1EFEA] mb-2.5">
                <div className="h-full bg-[#10B981] rounded-l-full" style={{ width: '85%' }} />
                <div className="h-full bg-[#F23F5E] rounded-r-full" style={{ width: '15%' }} />
              </div>
              <div className="flex items-center justify-between text-[12px] font-medium tabular-nums">
                <span className="text-[#008F63]">85% Determinista (precios y cupos)</span>
                <span className="text-[#F23F5E]">15% IA Táctica (dudas)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Comparativa rápida */}
          <div id="comparativa" className="lg:col-span-7 bg-white border border-[#EAE8E3] rounded-[24px] p-5 sm:p-8 shadow-[0_12px_36px_rgba(20,23,43,0.05)] flex flex-col justify-between scroll-mt-20">
            <div>
              <h3 className="font-display font-bold text-[22px] text-[#14172B]">
                Comparativa rápida
              </h3>
              <p className="text-[14px] text-[#5B6073] mt-1 mb-6">
                Altoque frente a otras opciones para tu agencia.
              </p>

              {/* 4-Column Comparison Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#EAE8E3]">
                      <th className="py-3 pr-3 text-[13px] font-semibold text-[#5B6073] w-[34%]" />
                      <th className="py-3 px-4 text-center text-[13.5px] font-bold text-[#4648E5] bg-[#EEF2FF] rounded-t-xl w-[22%]">
                        altoque
                      </th>
                      <th className="py-3 px-3 text-center text-[13.5px] font-bold text-[#14172B] w-[22%]">
                        OTAs
                      </th>
                      <th className="py-3 pl-3 text-center text-[13.5px] font-bold text-[#14172B] w-[22%]">
                        Bots fijos
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1EFEA] text-[13.5px]">
                    <tr>
                      <td className="py-3.5 pr-3 font-medium text-[#2F3347]">Cuota fija</td>
                      <td className="py-3.5 px-4 text-center font-bold text-[#008F63] bg-[#EEF2FF] tabular-nums">
                        {isLowSeason
                          ? 'S/ 0'
                          : isSimbiotico
                          ? 'S/ 0'
                          : 'S/ 199'}
                      </td>
                      <td className="py-3.5 px-3 text-center font-medium text-[#14172B] tabular-nums">
                        S/ 0
                      </td>
                      <td className="py-3.5 pl-3 text-center font-medium text-[#14172B] tabular-nums">
                        S/ 108–590
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3.5 pr-3 font-medium text-[#2F3347]">Por reserva</td>
                      <td className="py-3.5 px-4 text-center font-bold text-[#4648E5] bg-[#EEF2FF] tabular-nums">
                        {isSimbiotico ? '~6%' : '~1.5%'}
                      </td>
                      <td className="py-3.5 px-3 text-center font-semibold text-[#F23F5E] tabular-nums">
                        20–35%
                      </td>
                      <td className="py-3.5 pl-3 text-center text-[#5B6073]">—</td>
                    </tr>

                    <tr>
                      <td className="py-3.5 pr-3 font-medium text-[#2F3347]">Cupos y tours</td>
                      <td className="py-3.5 px-4 text-center bg-[#EEF2FF]">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#008F63]">
                          <Check className="w-4 h-4" /> Sí
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="inline-flex items-center gap-1 font-medium text-[#008F63]">
                          <Check className="w-4 h-4" /> Sí
                        </span>
                      </td>
                      <td className="py-3.5 pl-3 text-center">
                        <span className="inline-flex items-center gap-1 font-medium text-[#8A8E9E]">
                          <X className="w-4 h-4" /> No
                        </span>
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3.5 pr-3 font-medium text-[#2F3347]">Sin programar</td>
                      <td className="py-3.5 px-4 text-center bg-[#EEF2FF]">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#008F63]">
                          <Check className="w-4 h-4" /> Sí
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="inline-flex items-center gap-1 font-medium text-[#008F63]">
                          <Check className="w-4 h-4" /> Sí
                        </span>
                      </td>
                      <td className="py-3.5 pl-3 text-center font-medium text-[#5B6073]">
                        Parcial
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3.5 pr-3 font-medium text-[#2F3347]">Cliente tuyo</td>
                      <td className="py-3.5 px-4 text-center bg-[#EEF2FF] rounded-b-xl">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#008F63]">
                          <Check className="w-4 h-4" /> Sí
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="inline-flex items-center gap-1 font-medium text-[#8A8E9E]">
                          <X className="w-4 h-4" /> No
                        </span>
                      </td>
                      <td className="py-3.5 pl-3 text-center">
                        <span className="inline-flex items-center gap-1 font-medium text-[#008F63]">
                          <Check className="w-4 h-4" /> Sí
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bottom Emerald Callout + Primary CTA */}
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] px-5 py-4 text-center">
                <p className="font-display font-bold text-[17px] sm:text-[19px] text-[#008F63] tabular-nums">
                  {isSimbiotico
                    ? 'Tour de S/ 300: pagas S/ 18 con altoque'
                    : 'Tour de S/ 300: pagas S/ 4.50 + fijo S/ 199/mes'}
                </p>
                <p className="text-[13px] text-[#2F6853] mt-0.5 tabular-nums">
                  vs. S/ 90 por reserva en OTAs (30%)
                </p>
              </div>

              <button
                type="button"
                onClick={handleStart}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[15px] py-3.5 px-6 rounded-xl shadow-[0_8px_22px_rgba(70,72,229,0.28)] transition-all cursor-pointer"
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
        </div>
      </div>
    </section>
  );
};
