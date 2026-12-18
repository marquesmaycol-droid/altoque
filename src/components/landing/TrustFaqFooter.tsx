import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface TrustFaqFooterProps {
  onNavigate?: (path: string) => void;
}

const FAQS = [
  {
    q: '¿El turista ve mis costos netos?',
    a: 'Nunca. Solo se muestra el precio de venta público.',
  },
  {
    q: '¿Cambio de número de WhatsApp?',
    a: 'No. Conectas el mismo número que ya usas.',
  },
  {
    q: '¿Puedo pausar en temporada baja?',
    a: 'Sí, en un clic y sin penalidades.',
  },
];

export const TrustFaqSection: React.FC<TrustFaqFooterProps> = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24"
    >
      <div className="max-w-[680px] mx-auto">
        <h3 className="font-display font-extrabold text-[22px] text-[#14172B] text-center mb-5">
          Dudas rápidas
        </h3>
        <div className="space-y-2.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-[#EAE8E3] rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display font-bold text-[14.5px] text-[#14172B]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5B6073] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#4648E5]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-[13.5px] text-[#5B6073] border-t border-[#F5F4F0] pt-2.5">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
