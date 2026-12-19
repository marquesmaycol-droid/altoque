import React, { useMemo, useState } from 'react';
import { Download, Search, X } from 'lucide-react';
import { useAltoque } from '../../store/altoqueStore';
import { BookingItem } from '../../types/altoque';

export const PortalReservas: React.FC = () => {
  const { state, toggleBookingStatus } = useAltoque();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'Todas' | 'Confirmadas' | 'Por pagar'>('Todas');
  const [selectedBooking, setSelectedBooking] = useState<BookingItem | null>(null);

  const rows = useMemo(() => {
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

  const exportCsv = () => {
    const headers = ['Codigo', 'Cliente', 'Telefono', 'Tour', 'Pax', 'Fecha', 'Monto_PEN', 'Estado'];
    const data = rows.map((b) => [
      b.id,
      b.customerName,
      b.phone,
      b.tourName,
      String(b.pax),
      b.dateLabel,
      String(b.amount),
      b.status,
    ]);
    const csv = [headers, ...data]
      .map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'altoque-todas-reservas.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-extrabold text-[26px] sm:text-[30px] tracking-[-0.02em] text-[#14172B]">
            Reservas
          </h1>
          <p className="text-[14px] text-[#5B6073]">
            Todas las reservas cerradas desde WhatsApp y tu historial operativo.
          </p>
        </div>

        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#EAE8E3] hover:border-[#4648E5]/50 text-[13.5px] font-semibold text-[#14172B] cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Exportar CSV</span>
        </button>
      </div>

      <div className="bg-white border border-[#EAE8E3] rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(20,23,43,0.02)]">
        <div className="px-5 py-4 border-b border-[#EAE8E3] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-5">
            {(['Todas', 'Confirmadas', 'Por pagar'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`text-[13.5px] font-semibold pb-1 border-b-2 transition-colors cursor-pointer ${
                  filter === tab
                    ? 'border-[#4648E5] text-[#4648E5]'
                    : 'border-transparent text-[#5B6073] hover:text-[#14172B]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-[#8A8E9E] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filtrar por código o turista…"
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-[#EAE8E3] bg-[#FAF9F6] text-[13px] focus:outline-none focus:border-[#4648E5]"
            />
          </div>
        </div>

        <div className="divide-y divide-[#F1EFEA]">
          {rows.map((b) => (
            <div
              key={b.id}
              onClick={() => setSelectedBooking(b)}
              className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 hover:bg-[#FAF9F6]/70 cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={b.avatar}
                  alt={b.customerName}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-[#EAE8E3] shrink-0"
                />
                <span className="text-[13px] font-semibold text-[#5B6073] tabular-nums w-[74px] shrink-0">
                  {b.id}
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#14172B] truncate">
                    {b.customerName} · {b.tourName}
                  </p>
                  <p className="text-[12px] text-[#5B6073] tabular-nums">
                    {b.pax} pax · {b.dateLabel} · {b.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleBookingStatus(b.id);
                  }}
                  title="Cambiar estado de reserva"
                  className={`px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer transition-colors ${
                    b.status === 'Confirmada'
                      ? 'bg-[#ECFDF5] text-[#008F63] hover:bg-[#D1FAE5]'
                      : 'bg-[#FEF3C7] text-[#B45309] hover:bg-[#FDE68A]'
                  }`}
                >
                  {b.status}
                </button>
                <span className="font-display font-bold text-[15px] text-[#14172B] tabular-nums w-[78px] text-right">
                  S/ {b.amount.toLocaleString('es-PE')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedBooking && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Detalle de reserva ${selectedBooking.id}`}
          className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="bg-white border border-[#EAE8E3] rounded-3xl max-w-[420px] w-full p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#4648E5] tabular-nums">
                Reserva {selectedBooking.id}
              </span>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                aria-label="Cerrar detalle"
                className="p-1 rounded-lg hover:bg-[#FAF9F6] text-[#5B6073] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={selectedBooking.avatar}
                alt={selectedBooking.customerName}
                className="w-12 h-12 rounded-full object-cover border border-[#EAE8E3]"
              />
              <div>
                <p className="font-display font-bold text-[16px] text-[#14172B]">
                  {selectedBooking.customerName}
                </p>
                <p className="text-[13px] text-[#5B6073] tabular-nums">{selectedBooking.phone}</p>
              </div>
            </div>
            <div className="rounded-2xl bg-[#FAF9F6] border border-[#EAE8E3] p-4 space-y-1.5 text-[13.5px]">
              <p>
                <strong>Tour:</strong> {selectedBooking.tourName}
              </p>
              <p className="tabular-nums">
                <strong>Pasajeros:</strong> {selectedBooking.pax} pax · {selectedBooking.dateLabel}
              </p>
              <p className="tabular-nums">
                <strong>Monto público:</strong> S/ {selectedBooking.amount}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                toggleBookingStatus(selectedBooking.id);
                setSelectedBooking(null);
              }}
              className="w-full py-3 rounded-xl bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[14px] cursor-pointer"
            >
              Marcar como{' '}
              {selectedBooking.status === 'Confirmada' ? 'Por pagar' : 'Confirmada'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
