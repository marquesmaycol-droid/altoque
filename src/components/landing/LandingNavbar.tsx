import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BrandLogo } from '../BrandLogo';

export type TopSpaceId = 'inicio' | 'demo' | 'portal' | 'planes';

interface LandingNavbarProps {
  activeSpace: TopSpaceId;
  onNavigate: (path: string) => void;
}

type NavItemId = 'inicio' | 'como-funciona' | 'testimonios' | 'demo' | 'planes';

const DESKTOP_SPACES: {
  id: NavItemId;
  path: string;
  label: string;
}[] = [
  { id: 'inicio', path: '/', label: 'Inicio' },
  { id: 'como-funciona', path: '/#como-funciona', label: 'Cómo funciona' },
  { id: 'testimonios', path: '/#testimonios', label: 'Testimonios' },
  { id: 'demo', path: '/demo', label: 'Demo' },
  { id: 'planes', path: '/planes', label: 'Planes' },
];

const MOBILE_SPACES: {
  id: 'inicio' | 'demo' | 'planes';
  path: string;
  label: string;
}[] = [
  { id: 'inicio', path: '/', label: 'Inicio' },
  { id: 'demo', path: '/demo', label: 'Demo' },
  { id: 'planes', path: '/planes', label: 'Planes' },
];

export const LandingNavbar: React.FC<LandingNavbarProps> = ({ activeSpace, onNavigate }) => {
  const normalizedActive = activeSpace === 'portal' ? 'demo' : activeSpace;
  const [scrollPct, setScrollPct] = useState(0);
  const [scrollSection, setScrollSection] = useState<'inicio' | 'como-funciona' | 'testimonios'>('inicio');

  useEffect(() => {
    const updateScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollPct(0);
      } else {
        setScrollPct(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
      }

      if (normalizedActive === 'inicio') {
        const testimoniosEl = document.getElementById('testimonios');
        const comoFuncionaEl = document.getElementById('como-funciona');
        const triggerY = 170;

        if (testimoniosEl && testimoniosEl.getBoundingClientRect().top <= triggerY) {
          setScrollSection('testimonios');
        } else if (comoFuncionaEl && comoFuncionaEl.getBoundingClientRect().top <= triggerY) {
          setScrollSection('como-funciona');
        } else {
          setScrollSection('inicio');
        }
      }
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [normalizedActive]);

  const activeDesktopId: NavItemId =
    normalizedActive === 'inicio' ? scrollSection : normalizedActive;

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/92 backdrop-blur-md border-b border-[#EAE8E3]/80 relative">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        <BrandLogo size="sm" onClick={() => onNavigate('/')} />

        {/* Desktop Scroll-Spy Navigation with Sliding Pill */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-0.5 bg-white border border-[#EAE8E3] rounded-full p-1 shadow-[0_2px_10px_rgba(20,23,43,0.03)]"
        >
          {DESKTOP_SPACES.map((item) => {
            const isActive = activeDesktopId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isActive ? 'text-white' : 'text-[#4B5063] hover:text-[#14172B]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#4648E5] shadow-[0_2px_8px_rgba(70,72,229,0.28)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('/demo')}
            title="Probar bot en vivo"
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] hover:bg-[#D1FAE5] text-[#008F63] text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            <span>Bot activo · 8s</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/app')}
            className="text-[13px] sm:text-[13.5px] font-semibold text-[#4B5063] hover:text-[#14172B] transition-colors whitespace-nowrap cursor-pointer px-2.5 py-2 rounded-full touch-manipulation"
          >
            Ingresar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/registro')}
            className="bg-[#4648E5] hover:bg-[#3739C8] text-white text-[12.5px] sm:text-[13.5px] font-semibold px-3.5 sm:px-4.5 py-2 rounded-full shadow-[0_4px_14px_rgba(70,72,229,0.22)] transition-colors whitespace-nowrap cursor-pointer touch-manipulation"
          >
            Activar gratis
          </button>
        </div>
      </div>

      {/* Slim Single-Line Mobile Nav (< md) inside header, no floating bottom dock */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden border-t border-[#EAE8E3]/70 px-4 py-1.5 grid grid-cols-3 gap-1 bg-[#FAF9F6]/95"
      >
        {MOBILE_SPACES.map((item) => {
          const isActive = normalizedActive === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.path)}
              aria-current={isActive ? 'page' : undefined}
              className={`py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer touch-manipulation ${
                isActive
                  ? 'bg-[#EEF2FF] text-[#4648E5]'
                  : 'text-[#5B6073] active:bg-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Subtle Scroll Progress Indicator */}
      {scrollPct > 2 && (
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-[#4648E5] transition-[width] duration-100 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      )}
    </header>
  );
};
