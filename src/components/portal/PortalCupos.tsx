import React, { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Minus, Plus, X } from 'lucide-react';
import { useAltoque } from '../../store/altoqueStore';

const WEEKDAYS_HEADER = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁ', 'DOM'];

const DAY_NAMES_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const FULL_DAY_NAMES_ES = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];

function getDec2026Weekday(day: number) {
  // Dec 1, 2026 is Tuesday (index 2 in JS Date)
  return new Date(2026, 11, day).getDay();
}

export const PortalCupos: React.FC = () => {
  const { state, updateDayCapacity, applyCapacityToMonth } = useAltoque();
  const [selectedTourId, setSelectedTourId] = useState(state.tours[0].id);
  const [selectedDay, setSelectedDay] = useState<number>(18);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [savedToast, setSavedToast] = useState(false);
  const [confirmApplyMonth, setConfirmApplyMonth] = useState(false);

  const selectedCapacity = state.calendarDec2026[selectedDay];
  const reserved = selectedCapacity
    ? Math.max(0, selectedCapacity.total - selectedCapacity.spots)
    : 12;

  const weekdayIndex = getDec2026Weekday(selectedDay);
  const selectedDayTitle = `${FULL_DAY_NAMES_ES[weekdayIndex]} ${selectedDay} Dic`;

  const handleAdjustSpots = (day: number, delta: number) => {
    const current = state.calendarDec2026[day];
    if (!current || current.blocked) return;
    const nextSpots = Math.max(0, Math.min(current.total, current.spots + delta));
    updateDayCapacity(day, { spots: nextSpots });
  };

  const handleSaveDrawer = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1800);
  };

  const handleApplyMonth = () => {
    const targetSpots = selectedCapacity?.spots ?? 10;
    applyCapacityToMonth(targetSpots);
    setConfirmApplyMonth(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1800);
  };

  // Mobile cards: 18, 19, 20, 21, 24
  const mobileDays = [18, 19, 20, 21, 24];

  return (
    <div className="space-y-6">
      {/* Header matching Image 8 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display font-extrabold text-[24px] sm:text-[28px] tracking-[-0.02em] text-[#14172B]">
          Cupos y disponibilidad
        </h1>

        <div className="flex items-center gap-2.5">
          <select
            value={selectedTourId}
            onChange={(e) => setSelectedTourId(e.target.value)}
            aria-label="Seleccionar tour para cupos"
            className="px-3.5 py-2 rounded-xl bg-white border border-[#EAE8E3] text-[13.5px] font-semibold text-[#14172B] focus:outline-none cursor-pointer"
          >
            {state.tours.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name.replace(' Full Day', '')}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setConfirmApplyMonth(true)}
            className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl bg-white border border-[#EAE8E3] hover:border-[#4648E5]/50 text-[13.5px] font-semibold text-[#14172B] transition-colors cursor-pointer whitespace-nowrap"
          >
            Aplicar al mes
          </button>
        </div>
      </div>

      {/* Desktop Calendar + Floating Right Drawer matching Image 8 */}
      <div className="hidden md:grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className={`${drawerOpen ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-3`}>
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-[19px] text-[#14172B]">
              Diciembre 2026
            </h2>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Mes anterior"
                className="p-1.5 rounded-lg bg-white border border-[#EAE8E3] text-[#5B6073] hover:text-[#14172B] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Mes siguiente"
                className="p-1.5 rounded-lg bg-white border border-[#EAE8E3] text-[#5B6073] hover:text-[#14172B] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#EAE8E3] rounded-2xl overflow-hidden shadow-[0_4px_18px_rgba(20,23,43,0.03)]">
            {/* Weekday headers */}
            <div className="grid grid-cols-7 border-b border-[#EAE8E3] bg-[#FAF9F6]/70">
              {WEEKDAYS_HEADER.map((d) => (
                <div
                  key={d}
                  className="py-2.5 text-center text-[11px] font-bold tracking-[0.06em] text-[#6B7083]"
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Grid: Nov 30 + Dec 1..31 + Jan 1..3 = 35 cells */}
            <div className="grid grid-cols-7 divide-x divide-y divide-[#F1EFEA]">
              {/* Nov 30 */}
              <div className="h-[74px] p-2 bg-[#FAF9F6]/50 text-center">
                <span className="text-[13px] font-medium text-[#A1A5B5] tabular-nums">30</span>
              </div>

              {/* Dec 1..31 */}
              {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                const cap = state.calendarDec2026[day];
                const isSelected = selectedDay === day && drawerOpen;
                const isBlocked = cap.blocked;

                let dotColor = 'bg-[#10B981]';
                let pillBg = 'bg-[#ECFDF5] text-[#047857]';
                if (isBlocked) {
                  dotColor = 'bg-[#9CA3AF]';
                  pillBg = 'bg-[#F3F4F6] text-[#6B7280]';
                } else if (cap.spots === 0) {
                  dotColor = 'bg-[#EF4444]';
                  pillBg = 'bg-[#FEE2E2] text-[#DC2626]';
                } else if (cap.spots <= 3) {
                  dotColor = 'bg-[#F59E0B]';
                  pillBg = 'bg-[#FEF3C7] text-[#B45309]';
                }

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => {
                      setSelectedDay(day);
                      setDrawerOpen(true);
                    }}
                    className={`h-[74px] p-2 flex flex-col items-center justify-between transition-all cursor-pointer relative ${
                      isBlocked ? 'bg-[#F8F7F4]' : 'bg-white hover:bg-[#FAF9F6]'
                    } ${
                      isSelected ? 'ring-2 ring-inset ring-[#4648E5] bg-[#EEF2FF]/35 z-10' : ''
                    }`}
                  >
                    <span
                      className={`text-[13.5px] font-semibold tabular-nums ${
                        isSelected
                          ? 'text-[#4648E5]'
                          : isBlocked
                          ? 'text-[#9CA0B0]'
                          : 'text-[#14172B]'
                      }`}
                    >
                      {day}
                    </span>

                    {isBlocked ? (
                      <span className="text-[11.5px] font-medium text-[#8A8E9E]">Bloq.</span>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${pillBg}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                        {cap.spots}
                      </span>
                    )}
                  </button>
                );
              })}

              {/* Jan 1, 2, 3 */}
              {[1, 2, 3].map((nextDay) => (
                <div key={`next-${nextDay}`} className="h-[74px] p-2 bg-[#FAF9F6]/50 text-center">
                  <span className="text-[13px] font-medium text-[#A1A5B5] tabular-nums">
                    {nextDay}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Right Drawer matching Image 8 */}
        {drawerOpen && selectedCapacity && (
          <div className="lg:col-span-4 bg-white border border-[#EAE8E3] rounded-2xl p-5 shadow-[0_14px_34px_rgba(20,23,43,0.08)] space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-[18px] text-[#14172B]">
                {selectedDayTitle}
              </h3>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Cerrar panel de fecha"
                className="p-1 rounded-lg text-[#5B6073] hover:text-[#14172B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Stepper */}
            <div className="text-center space-y-2.5">
              <p className="text-[12.5px] font-medium text-[#5B6073]">cupos disponibles</p>
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  disabled={selectedCapacity.blocked || selectedCapacity.spots <= 0}
                  onClick={() => handleAdjustSpots(selectedDay, -1)}
                  aria-label="Disminuir cupos"
                  className="w-10 h-10 rounded-xl border border-[#EAE8E3] bg-white hover:bg-[#FAF9F6] disabled:opacity-40 flex items-center justify-center text-[#14172B] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-display font-extrabold text-[34px] text-[#14172B] w-12 text-center tabular-nums">
                  {selectedCapacity.blocked ? 0 : selectedCapacity.spots}
                </span>
                <button
                  type="button"
                  disabled={
                    selectedCapacity.blocked || selectedCapacity.spots >= selectedCapacity.total
                  }
                  onClick={() => handleAdjustSpots(selectedDay, 1)}
                  aria-label="Aumentar cupos"
                  className="w-10 h-10 rounded-xl border border-[#EAE8E3] bg-white hover:bg-[#FAF9F6] disabled:opacity-40 flex items-center justify-center text-[#14172B] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Progress Bar: 12 de 14 reservados */}
            <div className="space-y-2">
              <p className="text-[13px] font-medium text-[#14172B] tabular-nums">
                {selectedCapacity.blocked
                  ? 'Fecha bloqueada para nuevas ventas'
                  : `${reserved} de ${selectedCapacity.total} reservados`}
              </p>
              <div className="flex items-center gap-1.5">
                <div className="flex-1 h-2.5 rounded-full bg-[#EAE8E3] overflow-hidden">
                  <div
                    className="h-full bg-[#4648E5] rounded-full transition-all"
                    style={{
                      width: `${
                        selectedCapacity.blocked
                          ? 100
                          : Math.round((reserved / selectedCapacity.total) * 100)
                      }%`,
                    }}
                  />
                </div>
                {!selectedCapacity.blocked && selectedCapacity.spots > 0 && selectedCapacity.spots <= 3 && (
                  <div className="flex gap-1">
                    {Array.from({ length: selectedCapacity.spots }).map((_, i) => (
                      <span key={i} className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Toggle Bloquear fecha */}
            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-[13.5px] font-medium text-[#14172B]">
                Bloquear fecha (lluvia / paro)
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={selectedCapacity.blocked}
                onClick={() =>
                  updateDayCapacity(selectedDay, {
                    blocked: !selectedCapacity.blocked,
                    blockReason: !selectedCapacity.blocked ? 'Lluvias' : undefined,
                  })
                }
                className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center cursor-pointer shrink-0 ${
                  selectedCapacity.blocked
                    ? 'bg-[#F23F5E] justify-end'
                    : 'bg-[#D1D5DB] justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
              </button>
            </div>

            <div className="flex items-center justify-between text-[13px] text-[#5B6073]">
              <span>Cierre automático:</span>
              <select
                value={selectedCapacity.autoCloseTime}
                onChange={(e) =>
                  updateDayCapacity(selectedDay, { autoCloseTime: e.target.value })
                }
                className="font-semibold text-[#14172B] bg-transparent focus:outline-none cursor-pointer tabular-nums"
              >
                <option value="8:00 p.m.">8:00 p.m.</option>
                <option value="9:00 p.m.">9:00 p.m.</option>
                <option value="10:00 p.m.">10:00 p.m.</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleSaveDrawer}
              className="w-full py-3 rounded-xl bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[14px] shadow-[0_6px_16px_rgba(70,72,229,0.24)] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {savedToast ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Cambios guardados</span>
                </>
              ) : (
                <span>Guardar cambios</span>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Mobile Touch Cards Layout (< md) matching Image 8 iPhone */}
      <div className="md:hidden space-y-3">
        {mobileDays.map((day) => {
          const cap = state.calendarDec2026[day];
          const w = DAY_NAMES_ES[getDec2026Weekday(day)];
          const isBlocked = cap.blocked;
          const dotClass = isBlocked
            ? 'bg-[#9CA3AF]'
            : cap.spots === 0
            ? 'bg-[#EF4444]'
            : cap.spots <= 3
            ? 'bg-[#F59E0B]'
            : 'bg-[#10B981]';

          return (
            <div
              key={day}
              className="bg-white border border-[#EAE8E3] rounded-2xl p-4 shadow-[0_4px_14px_rgba(20,23,43,0.03)]"
            >
              <div className="flex items-center justify-between">
                <p className="font-display font-bold text-[16px] text-[#14172B] tabular-nums">
                  {w} {day} Dic ·{' '}
                  {isBlocked ? 'Bloqueado' : `${cap.spots} libres`}
                </p>
                <span className={`w-2.5 h-2.5 rounded-full ${dotClass}`} />
              </div>

              {!isBlocked ? (
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleAdjustSpots(day, -1)}
                      aria-label={`Disminuir cupos del ${w} ${day} Dic`}
                      className="w-10 h-10 rounded-xl border border-[#EAE8E3] flex items-center justify-center text-[#14172B] cursor-pointer touch-manipulation"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-display font-extrabold text-[24px] text-[#14172B] tabular-nums min-w-[2ch] text-center">
                      {cap.spots}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAdjustSpots(day, 1)}
                      aria-label={`Aumentar cupos del ${w} ${day} Dic`}
                      className="w-10 h-10 rounded-xl border border-[#EAE8E3] flex items-center justify-center text-[#14172B] cursor-pointer touch-manipulation"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateDayCapacity(day, { blocked: true })}
                    className="text-[12.5px] font-semibold text-[#4648E5] cursor-pointer py-1.5 px-2"
                  >
                    Bloquear
                  </button>
                </div>
              ) : (
                <div className="mt-2 flex items-center justify-between">
                  <p className="text-[13px] text-[#5B6073]">
                    Motivo: {cap.blockReason || 'Lluvias'}
                  </p>
                  <button
                    type="button"
                    onClick={() => updateDayCapacity(day, { blocked: false })}
                    className="text-[12.5px] font-semibold text-[#4648E5] cursor-pointer py-1.5 px-2"
                  >
                    Desbloquear
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Confirmation Modal for Aplicar al mes */}
      {confirmApplyMonth && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirmar aplicar cupos al mes"
          className="fixed inset-0 z-50 bg-[#14172B]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setConfirmApplyMonth(false)}
        >
          <div
            className="w-full max-w-[400px] rounded-2xl bg-white border border-[#EAE8E3] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display font-bold text-[18px] text-[#14172B]">
              ¿Aplicar {selectedCapacity?.spots ?? 10} cupos a todo el mes?
            </h3>
            <p className="text-[13.5px] text-[#5B6073] leading-relaxed">
              Esta acción actualizará la disponibilidad de todos los días no bloqueados de Diciembre
              2026 con <strong>{selectedCapacity?.spots ?? 10} cupos libres</strong>.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmApplyMonth(false)}
                className="px-4 py-2 rounded-xl border border-[#EAE8E3] text-[13.5px] font-semibold text-[#14172B] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleApplyMonth}
                className="px-4 py-2 rounded-xl bg-[#4648E5] hover:bg-[#3739C8] text-white text-[13.5px] font-semibold cursor-pointer"
              >
                Sí, aplicar al mes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
