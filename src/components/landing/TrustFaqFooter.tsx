import React, { useState } from 'react';
import { Award, ChevronDown, Landmark, Users } from 'lucide-react';

interface TrustFaqFooterProps {
  onNavigate: (path: string) => void;
}

const FAQS = [
  {
    q: '¿El turista puede ver mi costo neto o mi piso mínimo?',
    a: 'Nunca. Toda tu estructura de costos netos, márgenes y pisos mínimos vive cifrada en la bóveda de Precios confidenciales bajo la Ley 29733. El motor determinista solo expone el PVP público.',
  },
  {
    q: '¿Qué pasa en temporada baja si estoy en Escala Mixto?',
    a: 'Puedes pausar la cuota fija mensual en un clic o regresar automáticamente al plan Simbiótico (S/ 0 fijo) sin penalidades ni contratos forzosos.',
  },
  {
    q: '¿Tengo que cambiar mi número actual de WhatsApp?',
    a: 'No. Conectas el mismo número de WhatsApp Business que ya usas en tus anuncios de Meta y TikTok; todas las conversaciones y clientes siguen siendo 100% tuyos.',
  },
  {
    q: '¿Cómo cobra la agencia al turista (Yape, Plin, tarjeta)?',
    a: 'El bot envía tus cuentas o enlace de pago directamente y registra la reserva como Confirmada o Por pagar en tu portal para que tú mantengas el control total del flujo de caja.',
  },
  {
    q: '¿Cuánto demora activar mi agencia en el piloto Cusco?',
    a: 'Menos de 5 minutos. Completas tu RUC en 4 pasos, subes tu PDF o itinerario y el bot queda listo para responder cupos reales 24/7.',
  },
];

export const TrustFaqSection: React.FC<TrustFaqFooterProps> = ({ onNavigate }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-[#EAE8E3]/70 scroll-mt-24">
        <div className="max-w-[1160px] mx-auto space-y-14">
          {/* Validation Strip */}
          <div className="bg-white border border-[#EAE8E3] rounded-3xl p-6 sm:p-10 shadow-[0_10px_30px_rgba(20,23,43,0.03)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-semibold text-[#4648E5] mb-2">
                  Validado en campo · Cusco
                </p>
                <h2 className="font-display font-extrabold text-[28px] sm:text-[34px] leading-tight tracking-[-0.02em] text-[#14172B] mb-3">
                  Construido junto a operadoras reales del centro histórico.
                </h2>
                <p className="text-[15px] text-[#5B6073]">
                  Respaldo institucional de incubación y validación tecnológica en Cusco y Perú.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-[#FAF9F6] border border-[#EAE8E3] p-5">
                  <p className="font-display font-extrabold text-[32px] text-[#14172B] tabular-nums">
                    30
                  </p>
                  <p className="text-[13px] font-medium text-[#5B6073] mt-1">
                    agencias encuestadas presencialmente en Cusco
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FAF9F6] border border-[#EAE8E3] p-5">
                  <p className="font-display font-extrabold text-[32px] text-[#4648E5] tabular-nums">
                    +70%
                  </p>
                  <p className="text-[13px] font-medium text-[#5B6073] mt-1">
                    confirmó pérdida de ventas por demora nocturna y hora pico
                  </p>
                </div>
                <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-5">
                  <p className="font-display font-extrabold text-[32px] text-[#008F63] tabular-nums">
                    5 pilotos
                  </p>
                  <p className="text-[13px] font-medium text-[#2F6853] mt-1">
                    iniciando operación en vivo en enero 2026
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F1EFEA] flex flex-wrap items-center justify-between gap-4 text-[13.5px] font-semibold text-[#5B6073]">
              <div className="flex flex-wrap items-center gap-6">
                <span className="inline-flex items-center gap-2 text-[#14172B]">
                  <Users className="w-4 h-4 text-[#4648E5]" />
                  Paqarina Wasi · UNSAAC
                </span>
                <span className="inline-flex items-center gap-2 text-[#14172B]">
                  <Award className="w-4 h-4 text-[#008F63]" />
                  ProInnóvate
                </span>
                <span className="inline-flex items-center gap-2 text-[#14172B]">
                  <Landmark className="w-4 h-4 text-[#5B6073]" />
                  Ministerio de la Producción
                </span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/registro')}
                className="text-[#4648E5] hover:text-[#3739C8] font-semibold cursor-pointer"
              >
                Postular mi agencia al piloto →
              </button>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-[820px] mx-auto">
            <h3 className="font-display font-extrabold text-[28px] text-[#14172B] text-center mb-8">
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
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-display font-bold text-[15.5px] text-[#14172B]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#5B6073] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#4648E5]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-[14.5px] leading-relaxed text-[#5B6073] border-t border-[#F5F4F0] pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
  );
};
