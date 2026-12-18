import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

interface LandingFooterProps {
  onNavigate: (path: string) => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-[#EAE8E3] bg-white py-6 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-[1160px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="flex items-center gap-3.5 text-left cursor-pointer group"
        >
          <img
            src="/logo-altoque.webp"
            alt="altoque — Ventas al instante"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-11 h-11 rounded-xl object-contain border border-[#EAE8E3] bg-white p-1"
          />
          <div>
            <p className="font-display font-extrabold text-[15.5px] text-[#14172B] group-hover:text-[#4648E5] transition-colors">
              altoque · Ventas al instante
            </p>
            <p className="text-[12.5px] text-[#5B6073]">
              Automatización determinista + IA táctica para agencias de turismo.
            </p>
          </div>
        </button>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#5B6073]">
          <span className="font-semibold text-[#14172B]">Samir Márquez · CPSO</span>
          <a
            href="mailto:huertosamir@gmail.com"
            className="inline-flex items-center gap-1.5 hover:text-[#4648E5] transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            huertosamir@gmail.com
          </a>
          <a
            href="tel:+51993414912"
            className="inline-flex items-center gap-1.5 hover:text-[#4648E5] transition-colors tabular-nums"
          >
            <Phone className="w-3.5 h-3.5" />
            +51 993 414 912
          </a>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            Cusco, Perú
          </span>
        </div>
      </div>
    </footer>
  );
};
