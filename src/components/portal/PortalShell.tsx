import React from 'react';
import {
  ArrowLeft,
  Calendar,
  Home,
  Lock,
  MapPin,
  Settings,
  Ticket,
  User,
} from 'lucide-react';
import { BrandLogo } from '../BrandLogo';
import { useAltoque } from '../../store/altoqueStore';
import { PortalTab } from '../../types/altoque';
import { PortalHoy } from './PortalHoy';
import { PortalReservas } from './PortalReservas';
import { PortalTours } from './PortalTours';
import { PortalPrecios } from './PortalPrecios';
import { PortalCupos } from './PortalCupos';
import { PortalCuenta } from './PortalCuenta';

interface PortalShellProps {
  activeTab: PortalTab;
  onSelectTab: (tab: PortalTab) => void;
  onNavigateHome?: () => void;
  embedded?: boolean;
}

export const PortalShell: React.FC<PortalShellProps> = ({
  activeTab,
  onSelectTab,
  onNavigateHome,
  embedded = false,
}) => {
  const { state } = useAltoque();
  const pendingCount = state.bookings.filter((b) => b.status === 'Por pagar').length;

  const navItems: { id: PortalTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: 'hoy', label: 'Hoy', icon: Home },
    { id: 'reservas', label: 'Reservas', icon: Ticket, badge: pendingCount },
    { id: 'tours', label: 'Tours', icon: MapPin },
    { id: 'precios', label: 'Precios', icon: Lock },
    { id: 'cupos', label: 'Cupos', icon: Calendar },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'hoy':
        return (
          <PortalHoy
            onSelectTab={onSelectTab}
            onOpenDay18={() => onSelectTab('cupos')}
            embedded={embedded}
          />
        );
      case 'reservas':
        return <PortalReservas />;
      case 'tours':
        return <PortalTours />;
      case 'precios':
        return <PortalPrecios />;
      case 'cupos':
        return <PortalCupos />;
      case 'cuenta':
        return <PortalCuenta />;
    }
  };

  return (
    <div
      className={`flex bg-[#FAF9F6] text-[#14172B] ${
        embedded ? 'min-h-[680px]' : 'min-h-screen'
      }`}
    >
      {/* Unified Desktop Sidebar (Normalized across all views per prompt §2) */}
      <aside className="hidden md:flex flex-col justify-between w-[232px] shrink-0 bg-white border-r border-[#EAE8E3] p-4">
        <div className="space-y-5">
          {/* Normalized Horizontal Brand Logo */}
          <div className="px-1 pt-1">
            <BrandLogo size="sm" onClick={onNavigateHome} />
          </div>

          {/* Agency Selector Pill */}
          <div className="rounded-xl bg-[#FAF9F6] border border-[#EAE8E3] px-3 py-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
            <span className="text-[13px] font-semibold text-[#14172B] truncate">
              {state.agency.razonSocial.replace(' Cusco', '')}
            </span>
          </div>

          {/* 5 Unified Navigation Items */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[14px] font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#EEF2FF] text-[#4648E5]'
                      : 'text-[#4B5063] hover:bg-[#FAF9F6] hover:text-[#14172B]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#4648E5]' : 'text-[#6B7083]'}`} />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#4648E5] text-white text-[11px] font-bold tabular-nums leading-none">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Pinned Cuenta + Profile */}
        <div className="pt-4 border-t border-[#F1EFEA] space-y-2">
          <button
            type="button"
            onClick={() => onSelectTab('cuenta')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13.5px] font-semibold transition-colors cursor-pointer ${
              activeTab === 'cuenta'
                ? 'bg-[#EEF2FF] text-[#4648E5]'
                : 'text-[#4B5063] hover:bg-[#FAF9F6] hover:text-[#14172B]'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Cuenta y Plan</span>
          </button>

          <div className="flex items-center gap-2.5 px-2.5 py-2">
            <div className="w-8 h-8 rounded-full bg-[#F2F0EB] border border-[#EAE8E3] flex items-center justify-center text-[11.5px] font-bold text-[#14172B] shrink-0">
              CR
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[#14172B] truncate">
                {state.agency.propietaria}
              </p>
              <p className="text-[11px] text-[#6B7083]">Propietaria</p>
            </div>
          </div>

          {!embedded && onNavigateHome && (
            <button
              type="button"
              onClick={onNavigateHome}
              className="w-full flex items-center gap-2 px-3 py-1.5 text-[12px] font-semibold text-[#5B6073] hover:text-[#4648E5] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver a landing</span>
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Compact Top Header */}
        <div className="md:hidden bg-white border-b border-[#EAE8E3] px-4 py-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <BrandLogo size="sm" compact onClick={onNavigateHome} />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectTab('precios')}
                className={`px-2.5 py-1 rounded-lg text-[12px] font-semibold border cursor-pointer ${
                  activeTab === 'precios'
                    ? 'bg-[#EEF2FF] text-[#4648E5] border-[#4648E5]/30'
                    : 'bg-[#FAF9F6] text-[#14172B] border-[#EAE8E3]'
                }`}
              >
                Precios
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('reservas')}
                className={`px-2.5 py-1 rounded-lg text-[12px] font-semibold border cursor-pointer ${
                  activeTab === 'reservas'
                    ? 'bg-[#EEF2FF] text-[#4648E5] border-[#4648E5]/30'
                    : 'bg-[#FAF9F6] text-[#14172B] border-[#EAE8E3]'
                }`}
              >
                Reservas ({pendingCount})
              </button>
            </div>
          </div>

          {embedded && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTab(item.id)}
                    className={`px-3 py-1 rounded-full text-[12px] font-semibold whitespace-nowrap cursor-pointer border ${
                      isActive
                        ? 'bg-[#4648E5] text-white border-[#4648E5]'
                        : 'bg-[#FAF9F6] text-[#4B5063] border-[#EAE8E3]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <main className={`flex-1 p-4 sm:p-6 lg:p-8 ${!embedded ? 'pb-24 md:pb-8' : ''}`}>
          {renderContent()}
        </main>
      </div>

      {/* Mobile Floating Frosted-Glass Bottom Bar (< md) */}
      {!embedded && (
        <nav className="md:hidden fixed bottom-3 left-3 right-3 z-40 bg-white/95 backdrop-blur-xl border border-[#EAE8E3] shadow-[0_12px_32px_rgba(20,23,43,0.14)] rounded-2xl px-1.5 py-1.5 grid grid-cols-5 gap-1">
          {[
            { id: 'hoy' as PortalTab, label: 'Hoy', icon: Home },
            { id: 'reservas' as PortalTab, label: 'Reservas', icon: Ticket, badge: pendingCount },
            { id: 'tours' as PortalTab, label: 'Tours', icon: MapPin },
            { id: 'cupos' as PortalTab, label: 'Cupos', icon: Calendar },
            { id: 'cuenta' as PortalTab, label: 'Cuenta', icon: User },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-xl text-[10.5px] font-semibold transition-colors cursor-pointer touch-manipulation min-h-[46px] ${
                  active ? 'bg-[#4648E5] text-white' : 'text-[#5B6073]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`absolute top-1 right-2 min-w-[16px] h-4 px-1 rounded-full text-[9.5px] font-bold flex items-center justify-center tabular-nums ${
                      active ? 'bg-white text-[#4648E5]' : 'bg-[#4648E5] text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
};
