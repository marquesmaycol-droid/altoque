import React, { useState } from 'react';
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

  const content = (
    <div className="max-w-[1160px] mx-auto">
      <div className="rounded-[22px] border border-[#EAE8E3] bg-white shadow-[0_14px_38px_rgba(20,23,43,0.06)] overflow-hidden">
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
    <section id="portal" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24">
      {content}
    </section>
  );
};
