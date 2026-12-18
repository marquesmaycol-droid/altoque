import React from 'react';
import { ArrowRight, LayoutDashboard, MessageCircle } from 'lucide-react';
import { DemoSection } from './DemoSection';
import { PortalPreviewSection } from './PortalPreviewSection';

interface LiveExperienceSpaceProps {
  activeTab: 'whatsapp' | 'portal';
  onNavigate: (path: string) => void;
}

export const LiveExperienceSpace: React.FC<LiveExperienceSpaceProps> = ({
  activeTab,
  onNavigate,
}) => {
  return (
    <section className="py-6 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1160px] mx-auto">
        {/* Top Switcher Bar synced with URL (/demo <-> /portal) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8 pb-4 sm:pb-5 border-b border-[#EAE8E3]/80">
          <div className="grid grid-cols-2 w-full sm:w-auto sm:inline-flex items-center p-1 rounded-full bg-[#ECEAE4] border border-[#E2DFD7]">
            <button
              type="button"
              onClick={() => onNavigate('/demo')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 rounded-full text-[12.5px] sm:text-[13.5px] font-semibold transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
                activeTab === 'whatsapp'
                  ? 'bg-white text-[#14172B] shadow-sm'
                  : 'text-[#5B6073] hover:text-[#14172B]'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#008F63] shrink-0" />
              <span className="sm:hidden">Chat WhatsApp</span>
              <span className="hidden sm:inline">Simulador WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/portal')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 rounded-full text-[12.5px] sm:text-[13.5px] font-semibold transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
                activeTab === 'portal'
                  ? 'bg-white text-[#14172B] shadow-sm'
                  : 'text-[#5B6073] hover:text-[#14172B]'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#4648E5] shrink-0" />
              <span>Portal de agencia</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/planes')}
            className="hidden sm:inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#4648E5] hover:text-[#3739C8] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Ver planes desde S/ 0 fijo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {activeTab === 'whatsapp' ? (
          <DemoSection embedded />
        ) : (
          <PortalPreviewSection onNavigate={onNavigate} embedded />
        )}
      </div>
    </section>
  );
};
