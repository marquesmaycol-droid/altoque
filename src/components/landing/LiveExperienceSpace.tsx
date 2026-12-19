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
    <section className="py-5 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1040px] mx-auto">
        {/* Clean, Mobile-First 2-Tab Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 sm:mb-8">
          <div className="grid grid-cols-2 w-full sm:w-auto sm:inline-flex items-center p-1 rounded-full bg-[#ECEAE4] border border-[#E2DFD7]">
            <button
              type="button"
              onClick={() => onNavigate('/demo')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-2 rounded-full text-[13px] sm:text-[13.5px] font-semibold transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
                activeTab === 'whatsapp'
                  ? 'bg-white text-[#14172B] shadow-sm'
                  : 'text-[#5B6073] hover:text-[#14172B]'
              }`}
            >
              <MessageCircle className="w-4 h-4 text-[#008F63] shrink-0" />
              <span>Flujo WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/portal')}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-2 rounded-full text-[13px] sm:text-[13.5px] font-semibold transition-all cursor-pointer whitespace-nowrap touch-manipulation ${
                activeTab === 'portal'
                  ? 'bg-white text-[#14172B] shadow-sm'
                  : 'text-[#5B6073] hover:text-[#14172B]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-[#4648E5] shrink-0" />
              <span>Cómo es el panel</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/registro')}
            className="hidden sm:inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#4648E5] hover:text-[#3739C8] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Activar en mi agencia</span>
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
