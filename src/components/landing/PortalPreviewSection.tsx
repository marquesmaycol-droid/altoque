import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PortalShell } from '../portal/PortalShell';
import { PortalTab } from '../../types/altoque';

interface PortalPreviewSectionProps {
  onNavigate: (path: string) => void;
  embedded?: boolean;
}

export const PortalPreviewSection: React.FC<PortalPreviewSectionProps> = ({
  onNavigate,
  embedded = false,
}) => {
  const [activeTab, setActiveTab] = useState<PortalTab>('hoy');

  const handleOpenFull = () => {
    const map: Record<PortalTab, string> = {
      hoy: '/app',
      reservas: '/app/reservas',
      tours: '/app/tours',
      precios: '/app/precios',
      cupos: '/app/cupos',
      cuenta: '/app/cuenta',
    };
    onNavigate(map[activeTab]);
  };

  const content = (
    <div className="max-w-[1160px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display font-extrabold text-[26px] sm:text-[34px] leading-[1.12] tracking-[-0.025em] text-[#14172B] text-balance">
            Todo tu inventario, precios confidenciales y cupos en un solo panel.
          </h2>
          <p className="text-[15px] text-[#5B6073] mt-1.5">
            Usa el menú lateral del portal para explorar reservas, tours, tarifas privadas y calendario en vivo.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenFull}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4648E5] hover:bg-[#3739C8] text-white text-[13.5px] font-semibold shadow-[0_6px_16px_rgba(70,72,229,0.22)] transition-colors self-start md:self-auto whitespace-nowrap cursor-pointer"
        >
          <span>Abrir portal a pantalla completa</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Clean Interactive Portal Window */}
      <div className="rounded-[24px] border border-[#DFDDD6] bg-white shadow-[0_24px_60px_rgba(20,23,43,0.08)] overflow-hidden">
        <div className="bg-[#F5F4F0] border-b border-[#EAE8E3] px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>

            <div className="flex items-center px-3 py-1 rounded-lg bg-white border border-[#EAE8E3] text-[12px] text-[#5B6073]">
              altoque.pe/app/{activeTab === 'hoy' ? '' : activeTab}
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#008F63]">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            Vista previa interactiva
          </span>
        </div>

        <PortalShell
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onNavigateHome={() => onNavigate('/')}
          embedded
        />
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section id="portal" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24">
      {content}
    </section>
  );
};
