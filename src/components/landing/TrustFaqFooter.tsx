import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface TrustFaqFooterProps {
  onNavigate?: (path: string) => void;
}

const FAQS = [
  {
    q: '¿El turista ve mis costos netos?',
    a: 'Nunca. Solo se muestra el precio de venta público; tus tarifas netas y pisos mínimos quedan protegidos en tu bóveda privada.',
  },
  {
    q: '¿Tengo que cambiar de número de WhatsApp?',
    a: 'No. Conectas el mismo WhatsApp Business que ya usas con tus clientes y anuncios.',
  },
  {
    q: '¿Qué métodos de pago acepta para cerrar reservas?',
    a: 'Acepta Yape, Plin, transferencia bancaria y enlaces de pago con tarjeta Visa o Mastercard sin intervención manual.',
  },
  {
    q: '¿Cómo funciona la facturación y el cambio de plan?',
    a: 'En el plan Simbiótico no hay pago fijo mensual. Puedes pasar a Escala Mixto o volver a pausar en un clic según tu temporada.',
  },
  {
    q: '¿Puedo pausar en temporada baja?',
    a: 'Sí, en un clic desde tu portal en Cuenta y Plan, pasando a S/ 0/mes sin penalidades ni permanencia.',
  },
  {
    q: '¿Cómo recibo soporte si tengo una duda o tour especial?',
    a: 'Tienes soporte directo por WhatsApp (+51 993 414 912) y correo (hola@altoque.pe) todos los días.',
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
