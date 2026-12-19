import React, { useEffect, useState } from 'react';
import { Mail, MapPin, Phone, X } from 'lucide-react';
import { BrandLogo } from '../BrandLogo';

interface LandingFooterProps {
  onNavigate: (path: string) => void;
}

type LegalDoc = 'privacidad' | 'terminos' | null;

export const LandingFooter: React.FC<LandingFooterProps> = ({ onNavigate }) => {
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  useEffect(() => {
    if (!legalDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalDoc]);

  return (
    <>
      <footer className="border-t border-[#EAE8E3] bg-white pt-7 pb-6 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-[1160px] mx-auto space-y-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <BrandLogo size="sm" showBadge={false} onClick={() => onNavigate('/')} />
              <p className="text-[13px] text-[#5B6073]">
                Reservas automáticas por WhatsApp para agencias de turismo.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#5B6073]">
              <a
                href="mailto:hola@altoque.pe"
                className="inline-flex items-center gap-1.5 py-2 hover:text-[#4648E5] transition-colors touch-manipulation"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                hola@altoque.pe
              </a>
              <a
                href="tel:+51993414912"
                className="inline-flex items-center gap-1.5 py-2 hover:text-[#4648E5] transition-colors tabular-nums touch-manipulation"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                +51 993 414 912
              </a>
              <span className="inline-flex items-center gap-1.5 py-2">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                Cusco, Perú
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F1EFEA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-[#5B6073]">
            <span>© 2026 altoque · Todos los derechos reservados</span>

            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="py-1.5 hover:text-[#4648E5] transition-colors cursor-pointer touch-manipulation"
              >
                Inicio
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/#como-funciona')}
                className="py-1.5 hover:text-[#4648E5] transition-colors cursor-pointer touch-manipulation"
              >
                Cómo funciona
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/demo')}
                className="py-1.5 hover:text-[#4648E5] transition-colors cursor-pointer touch-manipulation"
              >
                Demo
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/planes')}
                className="py-1.5 hover:text-[#4648E5] transition-colors cursor-pointer touch-manipulation"
              >
                Planes
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/faq')}
                className="py-1.5 hover:text-[#4648E5] transition-colors cursor-pointer touch-manipulation"
              >
                Preguntas frecuentes
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('privacidad')}
                className="py-1.5 hover:text-[#4648E5] transition-colors cursor-pointer touch-manipulation"
              >
                Privacidad
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terminos')}
                className="py-1.5 hover:text-[#4648E5] transition-colors cursor-pointer touch-manipulation"
              >
                Términos
              </button>
            </div>
          </div>
        </div>
      </footer>

      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalDoc === 'privacidad' ? 'Política de privacidad' : 'Términos de uso'}
          className="fixed inset-0 z-50 bg-[#14172B]/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-[520px] rounded-[24px] bg-white border border-[#EAE8E3] p-6 shadow-[0_24px_60px_rgba(20,23,43,0.22)] space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display font-extrabold text-[19px] text-[#14172B]">
                {legalDoc === 'privacidad' ? 'Política de privacidad' : 'Términos de uso'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Cerrar"
                className="w-9 h-9 rounded-full bg-[#FAF9F6] border border-[#EAE8E3] flex items-center justify-center text-[#5B6073] hover:text-[#14172B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {legalDoc === 'privacidad' ? (
              <div className="space-y-2.5 text-[14px] leading-[1.6] text-[#5B6073]">
                <p>
                  En <strong className="text-[#14172B]">altoque</strong> protegemos los datos de tu
                  agencia, tus tarifas netas y las reservas de tus pasajeros.
                </p>
                <p>
                  Tus costos netos nunca se exponen en conversaciones públicas de WhatsApp y solo se
                  utilizan para calcular márgenes internos en tu portal.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 text-[14px] leading-[1.6] text-[#5B6073]">
                <p>
                  <strong className="text-[#14172B]">altoque</strong> ofrece planes flexibles sin
                  permanencia forzosa: puedes pausar o cambiar de plan según tu temporada turística.
                </p>
                <p>
                  Las comisiones aplican únicamente sobre reservas confirmadas registradas en tu
                  panel. Cada agencia es responsable de la operación y cumplimiento de los tours
                  publicados.
                </p>
                <p>
                  Para consultas legales o comerciales escríbenos a{' '}
                  <strong className="text-[#14172B]">hola@altoque.pe</strong>.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
