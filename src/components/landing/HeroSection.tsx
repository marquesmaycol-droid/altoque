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
    <section id="inicio" className="py-5 sm:py-9 lg:py-11 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1160px] mx-auto flex flex-col items-center gap-8 sm:gap-10 lg:gap-11">
        {/* Top Copy & CTAs */}
        <div className="flex flex-col items-center text-center max-w-[760px] mx-auto animate-view-enter">
          <h1 className="font-display font-extrabold text-[36px] sm:text-[50px] lg:text-[58px] leading-[1.06] tracking-[-0.03em] text-[#14172B] text-balance mb-4">
            Vende tus tours por WhatsApp, 24/7.
          </h1>

          <p className="text-[17px] sm:text-[19px] leading-[1.5] text-[#5B6073] max-w-[520px] mb-7">
            Cupos reales y reservas al instante. Sin pagos fijos.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5">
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

        {/* Bottom 2D Canva-Pro Storyline */}
        <div className="w-full max-w-[820px] mx-auto animate-view-enter">
          <HeroStoryline initialCupos={initialCupos} />
        </div>
      </div>
    </section>
  );
};
