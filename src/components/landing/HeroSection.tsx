import React from 'react';
import { ArrowRight, CheckCircle2, Lock, Play, Zap } from 'lucide-react';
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

  return (
    <section id="inicio" className="relative overflow-hidden pt-6 pb-10 sm:pt-10 sm:pb-14 px-4 sm:px-6 lg:px-8">
      {/* Soft ambient background depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[640px] -z-10"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 18%, rgba(70, 72, 229, 0.08) 0%, rgba(16, 185, 129, 0.05) 48%, rgba(250, 249, 246, 0) 100%)',
        }}
      />

      <div className="max-w-[1160px] mx-auto flex flex-col items-center gap-8 sm:gap-10">
        {/* Centered Editorial Copy & CTAs */}
        <div className="flex flex-col items-center text-center max-w-[780px] mx-auto animate-view-enter">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EAE8E3] shadow-[0_2px_10px_rgba(20,23,43,0.04)] text-[12.5px] font-semibold text-[#14172B] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>Reservas automáticas por WhatsApp</span>
          </div>

          <h1 className="font-display font-extrabold text-[36px] sm:text-[50px] lg:text-[58px] leading-[1.05] tracking-[-0.032em] text-[#14172B] text-balance mb-4">
            Vende tus tours por WhatsApp, 24/7.
          </h1>

          <p className="text-[17px] sm:text-[19px] leading-[1.5] text-[#5B6073] max-w-[540px] mb-7">
            Cupos reales y reservas al instante. Sin pagos fijos.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/registro')}
              className="inline-flex items-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[15px] px-6 py-3.5 rounded-full shadow-[0_10px_24px_rgba(70,72,229,0.26)] transition-all duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer"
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
        </div>

        {/* Framed Storyline Showcase + Compact Proof Strip */}
        <div className="w-full max-w-[980px] mx-auto space-y-4 animate-view-enter">
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[40px] opacity-75 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 30% 40%, rgba(70, 72, 229, 0.14), transparent 60%), radial-gradient(circle at 75% 60%, rgba(16, 185, 129, 0.12), transparent 60%)',
              }}
            />
            <div className="p-2 sm:p-2.5 rounded-[34px] bg-white/80 backdrop-blur-sm border border-[#EAE8E3] shadow-[0_26px_64px_-16px_rgba(20,23,43,0.14)]">
              <HeroStoryline initialCupos={initialCupos} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white/90 border border-[#EAE8E3] rounded-2xl px-4 py-3 flex items-center gap-3 shadow-[0_2px_10px_rgba(20,23,43,0.03)]">
              <span className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#4648E5] flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#14172B] leading-tight">Responde en 8 seg</p>
                <p className="text-[12px] text-[#5B6073] truncate">Atención automática 24/7</p>
              </div>
            </div>

            <div className="bg-white/90 border border-[#EAE8E3] rounded-2xl px-4 py-3 flex items-center gap-3 shadow-[0_2px_10px_rgba(20,23,43,0.03)]">
              <span className="w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#008F63] flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#14172B] leading-tight">Neto siempre oculto</p>
                <p className="text-[12px] text-[#5B6073] truncate">Solo precio público al turista</p>
              </div>
            </div>

            <div className="bg-white/90 border border-[#EAE8E3] rounded-2xl px-4 py-3 flex items-center gap-3 shadow-[0_2px_10px_rgba(20,23,43,0.03)]">
              <span className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#14172B] leading-tight">0% sobreventa</p>
                <p className="text-[12px] text-[#5B6073] truncate">Cupos descontados al instante</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
