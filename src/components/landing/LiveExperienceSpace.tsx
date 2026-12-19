import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCheck,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';

interface LiveExperienceSpaceProps {
  onNavigate: (path: string) => void;
}

const SCENES = [
  {
    id: 0,
    label: '1. Escribe',
    title: 'El turista escribe por WhatsApp',
    syncLabel: 'altoque detecta el tour',
    stock: 2,
    bookings: 24,
    profit: 'S/ 1,728',
  },
  {
    id: 1,
    label: '2. Responde',
    title: 'Responde en 8 seg con tus datos reales',
    syncLabel: 'Lee tu stock (2) y PVP (S/ 150)',
    stock: 2,
    bookings: 24,
    profit: 'S/ 1,728',
  },
  {
    id: 2,
    label: '3. Confirma',
    title: 'Confirma y descuenta cupos al instante',
    syncLabel: 'Crea #ATQ-409 y baja stock 2 → 0',
    stock: 0,
    bookings: 25,
    profit: 'S/ 2,028',
  },
  {
    id: 3,
    label: '4. Protegido',
    title: 'Venta registrada con tus costos privados',
    syncLabel: 'Ganancia actualizada · Neto oculto',
    stock: 0,
    bookings: 25,
    profit: 'S/ 2,028',
  },
];

const SCENE_DURATION_MS = 3200;

