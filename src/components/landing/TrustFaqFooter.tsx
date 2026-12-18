import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface TrustFaqFooterProps {
  onNavigate?: (path: string) => void;
}

const FAQS = [
  {
    q: '¿El turista puede ver mi costo neto o mi piso mínimo?',
    a: 'Nunca. Tus costos netos, márgenes y pisos mínimos permanecen privados en la bóveda de Precios confidenciales. El bot solo muestra el precio de venta público.',
  },
  {
    q: '¿Qué pasa en temporada baja si estoy en Escala Mixto?',
    a: 'Puedes pausar la cuota fija mensual en un clic o pasar al plan Simbiótico (S/ 0 fijo) sin penalidades.',
  },
  {
    q: '¿Tengo que cambiar mi número actual de WhatsApp?',
    a: 'No. Conectas el mismo número de WhatsApp Business que ya usas; tus conversaciones y clientes siguen siendo tuyos.',
  },
  {
    q: '¿Cómo cobra la agencia al turista (Yape, Plin, tarjeta)?',
    a: 'El bot envía tus cuentas o enlace de pago directamente y registra la reserva en tu portal como Confirmada o Por pagar.',
  },
  {
    q: '¿Cuánto demora activar mi agencia?',
    a: 'Menos de 5 minutos. Completas los datos de tu agencia, eliges tu plan y conectas tu WhatsApp.',
  },
];

export const TrustFaqSection: React.FC<TrustFaqFooterProps> = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24"
    >
      <div className="max-w-[760px] mx-auto">
        <h3 className="font-display font-extrabold text-[24px] sm:text-[28px] text-[#14172B] text-center mb-6 sm:mb-8">
          Preguntas frecuentes
        </h3>
        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-[#EAE8E3] rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display font-bold text-[15px] sm:text-[15.5px] text-[#14172B]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5B6073] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#4648E5]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-[14px] sm:text-[14.5px] leading-relaxed text-[#5B6073] border-t border-[#F5F4F0] pt-3">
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
