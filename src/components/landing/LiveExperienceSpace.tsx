import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Lock,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Ticket,
} from 'lucide-react';

interface LiveExperienceSpaceProps {
  activeTab: 'whatsapp' | 'portal';
  onNavigate: (path: string) => void;
}

const STEPS = [
  { id: 0, label: '1. Pregunta', tag: '11:15 p.m.' },
  { id: 1, label: '2. Responde', tag: '⚡ 8 seg' },
  { id: 2, label: '3. Reserva', tag: '#ATQ-409' },
  { id: 3, label: '4. Actualiza', tag: '0% sobreventa' },
];

const SCENE_DURATION_MS = 3800;

export const LiveExperienceSpace: React.FC<LiveExperienceSpaceProps> = ({
  activeTab,
  onNavigate,
}) => {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setScene((prev) => (prev + 1) % STEPS.length);
      setTick((t) => t + 1);
    }, SCENE_DURATION_MS);
    return () => clearInterval(timer);
  }, [playing]);

  const goTo = (idx: number) => {
    setPlaying(false);
    setScene(idx);
    setTick((t) => t + 1);
  };

  const handlePrev = () => goTo((scene - 1 + STEPS.length) % STEPS.length);
  const handleNext = () => goTo((scene + 1) % STEPS.length);
  const handleReplay = () => {
    setScene(0);
    setPlaying(true);
    setTick((t) => t + 1);
  };

  const sold = scene >= 2;

  return (
    <section className="py-5 sm:py-9 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[780px] mx-auto space-y-6">
        {/* Top Title + Minimal View Switch */}
        <div className="text-center space-y-3">
          <h1 className="font-display font-extrabold text-[24px] sm:text-[32px] leading-[1.12] tracking-[-0.025em] text-[#14172B]">
            Así vende altoque en segundos
          </h1>

          <div className="inline-grid grid-cols-2 p-1 rounded-full bg-[#ECEAE4] border border-[#E2DFD7]">
            <button
              type="button"
              onClick={() => onNavigate('/demo')}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full text-[12.5px] font-bold transition-all cursor-pointer touch-manipulation ${
                activeTab === 'whatsapp'
                  ? 'bg-white text-[#008F63] shadow-xs'
                  : 'text-[#5B6073] hover:text-[#14172B]'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Celular</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/portal')}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full text-[12.5px] font-bold transition-all cursor-pointer touch-manipulation ${
                activeTab === 'portal'
                  ? 'bg-white text-[#4648E5] shadow-xs'
                  : 'text-[#5B6073] hover:text-[#14172B]'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Tu Panel</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Layout: Vertical Steps (Left) + Phone / Panel (Right) */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-7 items-center">
          {/* LEFT: Vertical Steps + Controls */}
          <div className="order-2 sm:order-1 sm:col-span-5 flex flex-col gap-2.5">
            {STEPS.map((step, idx) => {
              const active = scene === idx;
              const passed = idx < scene;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`w-full rounded-2xl px-3.5 py-3 border text-left transition-all cursor-pointer touch-manipulation ${
                    active
                      ? 'bg-white border-[#4648E5] shadow-[0_6px_18px_rgba(70,72,229,0.10)]'
                      : 'bg-white/75 border-[#EAE8E3] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-[13.5px] text-[#14172B] truncate">
                      {step.label}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        active
                          ? 'bg-[#EEF2FF] text-[#4648E5]'
                          : passed
                          ? 'bg-[#ECFDF5] text-[#008F63]'
                          : 'bg-[#F3F4F6] text-[#5B6073]'
                      }`}
                    >
                      {passed ? '✓' : step.tag}
                    </span>
                  </div>

                  <div className="mt-2 h-1 w-full bg-[#F1EFEA] rounded-full overflow-hidden">
                    <div
                      key={active ? `bar-${tick}` : `bar-idle-${idx}`}
                      className={`h-full rounded-full ${
                        active
                          ? playing
                            ? 'bg-[#4648E5] w-full anim-progress'
                            : 'bg-[#4648E5] w-full'
                          : passed
                          ? 'bg-[#10B981] w-full'
                          : 'w-0'
                      }`}
                      style={
                        active && playing
                          ? { animationDuration: `${SCENE_DURATION_MS}ms` }
                          : undefined
                      }
                    />
                  </div>
                </button>
              );
            })}

            {/* Playback + CTA */}
            <div className="flex items-center justify-between gap-2 pt-1.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Anterior"
                  className="w-9 h-9 rounded-full bg-white border border-[#EAE8E3] flex items-center justify-center text-[#373B4E] hover:text-[#14172B] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#14172B] hover:bg-[#252A4A] text-white text-[12px] font-semibold cursor-pointer"
                >
                  {playing ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  )}
                  <span>{playing ? 'Pausar' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Siguiente"
                  className="w-9 h-9 rounded-full bg-white border border-[#EAE8E3] flex items-center justify-center text-[#373B4E] hover:text-[#14172B] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Repetir"
                  className="w-9 h-9 rounded-full bg-white border border-[#EAE8E3] flex items-center justify-center text-[#5B6073] hover:text-[#14172B] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/registro')}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#4648E5] hover:bg-[#3739C8] text-white font-semibold text-[13.5px] px-5 py-2.5 rounded-full shadow-[0_6px_18px_rgba(70,72,229,0.22)] cursor-pointer transition-colors"
            >
              <span>Activar gratis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* RIGHT: Phone Closing the Sale (or Tu Panel) */}
          <div className="order-1 sm:order-2 sm:col-span-7 flex justify-center">
            {activeTab === 'whatsapp' ? (
              <div className="w-full max-w-[360px]">
                <div className="rounded-[32px] bg-[#14172B] p-2.5 shadow-[0_22px_52px_rgba(20,23,43,0.18)] border border-[#282C45]">
                  <div className="rounded-[25px] overflow-hidden bg-[#EFEAE2] flex flex-col min-h-[410px]">
                    {/* Phone Header */}
                    <div className="bg-white px-3.5 py-2.5 border-b border-[#EAE8E3] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src="/images/avatar-carmen.jpg"
                          alt="Carmen Tours"
                          referrerPolicy="no-referrer"
                          className="w-7.5 h-7.5 rounded-full object-cover border border-[#EAE8E3] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-bold text-[#14172B] truncate">
                            Carmen Tours
                          </p>
                          <p className="text-[10.5px] text-[#008F63] font-semibold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                            Bot 24/7
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold tabular-nums border ${
                          sold
                            ? 'bg-[#ECFDF5] text-[#008F63] border-[#A7F3D0]'
                            : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                        }`}
                      >
                        {sold ? '0 cupos' : '2 cupos'}
                      </span>
                    </div>

                    {/* Chat Body */}
                    <div className="flex-1 p-3.5 space-y-2.5 flex flex-col justify-between">
                      <div className="space-y-2.5">
                        <div className="bg-white rounded-xl border border-[#EAE8E3] flex items-center gap-2 p-1.5">
                          <img
                            src="/images/valle-sagrado-hero.jpg"
                            alt="Valle Sagrado"
                            referrerPolicy="no-referrer"
                            className="w-12 h-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-[12px] font-bold text-[#14172B] truncate">
                              Valle Sagrado
                            </p>
                            <p className="text-[10.5px] text-[#5B6073] flex items-center gap-1 tabular-nums">
                              <MapPin className="w-3 h-3 text-[#008F63]" />
                              Mañana · S/ 150 c/u
                            </p>
                          </div>
                        </div>

                        {/* Step 0: Pregunta */}
                        <div className="flex justify-end anim-bubble">
                          <div className="bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-3 py-1.5 text-[12.5px] shadow-2xs">
                            ¿2 cupos mañana? ¿Yape?
                            <span className="text-[9.5px] text-[#6B7083] ml-1.5 inline-flex items-center gap-0.5 tabular-nums">
                              23:15 <CheckCheck className="w-3 h-3 text-[#4648E5]" />
                            </span>
                          </div>
                        </div>

                        {/* Typing */}
                        {scene === 0 && (
                          <div className="flex justify-start anim-bubble">
                            <div className="bg-white border border-[#EAE8E3] rounded-2xl rounded-tl-sm px-3 py-2 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#4648E5] animate-bounce" />
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#4648E5] animate-bounce"
                                style={{ animationDelay: '0.15s' }}
                              />
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#4648E5] animate-bounce"
                                style={{ animationDelay: '0.3s' }}
                              />
                            </div>
                          </div>
                        )}

                        {/* Step 1+: Responde */}
                        {scene >= 1 && (
                          <div className="flex justify-start anim-bubble">
                            <div className="max-w-[88%] bg-white border border-[#EAE8E3] text-[#14172B] rounded-2xl rounded-tl-sm px-3 py-2 text-[12.5px] leading-snug shadow-2xs">
                              ¡Sí! Quedan <strong>2 cupos</strong> · <strong>S/ 300</strong> total.
                              Yape sin recargo.
                            </div>
                          </div>
                        )}

                        {/* Step 2+: Reserva */}
                        {scene >= 2 && (
                          <>
                            <div className="flex justify-end anim-bubble">
                              <div className="bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-3 py-1.5 text-[12px] font-medium shadow-2xs">
                                Listo, yapeado 👍
                              </div>
                            </div>

                            <div className="bg-[#12B981] text-white rounded-xl px-3 py-2.5 shadow-sm anim-bubble flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 font-bold text-[12.5px]">
                                <Check className="w-4 h-4 stroke-[2.5] anim-check" />
                                #ATQ-409 · 2 cupos
                              </span>
                              <span className="text-[12px] font-extrabold tabular-nums">
                                S/ 300
                              </span>
                            </div>
                          </>
                        )}

                        {/* Step 3: Actualiza / sin sobreventa */}
                        {scene === 3 && (
                          <div className="pt-1 border-t border-black/10 space-y-1.5 anim-bubble">
                            <div className="flex justify-end">
                              <div className="bg-[#DCF8C6] text-[#14172B] rounded-2xl rounded-tr-sm px-2.5 py-1 text-[11px] shadow-2xs">
                                Otro cliente: ¿Hay para mañana?
                              </div>
                            </div>
                            <div className="flex justify-start">
                              <div className="bg-white border border-[#4648E5]/30 text-[#14172B] rounded-2xl rounded-tl-sm px-2.5 py-1.5 text-[11px] shadow-2xs">
                                Mañana lleno. Tengo <strong>10 cupos el Sáb 19</strong>.
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Quick Link to Panel inside bottom of phone stage when sold */}
                      {sold && (
                        <button
                          type="button"
                          onClick={() => onNavigate('/portal')}
                          className="w-full bg-[#14172B] hover:bg-[#23284A] text-white rounded-xl px-3 py-2 flex items-center justify-between text-[11.5px] font-semibold cursor-pointer anim-bubble"
                        >
                          <span>Panel: 2 → 0 cupos · +S/ 300</span>
                          <span className="text-[#A5B4FC] inline-flex items-center gap-1">
                            Ver Panel <ArrowRight className="w-3 h-3" />
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Tu Panel View */
              <div className="w-full max-w-[400px] bg-white border border-[#EAE8E3] rounded-[26px] shadow-[0_20px_48px_rgba(20,23,43,0.10)] p-5 space-y-3.5 min-h-[410px] flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#4648E5]">
                      <LayoutDashboard className="w-4 h-4" />
                      Tu Panel
                    </span>
                    <span className="text-[11px] font-semibold text-[#008F63] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full">
                      En vivo
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div
                      className={`rounded-2xl p-3.5 border transition-all ${
                        sold
                          ? 'bg-[#EEF2FF]/70 border-[#4648E5]'
                          : 'bg-[#FEF3C7]/60 border-[#FDE68A]'
                      }`}
                    >
                      <p className="text-[11.5px] font-semibold text-[#5B6073] flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        Cupos mañana
                      </p>
                      <p
                        key={`stock-${sold}`}
                        className={`font-display font-extrabold text-[28px] leading-none mt-1.5 tabular-nums anim-bubble ${
                          sold ? 'text-[#4648E5]' : 'text-[#B45309]'
                        }`}
                      >
                        {sold ? '0' : '2'}
                      </p>
                      <p className="text-[11px] font-bold mt-1 text-[#14172B]">
                        {sold ? 'Bajó 2 → 0' : '2 libres'}
                      </p>
                    </div>

                    <div
                      className={`rounded-2xl p-3.5 border transition-all ${
                        sold
                          ? 'bg-[#ECFDF5] border-[#10B981]'
                          : 'bg-[#FAF9F6] border-[#EAE8E3]'
                      }`}
                    >
                      <p className="text-[11.5px] font-semibold text-[#5B6073] flex items-center gap-1">
                        <Ticket className="w-3.5 h-3.5" />
                        Ventas hoy
                      </p>
                      <p
                        key={`sales-${sold}`}
                        className="font-display font-extrabold text-[28px] text-[#14172B] leading-none mt-1.5 tabular-nums anim-bubble"
                      >
                        {sold ? '24' : '23'}
                      </p>
                      <p
                        className={`text-[11px] font-bold mt-1 tabular-nums ${
                          sold ? 'text-[#008F63]' : 'text-[#5B6073]'
                        }`}
                      >
                        {sold ? '+1 · +S/ 300' : 'S/ 1,728 neto'}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`rounded-2xl p-3 border transition-all flex items-center justify-between gap-2 ${
                      sold
                        ? 'bg-[#ECFDF5] border-[#10B981] anim-bubble'
                        : 'bg-[#FAF9F6] border-dashed border-[#D7D4CC]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-[#14172B] truncate">
                        {sold ? '#ATQ-409 · Valle Sagrado' : 'Esperando cierre...'}
                      </p>
                      <p className="text-[11.5px] text-[#5B6073] tabular-nums">
                        {sold ? '2 pax · Yape · 7:30 a.m.' : 'En chat de WhatsApp'}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11.5px] font-bold shrink-0 ${
                        sold
                          ? 'bg-[#12B981] text-white'
                          : 'bg-white text-[#5B6073] border border-[#EAE8E3]'
                      }`}
                    >
                      {sold ? 'Pagado' : 'En chat'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div
                      className={`rounded-xl py-2 px-1.5 border ${
                        sold
                          ? 'bg-[#EEF2FF] border-[#4648E5] text-[#4648E5]'
                          : 'bg-white border-[#EAE8E3] text-[#14172B]'
                      }`}
                    >
                      <p className="text-[10.5px] font-semibold">Vie 18</p>
                      <p className="font-display font-extrabold text-[14px] tabular-nums">
                        {sold ? '0 cupos' : '2 cupos'}
                      </p>
                    </div>
                    <div className="rounded-xl py-2 px-1.5 border border-[#EAE8E3] bg-white">
                      <p className="text-[10.5px] font-semibold text-[#5B6073]">Sáb 19</p>
                      <p className="font-display font-extrabold text-[14px] text-[#008F63] tabular-nums">
                        10 cupos
                      </p>
                    </div>
                    <div className="rounded-xl py-2 px-1.5 border border-[#EAE8E3] bg-[#F5F4F0]">
                      <p className="text-[10.5px] font-semibold text-[#5B6073]">Dom 20</p>
                      <p className="font-display font-bold text-[13px] text-[#5B6073]">
                        Pausado
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#14172B] text-white rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-[12px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Lock className="w-3.5 h-3.5 text-[#10B981]" />
                    Costo neto: <strong>S/ •••</strong>
                  </span>
                  <span className="text-[11px] text-[#A5B4FC] font-semibold">Oculto al chat</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
