import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Bell, ChevronRight, Download, Plus, Search, X } from 'lucide-react';
import { useAltoque } from '../../store/altoqueStore';
import { BookingItem, PortalTab } from '../../types/altoque';

interface PortalHoyProps {
  onSelectTab: (tab: PortalTab) => void;
  onOpenDay18?: () => void;
  embedded?: boolean;
}

export const PortalHoy: React.FC<PortalHoyProps> = ({
  onSelectTab,
  onOpenDay18,
  embedded = false,
}) => {
  const { state, toggleBookingStatus } = useAltoque();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'Todas' | 'Confirmadas' | 'Por pagar'>('Todas');
  const [selectedBooking, setSelectedBooking] = useState<BookingItem | null>(null);
  const [showNotifs, setShowNotifs] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const day18 = state.calendarDec2026[18];
  const cuposManana = day18?.blocked ? 0 : day18?.spots ?? 2;

  useEffect(() => {
    if (embedded) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [embedded]);

  const filteredBookings = useMemo(() => {
    return state.bookings.filter((b) => {
      if (filter === 'Confirmadas' && b.status !== 'Confirmada') return false;
      if (filter === 'Por pagar' && b.status !== 'Por pagar') return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          b.id.toLowerCase().includes(q) ||
          b.customerName.toLowerCase().includes(q) ||
          b.tourName.toLowerCase().includes(q) ||
          b.dateLabel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [state.bookings, filter, search]);

  const displayedBookings = filteredBookings.slice(0, 4);

  const exportCsv = () => {
    const headers = ['Codigo', 'Cliente', 'Tour', 'Pax', 'Fecha', 'Monto_PEN', 'Estado'];
    const rows = filteredBookings.map((b) => [
      b.id,
      b.customerName,
      b.tourName,
      String(b.pax),
      b.dateLabel,
      String(b.amount),
      b.status,
    ]);
    const csvContent = [headers, ...rows]
      .map((r) => r.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'altoque-reservas-cusco.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleAdjustCupos = () => {
    if (onOpenDay18) {
      onOpenDay18();
    } else {
      onSelectTab('cupos');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar matching Image 5 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-[380px]">
          <Search className="w-4 h-4 text-[#8A8E9E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar tour, #ATQ o fecha..."
            className="w-full pl-10 pr-12 py-2 bg-white border border-[#EAE8E3] rounded-xl text-[13.5px] text-[#14172B] placeholder:text-[#8A8E9E] focus:outline-none focus:border-[#4648E5] transition-colors"
          />
          {search ? (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A8E9E] hover:text-[#14172B] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[11px] font-semibold text-[#6B7083] bg-[#FAF9F6] border border-[#EAE8E3] rounded-md absolute right-2.5 top-1/2 -translate-y-1/2">
              ⌘K
            </kbd>
          )}
        </div>

        <div className="flex items-center gap-3 relative">
          <button
            type="button"
            onClick={() => setShowNotifs((v) => !v)}
            aria-label="Notificaciones"
            className="relative p-2.5 rounded-xl bg-white border border-[#EAE8E3] text-[#14172B] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 rounded-full bg-[#F23F5E] absolute top-2 right-2" />
          </button>

          {showNotifs && (
            <div className="absolute right-0 top-12 w-72 bg-white border border-[#EAE8E3] rounded-2xl p-4 shadow-xl z-30 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold text-[#14172B]">Alertas recientes</span>
                <button
                  type="button"
                  onClick={() => setShowNotifs(false)}
                  className="text-[#8A8E9E] hover:text-[#14172B] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="text-[12.5px] p-2.5 rounded-xl bg-[#FEF3C7]/60 text-[#92400E]">
                Quedan {cuposManana} cupos en Valle Sagrado para mañana.
              </div>
              <div className="text-[12.5px] p-2.5 rounded-xl bg-[#ECFDF5] text-[#065F46]">
                Reserva #ATQ-409 confirmada automáticamente en 8 seg.
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => onSelectTab('tours')}
            className="inline-flex items-center gap-1.5 bg-[#4648E5] hover:bg-[#3739C8] text-white text-[13.5px] font-semibold px-4 py-2.5 rounded-xl shadow-[0_4px_12px_rgba(70,72,229,0.24)] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nuevo tour</span>
          </button>
        </div>

        <div className="px-5 py-3 border-t border-[#F1EFEA] bg-[#FAF9F6]/60 flex justify-end">
          <button
            type="button"
            onClick={() => onSelectTab('reservas')}
            className="text-[13px] font-semibold text-[#4648E5] hover:text-[#3739C8] cursor-pointer"
          >
            Ver todas en Reservas →
          </button>
        </div>
      </div>

      {/* Greeting Row */}
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-display font-extrabold text-[26px] sm:text-[30px] tracking-[-0.02em] text-[#14172B]">
          Buenos días, {state.agency.propietaria.split(' ')[0] || 'Carmen'}
        </h1>
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#008F63] text-[12.5px] font-semibold whitespace-nowrap">
          Bot activo · prom. 8 seg
        </span>
      </div>

      {/* Thin Amber Alert Banner */}
      <div className="bg-white border border-[#EAE8E3] rounded-2xl px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-[14px]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] shrink-0" />
          <span className="text-[#14172B] tabular-nums">
            <strong className="font-bold">Atención:</strong> quedan {cuposManana} cupos para Valle Sagrado mañana
          </span>
        </div>
        <button
          type="button"
          onClick={handleAdjustCupos}
          className="text-[13.5px] font-semibold text-[#4648E5] hover:text-[#3739C8] transition-colors whitespace-nowrap cursor-pointer"
        >
          Ajustar cupos →
        </button>
      </div>

      {/* 3 KPI Cards with Sparklines matching Image 5 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* KPI 1 */}
        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-5 flex items-end justify-between gap-3 shadow-[0_2px_10px_rgba(20,23,43,0.02)]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[13.5px] font-medium text-[#5B6073]">Reservas cerradas</span>
              <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#008F63] text-[11.5px] font-bold tabular-nums">
                +18%
              </span>
            </div>
            <p className="font-display font-extrabold text-[30px] text-[#14172B] leading-none tabular-nums">
              {24 + Math.max(0, state.bookings.length - 6)}
            </p>
          </div>
          <svg viewBox="0 0 90 36" className="w-20 h-9 shrink-0" aria-hidden="true">
            <path
              d="M3 30 C16 28, 22 18, 34 21 C46 24, 54 11, 66 15 C76 18, 82 6, 87 4"
              fill="none"
              stroke="#10B981"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* KPI 2 */}
        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-5 flex items-end justify-between gap-3 shadow-[0_2px_10px_rgba(20,23,43,0.02)]">
          <div>
            <p className="text-[13.5px] font-medium text-[#5B6073] mb-3">Ganancia neta</p>
            <p className="font-display font-extrabold text-[30px] text-[#14172B] leading-none tabular-nums">
              S/ 1,728
            </p>
            <p className="text-[12px] text-[#6B7083] mt-2 tabular-nums">
              Comisión Altoque: S/ 432
            </p>
          </div>
          <svg viewBox="0 0 90 36" className="w-20 h-9 shrink-0" aria-hidden="true">
            <path
              d="M3 29 C18 24, 24 19, 36 23 C48 26, 56 12, 68 15 C78 18, 83 7, 87 5"
              fill="none"
              stroke="#10B981"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* KPI 3 */}
        <div className="bg-white border border-[#EAE8E3] rounded-2xl p-5 flex items-end justify-between gap-3 shadow-[0_2px_10px_rgba(20,23,43,0.02)]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[13.5px] font-medium text-[#5B6073]">Respuesta promedio</span>
              <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#008F63] text-[11.5px] font-bold whitespace-nowrap">
                94% autónomo
              </span>
            </div>
            <p className="font-display font-extrabold text-[30px] text-[#14172B] leading-none tabular-nums">
              8 seg
            </p>
          </div>
          <svg viewBox="0 0 90 36" className="w-20 h-9 shrink-0" aria-hidden="true">
            <path
              d="M3 28 C14 23, 24 16, 36 18 C48 20, 58 10, 69 14 C78 17, 83 7, 87 5"
              fill="none"
              stroke="#10B981"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="px-5 py-3 border-t border-[#F1EFEA] bg-[#FAF9F6]/60 flex justify-end">
          <button
            type="button"
            onClick={() => onSelectTab('reservas')}
            className="text-[13px] font-semibold text-[#4648E5] hover:text-[#3739C8] cursor-pointer"
          >
            Ver todas en Reservas →
          </button>
        </div>
      </div>

      {/* Últimas reservas cerradas */}
      <div className="bg-white border border-[#EAE8E3] rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(20,23,43,0.02)]">
        <div className="px-5 pt-4 pb-0 border-b border-[#EAE8E3] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <h2 className="font-display font-bold text-[16px] text-[#14172B] pb-3.5">
              Últimas reservas cerradas
            </h2>
            <div className="flex items-center gap-5">
              {(['Todas', 'Confirmadas', 'Por pagar'] as const).map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`pb-3.5 text-[13.5px] font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-[#4648E5] text-[#4648E5]'
                        : 'border-transparent text-[#5B6073] hover:text-[#14172B]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5B6073] hover:text-[#14172B] pb-3.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Exportar CSV</span>
          </button>
        </div>

        <div className="divide-y divide-[#F1EFEA]">
          {displayedBookings.length === 0 ? (
            <div className="p-8 text-center text-[14px] text-[#5B6073]">
              No hay reservas que coincidan con tu búsqueda.
            </div>
          ) : (
            displayedBookings.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  setShowNotifs(false);
                  setSelectedBooking(b);
                }}
                className="w-full text-left px-5 py-3.5 hover:bg-[#FAF9F6] transition-colors flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={b.avatar}
                    alt={b.customerName}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover shrink-0 border border-[#EAE8E3]"
                  />
                  <span className="text-[13.5px] font-medium text-[#5B6073] tabular-nums shrink-0 w-[76px]">
                    {b.id}
                  </span>
                  <p className="text-[14px] font-medium text-[#14172B] truncate">
                    {b.customerName} · {b.tourName} · {b.pax} pax · {b.dateLabel}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`hidden sm:inline-flex px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold ${
                      b.status === 'Confirmada'
                        ? 'bg-[#ECFDF5] text-[#008F63]'
                        : 'bg-[#FEF3C7] text-[#B45309]'
                    }`}
                  >
                    {b.status}
                  </span>
                  <span className="font-display font-bold text-[15px] text-[#14172B] tabular-nums">
                    S/ {b.amount.toLocaleString('es-PE')}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#8A8E9E]" />
                </div>
              </button>
            ))
          )}
        </div>

        <div className="px-5 py-3 border-t border-[#F1EFEA] bg-[#FAF9F6]/60 flex justify-end">
          <button
            type="button"
            onClick={() => onSelectTab('reservas')}
            className="text-[13px] font-semibold text-[#4648E5] hover:text-[#3739C8] cursor-pointer"
          >
            Ver todas en Reservas →
          </button>
        </div>
      </div>

      {/* Booking Detail Slide-Over / Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white border border-[#EAE8E3] rounded-3xl max-w-[420px] w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#4648E5] tabular-nums">
                Reserva {selectedBooking.id}
              </span>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="p-1 rounded-lg hover:bg-[#FAF9F6] text-[#5B6073] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={selectedBooking.avatar}
                alt={selectedBooking.customerName}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-[#EAE8E3]"
              />
              <div>
                <p className="font-display font-bold text-[17px] text-[#14172B]">
                  {selectedBooking.customerName}
                </p>
                <p className="text-[13px] text-[#5B6073] tabular-nums">
                  {selectedBooking.phone} · {selectedBooking.createdAt}
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-[#FAF9F6] border border-[#EAE8E3] p-4 space-y-2 text-[13.5px]">
              <div className="flex justify-between">
                <span className="text-[#5B6073]">Tour</span>
                <span className="font-semibold text-[#14172B]">{selectedBooking.tourName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5B6073]">Pasajeros</span>
                <span className="font-semibold text-[#14172B] tabular-nums">{selectedBooking.pax} pax</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5B6073]">Fecha de salida</span>
                <span className="font-semibold text-[#14172B]">{selectedBooking.dateLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5B6073]">Total cobrado</span>
                <span className="font-bold text-[#14172B] tabular-nums">
                  S/ {selectedBooking.amount.toLocaleString('es-PE')}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  toggleBookingStatus(selectedBooking.id);
                  setSelectedBooking((prev) =>
                    prev
                      ? {
                          ...prev,
                          status: prev.status === 'Confirmada' ? 'Por pagar' : 'Confirmada',
                        }
                      : null
                  );
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#4648E5] hover:bg-[#3739C8] text-white text-[13.5px] font-semibold cursor-pointer"
              >
                {selectedBooking.status === 'Confirmada'
                  ? 'Marcar Por pagar'
                  : 'Marcar como Confirmada'}
              </button>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="py-2.5 px-4 rounded-xl border border-[#EAE8E3] text-[13.5px] font-semibold text-[#14172B] cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
