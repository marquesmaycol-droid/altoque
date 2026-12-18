import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

interface LandingFooterProps {
  onNavigate: (path: string) => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-[#EAE8E3] bg-white py-5 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="flex items-center gap-3 text-left cursor-pointer group"
        >
          <img
            src="/logo-altoque.webp"
            alt="altoque"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-xl object-contain border border-[#EAE8E3] bg-white p-1"
          />
          <span className="font-display font-extrabold text-[15px] text-[#14172B] group-hover:text-[#4648E5] transition-colors">
            altoque
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#5B6073]">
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
