import React from 'react';
import { ArrowDown, ArrowRight, CheckCircle2, Lock, Play, Zap } from 'lucide-react';
import { useAltoque } from '../../store/altoqueStore';
import { HeroStoryline } from './HeroStoryline';

interface HeroSectionProps {
  onNavigate: (path: string) => void;
  onScrollToDemo?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onScrollToDemo }) => {
  const { state } = useAltoque();
  const day18 = state.calendarDec2026[18];
  const initialCupos = day18?.blocked ? 0 : day18?.spots ?? 2;

  const handleDemoClick = () => {
    if (onScrollToDemo) {
      onScrollToDemo();
      return;
    }
    onNavigate('/demo');
  };

  const scrollToStory = () => {
    document.getElementById('historia')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* SECTION 1: Clean Visual Hero (What altoque is, at a glance) */}
      <section
        id="inicio"
        className="relative overflow-hidden py-8 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8"
      >
        {/* Soft ambient background depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(65% 55% at 50% 30%, rgba(70, 72, 229, 0.09) 0%, rgba(16, 185, 129, 0.05) 48%, rgba(250, 249, 246, 0) 100%)',
          }}
        />

        <div className="max-w-[980px] mx-auto flex flex-col items-center text-center animate-view-enter">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white border border-[#EAE8E3] shadow-[0_2px_10px_rgba(20,23,43,0.04)] text-[11.5px] sm:text-[12.5px] font-semibold text-[#14172B] mb-4 sm:mb-5">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse shrink-0" />
            <span>Asistente WhatsApp para agencias de tours</span>
          </div>

          <h1 className="font-display font-extrabold text-[36px] sm:text-[54px] lg:text-[64px] leading-[1.03] tracking-[-0.035em] text-[#14172B] text-balance max-w-[820px] mb-3.5 sm:mb-4">
            Vende tus tours por WhatsApp, 24/7.
          </h1>

          <p className="text-[16px] sm:text-[20px] leading-[1.45] text-[#5B6073] max-w-[560px] mb-6 sm:mb-8">
            Cupos reales y reservas al instante. Sin pagos fijos.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-7 sm:mb-10">
            <button
              type="button"
              onClick={() => onNavigate('/registro')}
              className="inline-flex items-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] border border-transparent text-white font-semibold text-[15px] px-6 py-3.5 rounded-full shadow-[0_10px_24px_rgba(70,72,229,0.26)] transition-all duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <span>Empezar gratis</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleDemoClick}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF9F6] border border-[#EAE8E3] hover:border-[#4648E5]/35 text-[15px] font-semibold text-[#14172B] hover:text-[#4648E5] shadow-[0_2px_10px_rgba(20,23,43,0.04)] transition-all px-5 py-3.5 rounded-full whitespace-nowrap cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Ver demo</span>
            </button>
          </div>

          {/* Visual 3-Pill Strip (Minimal text, icon-first) */}
          <div className="w-full max-w-[860px] grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 mb-5 sm:mb-7">
            <div className="bg-white/95 border border-[#EAE8E3] rounded-2xl px-4 py-2.5 sm:py-3.5 flex items-center gap-3 text-left shadow-[0_4px_16px_rgba(20,23,43,0.03)]">
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#EEF2FF] text-[#4648E5] flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-[#14172B] leading-tight">Responde en 8 seg</p>
                <p className="text-[12px] text-[#5B6073] truncate">24/7 en tu WhatsApp</p>
              </div>
            </div>

            <div className="bg-white/95 border border-[#EAE8E3] rounded-2xl px-4 py-2.5 sm:py-3.5 flex items-center gap-3 text-left shadow-[0_4px_16px_rgba(20,23,43,0.03)]">
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#ECFDF5] text-[#008F63] flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-[#14172B] leading-tight">Neto siempre oculto</p>
                <p className="text-[12px] text-[#5B6073] truncate">Solo precio público</p>
              </div>
            </div>

            <div className="bg-white/95 border border-[#EAE8E3] rounded-2xl px-4 py-2.5 sm:py-3.5 flex items-center gap-3 text-left shadow-[0_4px_16px_rgba(20,23,43,0.03)]">
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-[#14172B] leading-tight">0% sobreventa</p>
                <p className="text-[12px] text-[#5B6073] truncate">Cupos al instante</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToStory}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5B6073] hover:text-[#4648E5] transition-colors cursor-pointer py-2.5 px-3 rounded-full touch-manipulation"
          >
            <span>Mira cómo vende mientras duermes</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </section>

      {/* SECTION 2: Dedicated Visual Storyline / Video Section */}
      <section
        id="historia"
        className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-20"
      >
        <div className="max-w-[920px] mx-auto space-y-6">
          <div className="text-center space-y-1.5">
            <h2 className="font-display font-extrabold text-[24px] sm:text-[32px] leading-[1.12] tracking-[-0.025em] text-[#14172B]">
              Así funciona en un caso real
            </h2>
            <p className="text-[14.5px] sm:text-[16px] text-[#5B6073]">
              Un turista escribe a las 11:30 p.m. y tú despiertas con la venta cerrada.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[40px] opacity-75 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 30% 40%, rgba(70, 72, 229, 0.14), transparent 60%), radial-gradient(circle at 75% 60%, rgba(16, 185, 129, 0.12), transparent 60%)',
              }}
            />
            <div className="p-1 sm:p-2.5 rounded-[28px] sm:rounded-[34px] bg-white/85 backdrop-blur-sm border border-[#EAE8E3] shadow-[0_26px_64px_-16px_rgba(20,23,43,0.14)]">
              <HeroStoryline initialCupos={initialCupos} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
