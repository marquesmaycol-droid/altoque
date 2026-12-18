import React from 'react';
import { Home, LayoutDashboard, MessageCircle, PlayCircle, Tag } from 'lucide-react';
import { BrandLogo } from '../BrandLogo';

export type TopSpaceId = 'inicio' | 'demo' | 'portal' | 'planes';

interface LandingNavbarProps {
  activeSpace: TopSpaceId;
  onNavigate: (path: string) => void;
}

const DESKTOP_SPACES: {
  id: 'inicio' | 'demo' | 'planes';
  path: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'inicio', path: '/', label: 'Inicio', icon: Home },
  { id: 'demo', path: '/demo', label: 'Pruébalo en vivo', icon: PlayCircle },
  { id: 'planes', path: '/planes', label: 'Planes', icon: Tag },
];

const MOBILE_SPACES: {
  id: TopSpaceId;
  path: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'inicio', path: '/', label: 'Inicio', icon: Home },
  { id: 'demo', path: '/demo', label: 'Demo', icon: MessageCircle },
  { id: 'portal', path: '/portal', label: 'Portal', icon: LayoutDashboard },
  { id: 'planes', path: '/planes', label: 'Planes', icon: Tag },
];

export const LandingNavbar: React.FC<LandingNavbarProps> = ({ activeSpace, onNavigate }) => {
  const desktopActive = activeSpace === 'portal' ? 'demo' : activeSpace;

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/92 backdrop-blur-md border-b border-[#EAE8E3]/80">
        <div className="max-w-[1160px] mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
          <BrandLogo size="sm" onClick={() => onNavigate('/')} />

          {/* 3 Intent-Based Spaces (Desktop & Tablet) */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-1 bg-white border border-[#EAE8E3] rounded-full p-1 shadow-[0_2px_10px_rgba(20,23,43,0.03)]"
          >
            {DESKTOP_SPACES.map((item) => {
              const Icon = item.icon;
              const isActive = desktopActive === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13.5px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#4648E5] text-white shadow-[0_4px_12px_rgba(70,72,229,0.24)]'
                      : 'text-[#4B5063] hover:bg-[#FAF9F6] hover:text-[#14172B]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/app')}
              className="text-[13px] sm:text-[13.5px] font-semibold text-[#14172B] hover:text-[#4648E5] transition-colors whitespace-nowrap shrink-0 cursor-pointer px-2.5 py-2 rounded-full touch-manipulation"
            >
              Ingresar
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/registro')}
              className="bg-[#4648E5] hover:bg-[#3739C8] text-white text-[12.5px] sm:text-[13.5px] font-semibold px-3.5 sm:px-4.5 py-2 rounded-full shadow-[0_6px_18px_rgba(70,72,229,0.28)] transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
            >
              <span className="sm:hidden">Probar S/ 0</span>
              <span className="hidden sm:inline">Activar S/ 0 fijo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Thumb-Zone Floating Bottom Navigation (< md): Inicio | Demo | Portal | Planes */}
      <nav
        aria-label="Navegación móvil inferior"
        className="md:hidden fixed bottom-3 left-3 right-3 z-40 bg-white/95 backdrop-blur-xl border border-[#EAE8E3] shadow-[0_12px_32px_rgba(20,23,43,0.14)] rounded-2xl px-1.5 py-1.5 grid grid-cols-4 gap-1"
      >
        {MOBILE_SPACES.map((item) => {
          const Icon = item.icon;
          const isActive = activeSpace === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.path)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-xl text-[11.5px] font-semibold transition-all cursor-pointer touch-manipulation min-h-[46px] ${
                isActive
                  ? 'bg-[#4648E5] text-white shadow-xs'
                  : 'text-[#5B6073] active:bg-[#FAF9F6]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
