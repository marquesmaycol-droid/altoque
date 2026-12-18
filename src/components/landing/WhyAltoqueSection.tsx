import React, { useEffect, useState } from 'react';
import { ArrowRight, Cpu, Flame } from 'lucide-react';
import { ProblemSection } from './ProblemSection';
import { HowItWorksSection } from './HowItWorksSection';

interface WhyAltoqueSectionProps {
  initialTab?: 'problema' | 'solucion';
  onNavigate: (path: string) => void;
}

export const WhyAltoqueSection: React.FC<WhyAltoqueSectionProps> = ({
  initialTab = 'problema',
  onNavigate,
}) => {
  const [tab, setTab] = useState<'problema' | 'solucion'>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70">
      <div className="max-w-[1160px] mx-auto">
        {/* Top Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="grid grid-cols-2 w-full sm:w-auto sm:inline-flex items-center p-1 rounded-full bg-[#ECEAE4] border border-[#E2DFD7]">
            <button
              type="button"
              onClick={() => setTab('problema')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 rounded-full text-[12.5px] sm:text-[13.5px] font-semibold transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
                tab === 'problema'
                  ? 'bg-white text-[#14172B] shadow-sm'
                  : 'text-[#5B6073] hover:text-[#14172B]'
              }`}
            >
              <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F23F5E] shrink-0" />
              <span className="sm:hidden">El problema</span>
              <span className="hidden sm:inline">El problema real</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('solucion')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 rounded-full text-[12.5px] sm:text-[13.5px] font-semibold transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
                tab === 'solucion'
                  ? 'bg-white text-[#14172B] shadow-sm'
                  : 'text-[#5B6073] hover:text-[#14172B]'
              }`}
            >
              <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#4648E5] shrink-0" />
              <span className="sm:hidden">Cómo funciona</span>
              <span className="hidden sm:inline">Cómo funciona (85/15)</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/demo')}
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#4648E5] hover:text-[#3739C8] transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            <span>Pruébalo en el simulador en vivo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {tab === 'problema' ? <ProblemSection embedded /> : <HowItWorksSection embedded />}
      </div>
    </section>
  );
};
