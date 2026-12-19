import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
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
    <section id="inicio" className="pt-5 pb-8 sm:pt-8 sm:pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1160px] mx-auto flex flex-col gap-6 sm:gap-8">
        {/* Top Copy & CTAs spanning full container width */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-end animate-view-enter">
          <div className="lg:col-span-7">
            <h1 className="font-display font-extrabold text-[36px] sm:text-[48px] lg:text-[54px] leading-[1.05] tracking-[-0.03em] text-[#14172B] text-balance">
              Vende tus tours por WhatsApp, 24/7.
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end lg:text-right gap-4">
            <p className="text-[17px] sm:text-[18.5px] leading-[1.45] text-[#5B6073] max-w-[440px]">
              Cupos reales y reservas al instante. Sin pagos fijos.
            </p>

            <div className="flex flex-wrap items-center lg:justify-end gap-3.5 sm:gap-5">
              <button
                type="button"
                onClick={() => onNavigate('/registro')}
                className="inline-flex items-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[15px] px-6 py-3.5 rounded-full shadow-[0_8px_22px_rgba(70,72,229,0.24)] transition-all duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <span>Empezar gratis</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleDemoClick}
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#14172B] hover:text-[#4648E5] transition-colors px-2 py-2 whitespace-nowrap cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Ver demo</span>
              </button>
            </div>
          </div>
        </div>

        {/* Full-width 2D Canva-Pro Storyline below */}
        <div className="w-full animate-view-enter">
          <HeroStoryline initialCupos={initialCupos} />
        </div>
      </div>
    </section>
  );
};