export const LiveExperienceSpace: React.FC<LiveExperienceSpaceProps> = ({ onNavigate }) => {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setScene((prev) => (prev + 1) % SCENES.length);
      setTick((t) => t + 1);
    }, SCENE_DURATION_MS);
    return () => clearInterval(timer);
  }, [playing]);

  const current = SCENES[scene];

  const handleSelect = (idx: number) => {
    setScene(idx);
    setTick((t) => t + 1);
  };

  const handleReplay = () => {
    setScene(0);
    setPlaying(true);
    setTick((t) => t + 1);
  };

  return (
    <section className="py-5 sm:py-9 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1100px] mx-auto space-y-5 sm:space-y-6">
        {/* Clear Single-Glance Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4648E5] text-[12px] font-bold mb-2">
              <span className={`w-2 h-2 rounded-full bg-[#4648E5] ${playing ? 'animate-pulse' : ''}`} />
              <span>Así se conectan en vivo</span>
            </div>
            <h2 className="font-display font-extrabold text-[24px] sm:text-[32px] leading-[1.14] tracking-[-0.025em] text-[#14172B]">
              {current.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#14172B] hover:bg-[#252A4A] text-white text-[12.5px] font-semibold cursor-pointer transition-colors"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{playing ? 'Pausar' : 'Reproducir'}</span>
            </button>
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Reiniciar flujo"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-[#EAE8E3] text-[#5B6073] hover:text-[#14172B] text-[12.5px] font-semibold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Repetir</span>
            </button>
          </div>
        </div>

        {/* 4-Step Interactive Video Timeline */}
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
          {SCENES.map((item, idx) => {
            const active = scene === idx;
            const passed = idx < scene;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`text-left rounded-xl sm:rounded-2xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 border transition-all cursor-pointer touch-manipulation ${
                  active
                    ? 'bg-white border-[#4648E5] shadow-xs'
                    : 'bg-white/75 border-[#EAE8E3] hover:bg-white'
                }`}
              >
                <p
                  className={`text-[11px] sm:text-[13px] font-bold truncate ${
                    active ? 'text-[#4648E5]' : passed ? 'text-[#008F63]' : 'text-[#5B6073]'
                  }`}
                >
                  {item.label}
                </p>
                <div className="mt-1.5 h-1 w-full bg-[#F1EFEA] rounded-full overflow-hidden">
                  <div
                    key={active ? `sync-active-${tick}` : `sync-idle-${idx}`}
                    className={`h-full rounded-full ${
                      active
                        ? 'bg-[#4648E5] transition-all ease-linear'
                        : passed
                        ? 'bg-[#10B981] w-full'
                        : 'w-0'
                    }`}
                    style={
                      active
                        ? {
                            width: playing ? '100%' : '55%',
                            transitionDuration: playing ? `${SCENE_DURATION_MS}ms` : '200ms',
                          }
                        : undefined
                    }
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Synchronized Side-by-Side (Desktop) / Stacked with Live Connector (Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-3 lg:gap-4 items-stretch">
          {/* LEFT / TOP: WHATSAPP */}
          <div className="lg:col-span-5 bg-white border border-[#EAE8E3] rounded-[24px] overflow-hidden shadow-[0_14px_36px_rgba(20,23,43,0.06)] flex flex-col">
            <div className="bg-white px-4 py-3 border-b border-[#EAE8E3] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/images/avatar-carmen.jpg"
                  alt="Agencia Carmen"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover border border-[#EAE8E3] shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-[#14172B] truncate">
                    WhatsApp · Turista
                  </p>
                  <p className="text-[11px] text-[#008F63] font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                    responde en 8 seg
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-[#5B6073] bg-[#FAF9F6] border border-[#EAE8E3] px-2.5 py-0.5 rounded-full">
                11:15 p.m.
              </span>
            </div>

            <div className="flex-1 bg-[#EFEAE2] p-3.5 sm:p-4 space-y-2.5 min-h-[250px] sm:min-h-[280px] flex flex-col justify-center">
              {/* Tourist writes */}
              <div className="flex justify-end anim-bubble">
                <div className="max-w-[88%] bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-3.5 py-2 text-[13px] leading-snug shadow-xs">
                  <p>Hola, ¿2 cupos Valle Sagrado mañana? ¿Aceptan Yape?</p>
                  <p className="text-[10px] text-[#6B7083] text-right mt-0.5 inline-flex items-center justify-end gap-1 w-full tabular-nums">
                    23:15 <CheckCheck className="w-3 h-3 text-[#4648E5]" />
                  </p>
                </div>
              </div>

              {/* Typing indicator on Scene 0 */}
              {scene === 0 && (
                <div className="flex justify-start anim-bubble">
                  <div className="bg-white border border-[#EAE8E3] rounded-2xl rounded-tl-sm px-3.5 py-2.5 flex items-center gap-1 shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8A8E9E] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8A8E9E] animate-bounce" style={{ animationDelay: '0.15s' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8A8E9E] animate-bounce" style={{ animationDelay: '0.3s' }} />
                  </div>
                </div>
              )}

              {/* Instant Reply on Scene 1+ */}
              {scene >= 1 && (
                <div className="flex justify-start anim-bubble">
                  <div className="max-w-[90%] bg-white border border-[#EAE8E3] text-[#14172B] rounded-2xl rounded-tl-sm px-3.5 py-2 text-[13px] leading-snug shadow-xs">
                    <p>
                      ¡Sí! Quedan <strong>2 cupos</strong> · <strong>S/ 300</strong> total (7:30 a.m., recojo, buffet y Yape sin recargo).
                    </p>
                  </div>
                </div>
              )}

              {/* Confirmation on Scene 2+ */}
              {scene >= 2 && (
                <div className="bg-[#12B981] text-white rounded-2xl p-3 shadow-sm anim-bubble">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[13px]">
                      <Check className="w-4 h-4 stroke-[2.5] anim-check" />
                      Reserva #ATQ-409 confirmada
                    </span>
                    <span className="font-extrabold text-[12.5px] tabular-nums">S/ 300</span>
                  </div>
                  <p className="text-[11.5px] text-white/95 mt-0.5">
                    2 cupos · Valle Sagrado mañana
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* CENTER LIVE CONNECTOR */}
          <div className="lg:col-span-1 flex items-center justify-center py-1 lg:py-0">
            <div
              key={`conn-${scene}`}
              className="inline-flex lg:flex-col items-center gap-1.5 px-3 py-1.5 lg:px-2 lg:py-3 rounded-full lg:rounded-2xl bg-[#EEF2FF] border border-[#4648E5]/25 text-[#4648E5] shadow-xs anim-bubble text-center"
            >
              <Zap className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[11.5px] font-bold leading-tight lg:hidden">
                {current.syncLabel}
              </span>
              <ArrowDown className="w-3.5 h-3.5 lg:hidden shrink-0" />
              <ArrowRight className="hidden lg:block w-4 h-4 shrink-0" />
            </div>
          </div>

          {/* RIGHT / BOTTOM: AGENCY PANEL */}
          <div className="lg:col-span-5 bg-white border border-[#EAE8E3] rounded-[24px] overflow-hidden shadow-[0_14px_36px_rgba(20,23,43,0.06)] flex flex-col">
            <div className="bg-[#FAF9F6] px-4 py-3 border-b border-[#EAE8E3] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0 animate-pulse" />
                <span className="font-display font-bold text-[13.5px] text-[#14172B] truncate">
                  Tu Panel · Carmen Tours
                </span>
              </div>
              <span
                key={`sync-pill-${scene}`}
                className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-[#4648E5] bg-[#EEF2FF] px-2.5 py-0.5 rounded-full anim-bubble"
              >
                <Sparkles className="w-3 h-3" />
                {current.syncLabel}
              </span>
            </div>

            <div className="flex-1 p-3.5 sm:p-4 space-y-3 bg-[#FAF9F6]/50 min-h-[250px] sm:min-h-[280px] flex flex-col justify-between">
              {/* Top Live Metrics Row */}
              <div className="grid grid-cols-3 gap-2">
                <div
                  className={`rounded-xl p-2.5 border transition-colors ${
                    scene >= 2
                      ? 'bg-[#ECFDF5] border-[#A7F3D0]'
                      : 'bg-white border-[#EAE8E3]'
                  }`}
                >
                  <p className="text-[10.5px] font-semibold text-[#5B6073]">Reservas</p>
                  <p className="font-display font-extrabold text-[19px] text-[#14172B] tabular-nums mt-0.5">
                    {current.bookings}
                    {scene >= 2 && (
                      <span className="text-[11px] font-bold text-[#008F63] ml-1">+1</span>
                    )}
                  </p>
                </div>

                <div
                  className={`rounded-xl p-2.5 border transition-colors ${
                    scene >= 2
                      ? 'bg-[#EEF2FF] border-[#4648E5]/30'
                      : 'bg-white border-[#EAE8E3]'
                  }`}
                >
                  <p className="text-[10.5px] font-semibold text-[#5B6073]">Cupos Vie 18</p>
                  <p
                    className={`font-display font-extrabold text-[19px] tabular-nums mt-0.5 ${
                      current.stock === 0 ? 'text-[#4648E5]' : 'text-[#D97706]'
                    }`}
                  >
                    {current.stock} {current.stock === 0 ? '· Lleno' : 'quedan'}
                  </p>
                </div>

                <div
                  className={`rounded-xl p-2.5 border transition-colors ${
                    scene === 3
                      ? 'bg-[#ECFDF5] border-[#A7F3D0]'
                      : 'bg-white border-[#EAE8E3]'
                  }`}
                >
                  <p className="text-[10.5px] font-semibold text-[#5B6073]">Ganancia</p>
                  <p className="font-display font-extrabold text-[17px] sm:text-[18px] text-[#14172B] tabular-nums mt-0.5">
                    {current.profit}
                  </p>
                </div>
              </div>

              {/* Dynamic Sync Card inside Panel */}
              {scene < 2 ? (
                <div
                  key="panel-vault"
                  className={`rounded-2xl p-3.5 border transition-all ${
                    scene === 1
                      ? 'bg-white border-[#4648E5] shadow-xs anim-bubble'
                      : 'bg-white border-[#EAE8E3]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[12px] font-bold text-[#14172B]">
                      Valle Sagrado · Tarifa y cupo
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#008F63]">
                      <Lock className="w-3 h-3" /> Neto privado
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[12.5px] bg-[#FAF9F6] rounded-xl px-3 py-2 border border-[#EAE8E3]">
                    <span>
                      Público (bot): <strong className="text-[#4648E5]">S/ 150 / pax</strong>
                    </span>
                    <span className="text-[#5B6073]">
                      Neto: <strong className="text-[#14172B]">S/ •••</strong>
                    </span>
                  </div>
                </div>
              ) : (
                <div
                  key="panel-booking"
                  className="bg-[#ECFDF5] border-2 border-[#10B981] rounded-2xl p-3.5 flex items-center justify-between gap-2 shadow-xs anim-bubble"
                >
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-[#14172B] truncate">
                      #ATQ-409 · Valle Sagrado (2 pax)
                    </p>
                    <p className="text-[11.5px] text-[#065F46]">
                      {scene === 2
                        ? 'Stock descontado automáticamente (2 → 0)'
                        : 'Guardada · Costos netos protegidos 🔒'}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#12B981] text-white text-[12px] font-bold shrink-0 tabular-nums">
                    +S/ 300
                  </span>
                </div>
              )}

              {/* Bottom CTA inside Panel */}
              <div className="pt-2 border-t border-[#EAE8E3] flex items-center justify-between gap-2 text-[12px]">
                <span className="text-[#5B6073]">¿Quieres probar el panel tú mismo?</span>
                <button
                  type="button"
                  onClick={() => onNavigate('/app')}
                  className="inline-flex items-center gap-1 font-bold text-[#4648E5] hover:text-[#3739C8] cursor-pointer whitespace-nowrap"
                >
                  Abrir panel <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
